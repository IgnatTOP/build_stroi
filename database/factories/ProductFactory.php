<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Product>
 */
class ProductFactory extends Factory
{
    public function definition(): array
    {
        $products = [
            ['name' => 'Кирпич керамический М-150', 'unit' => 'шт', 'price' => 18],
            ['name' => 'Цемент М-500 50кг', 'unit' => 'мешок', 'price' => 450],
            ['name' => 'Доска обрезная 50x150x6000', 'unit' => 'м³', 'price' => 12500],
            ['name' => 'Металлочерепица Монтеррей', 'unit' => 'м²', 'price' => 580],
            ['name' => 'Утеплитель ROCKWOOL 100мм', 'unit' => 'уп', 'price' => 890],
            ['name' => 'Перфоратор Bosch GBH 2-26', 'unit' => 'шт', 'price' => 8900],
            ['name' => 'Саморезы по дереву 4.2x75', 'unit' => 'уп', 'price' => 450],
            ['name' => 'Кабель ВВГнг 3x2.5 100м', 'unit' => 'бухта', 'price' => 4200],
            ['name' => 'Штукатурка гипсовая Knauf 30кг', 'unit' => 'мешок', 'price' => 380],
            ['name' => 'Профиль ПП 60x27 3м', 'unit' => 'шт', 'price' => 180],
        ];

        $product = fake()->randomElement($products);
        $name = $product['name'] . ' ' . fake()->unique()->numberBetween(1, 1000);
        $price = $product['price'] * fake()->randomFloat(2, 0.8, 1.2);
        $hasDiscount = fake()->boolean(30);

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'description' => fake()->paragraph(),
            'price' => round($price, 2),
            'old_price' => $hasDiscount ? round($price * fake()->randomFloat(2, 1.1, 1.4), 2) : null,
            'unit' => $product['unit'],
            'in_stock' => fake()->boolean(85),
            'stock_quantity' => fake()->numberBetween(0, 10000),
            'category_id' => Category::factory(),
            'is_active' => true,
            'is_featured' => fake()->boolean(20),
            'attributes' => [
                ['name' => 'Производитель', 'value' => fake()->company()],
                ['name' => 'Страна', 'value' => fake()->randomElement(['Россия', 'Германия', 'Китай', 'Беларусь'])],
            ],
        ];
    }

    public function featured(): static
    {
        return $this->state(fn (array $attributes) => ['is_featured' => true]);
    }

    public function outOfStock(): static
    {
        return $this->state(fn (array $attributes) => [
            'in_stock' => false,
            'stock_quantity' => 0,
        ]);
    }
}
