<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class EkonomstroySeeder extends Seeder
{
    private const BASE_URL = 'https://www.ekonomstroy.ru';

    // Основные разделы каталога для парсинга
    private const SECTIONS = [
        '/catalog/metalloprokat/',
        '/catalog/pilomaterialy_i_stolyarnye_izdeliya/',
        '/catalog/lakokrasochnye_materialy/',
        '/catalog/elektrika_i_osveshchenie/',
        '/catalog/krepezh_i_takelazh/',
        '/catalog/vodosnabzhenie_otoplenie_kanalizatsiya/',
        '/catalog/santekhnika/',
        '/catalog/stroymaterialy/',
        '/catalog/instrument_i_oborudovanie/',
        '/catalog/otdelochnye_materialy/',
    ];

    public function run(): void
    {
        $this->command->info('Парсинг каталога ekonomstroy.ru...');
        
        foreach (self::SECTIONS as $section) {
            $this->command->info("\n=== Раздел: {$section} ===");
            $this->parseSection($section);
        }
        
        $this->command->info("\nГотово!");
    }

    private function parseSection(string $sectionUrl): void
    {
        $html = $this->fetch($sectionUrl);
        
        // Ищем все ссылки на подкатегории
        preg_match_all('/<a[^>]*href="(\/catalog\/([a-z_]+)\/)"[^>]*>([^<]+)<\/a>/s', $html, $matches, PREG_SET_ORDER);
        
        // Исключаем главные разделы меню
        $exclude = ['stroymaterialy', 'pilomaterialy_i_stolyarnye_izdeliya', 'lakokrasochnye_materialy', 
            'elektrika_i_osveshchenie', 'instrument_i_oborudovanie', 'vodosnabzhenie_otoplenie_kanalizatsiya',
            'santekhnika', 'odezhda', 'obuv', 'krepezh_i_takelazh', 'otdelochnye_materialy', 
            'dacha_i_sad', 'khoztovary', 'avtotovary', 'sale_day', 'favorites', 'compare', 'newproduct'];
        
        $seen = [];
        foreach ($matches as $match) {
            $url = $match[1];
            $slug = $match[2];
            $name = trim($match[3]);
            
            if (isset($seen[$url]) || empty($name) || in_array($slug, $exclude)) continue;
            $seen[$url] = true;
            
            $category = Category::updateOrCreate(
                ['slug' => $slug],
                [
                    'name' => $name,
                    'is_active' => true,
                    'sort_order' => Category::count(),
                ]
            );
            
            $this->command->info("Категория: {$name}");
            $this->parseProducts($category, $url);
            
            sleep(1);
            gc_collect_cycles();
        }
    }

    private function parseProducts(Category $category, string $catUrl): void
    {
        $html = $this->fetch($catUrl);
        
        $parts = preg_split('/(<div class="bx_catalog_item_container)/', $html, -1, PREG_SPLIT_DELIM_CAPTURE);
        unset($html);
        
        $blocks = [];
        for ($i = 1; $i < count($parts); $i += 2) {
            if (isset($parts[$i + 1])) {
                $blocks[] = $parts[$i] . $parts[$i + 1];
            }
        }
        unset($parts);
        
        $count = 0;
        foreach ($blocks as $block) {
            if (!preg_match('/itemprop="name"[^>]*>\s*([^<]+)\s*</', $block, $nameMatch)) continue;
            $name = trim($nameMatch[1]);
            
            preg_match('/href="(\/catalog\/[^"]+\/)"[^>]*title=/', $block, $urlMatch);
            $productUrl = $urlMatch[1] ?? '';
            
            preg_match('/Код товара:\s*<span>(\d+)</', $block, $codeMatch);
            $code = $codeMatch[1] ?? '';
            
            preg_match('/<b>([0-9\s]+)\s*₽\s*\/([^<]+)</', $block, $priceMatch);
            $price = (float) str_replace(' ', '', $priceMatch[1] ?? '0');
            $unit = trim($priceMatch[2] ?? 'шт');
            
            preg_match('/src="([^"]+)"[^>]*class="product-section-item-img"/', $block, $imgMatch);
            if (!$imgMatch) {
                preg_match('/class="product-section-item-img"[^>]*src="([^"]+)"/', $block, $imgMatch);
            }
            $imageUrl = $imgMatch[1] ?? '';
            
            $slug = Str::slug($name) . ($code ? "-{$code}" : '-' . Str::random(5));
            
            // Получаем описание
            $description = null;
            if ($productUrl) {
                $productHtml = $this->fetch($productUrl);
                if (preg_match('/class="bx_item_description"[^>]*>(.*?)<\/div>/s', $productHtml, $descMatch)) {
                    $description = trim(strip_tags($descMatch[1]));
                }
                unset($productHtml);
                usleep(200000);
            }
            
            // Сохраняем изображение
            $localImage = $this->saveImage($imageUrl, $slug);
            
            Product::updateOrCreate(
                ['slug' => $slug],
                [
                    'name' => $name,
                    'description' => $description,
                    'price' => $price,
                    'old_price' => null,
                    'unit' => $unit,
                    'in_stock' => true,
                    'stock_quantity' => 10,
                    'image' => $localImage,
                    'images' => null,
                    'attributes' => $code ? ['code' => $code] : null,
                    'category_id' => $category->id,
                    'is_active' => true,
                    'is_featured' => false,
                ]
            );
            
            $this->command->line("  - {$name} | {$price} ₽/{$unit}");
            $count++;
            gc_collect_cycles();
        }
        
        if ($count > 0) {
            $this->command->info("  Добавлено товаров: {$count}");
        }
    }

    private function fetch(string $path): string
    {
        $url = self::BASE_URL . $path;
        $ctx = stream_context_create([
            'http' => [
                'header' => "User-Agent: Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36\r\n",
                'timeout' => 15,
            ],
            'ssl' => ['verify_peer' => false, 'verify_peer_name' => false],
        ]);
        
        return @file_get_contents($url, false, $ctx) ?: '';
    }

    private function saveImage(string $url, string $slug): ?string
    {
        if (empty($url)) return null;
        
        try {
            if (!str_starts_with($url, 'http')) {
                $url = self::BASE_URL . $url;
            }
            
            $ctx = stream_context_create([
                'http' => ['timeout' => 10],
                'ssl' => ['verify_peer' => false, 'verify_peer_name' => false],
            ]);
            
            $imageData = @file_get_contents($url, false, $ctx);
            if (!$imageData) return null;
            
            $ext = pathinfo(parse_url($url, PHP_URL_PATH), PATHINFO_EXTENSION) ?: 'jpg';
            $filename = "products/{$slug}.{$ext}";
            
            Storage::disk('public')->put($filename, $imageData);
            unset($imageData);
            
            return "storage/{$filename}";
        } catch (\Exception $e) {
            return null;
        }
    }
}
