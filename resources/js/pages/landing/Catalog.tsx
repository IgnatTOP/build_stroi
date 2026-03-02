import { Link, router } from '@inertiajs/react';
import { ChevronRight, Filter, Grid, List, SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { LandingLayout } from '@/layouts/landing-layout';
import { Seo } from '@/shared/components/Seo';
import type { Category, PaginatedResponse, Product } from '@/shared/types';
import { ProductCard } from '@/widgets';

interface CatalogProps {
    products: PaginatedResponse<Product>;
    categories: Category[];
    currentCategory?: Category;
    filters: {
        search?: string;
        category?: string;
        in_stock?: boolean;
        min_price?: string;
        max_price?: string;
        sort?: string;
    };
}

function FilterSidebar({ categories, filters, onFilterChange }: {
    categories: Category[];
    filters: CatalogProps['filters'];
    onFilterChange: (key: string, value: string | boolean | null) => void;
}) {
    return (
        <div className="space-y-6">
            <div>
                <h3 className="mb-3 font-semibold">Категории</h3>
                <div className="space-y-2">
                    <Link
                        href="/catalog"
                        className={`block text-sm transition-colors hover:text-primary ${!filters.category ? 'font-medium text-primary' : 'text-muted-foreground'}`}
                    >
                        Все категории
                    </Link>
                    {categories.map((cat) => (
                        <Link
                            key={cat.id}
                            href={`/catalog/${cat.slug}`}
                            className={`block text-sm transition-colors hover:text-primary ${filters.category === cat.slug ? 'font-medium text-primary' : 'text-muted-foreground'}`}
                        >
                            {cat.name}
                        </Link>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="mb-3 font-semibold">Цена</h3>
                <div className="flex items-center gap-2">
                    <Input
                        type="number"
                        placeholder="От"
                        className="h-9"
                        defaultValue={filters.min_price}
                        onBlur={(e) => onFilterChange('min_price', e.target.value || null)}
                    />
                    <span className="text-muted-foreground">—</span>
                    <Input
                        type="number"
                        placeholder="До"
                        className="h-9"
                        defaultValue={filters.max_price}
                        onBlur={(e) => onFilterChange('max_price', e.target.value || null)}
                    />
                </div>
            </div>

            <div>
                <h3 className="mb-3 font-semibold">Наличие</h3>
                <div className="flex items-center gap-2">
                    <Checkbox
                        id="in-stock"
                        checked={filters.in_stock}
                        onCheckedChange={(checked) => onFilterChange('in_stock', checked ? true : null)}
                    />
                    <Label htmlFor="in-stock" className="cursor-pointer text-sm font-normal">
                        Только в наличии
                    </Label>
                </div>
            </div>
        </div>
    );
}

// Компонент карточки для режима списка
function ProductListItem({ product }: { product: Product }) {
    const [adding, setAdding] = useState(false);
    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : 0;

    const formatPrice = (price: number) =>
        new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(price);

    const addToCart = () => {
        setAdding(true);
        router.post('/cart/add', { product_id: product.id, quantity: 1 }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    };

    return (
        <Card className="overflow-hidden">
            <div className="flex gap-4 p-3">
                <Link href={`/product/${product.slug}`} className="shrink-0">
                    <div className="relative h-24 w-24 overflow-hidden rounded-lg bg-muted">
                        {product.image ? (
                            <img src={product.image} alt={product.name} className="h-full w-full object-cover" loading="lazy" />
                        ) : (
                            <div className="flex h-full items-center justify-center text-2xl">📦</div>
                        )}
                        {discount > 0 && (
                            <span className="absolute left-1 top-1 rounded bg-destructive px-1 text-xs text-white">-{discount}%</span>
                        )}
                    </div>
                </Link>
                <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <Link href={`/product/${product.slug}`}>
                        <h3 className="line-clamp-2 text-sm font-medium hover:text-primary">{product.name}</h3>
                    </Link>
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-baseline gap-2">
                            <span className="font-bold text-primary">{formatPrice(product.price)}</span>
                            {product.oldPrice && (
                                <span className="text-xs text-muted-foreground line-through">{formatPrice(product.oldPrice)}</span>
                            )}
                            <span className="text-xs text-muted-foreground">/ {product.unit}</span>
                        </div>
                        <Button size="sm" disabled={!product.inStock || adding} onClick={addToCart} className="shrink-0">
                            {adding ? '...' : product.inStock ? 'В корзину' : 'Нет'}
                        </Button>
                    </div>
                </div>
            </div>
        </Card>
    );
}

export default function Catalog({ products, categories, currentCategory, filters }: CatalogProps) {
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

    const handleFilterChange = (key: string, value: string | boolean | null) => {
        const params = new URLSearchParams(window.location.search);
        if (value === null || value === '') {
            params.delete(key);
        } else {
            params.set(key, String(value));
        }
        if (key !== 'page') {
            params.delete('page');
        }
        router.visit(`${window.location.pathname}?${params.toString()}`, { preserveState: true, preserveScroll: key === 'page' });
    };

    const handleSortChange = (value: string) => {
        handleFilterChange('sort', value === 'popular' ? null : value);
    };

    // Генерация номеров страниц
    const getPageNumbers = () => {
        const current = products.meta.currentPage;
        const last = products.meta.lastPage;
        const pages: number[] = [];

        if (last <= 5) {
            for (let i = 1; i <= last; i++) pages.push(i);
        } else {
            if (current <= 3) {
                pages.push(1, 2, 3, 4, 5);
            } else if (current >= last - 2) {
                pages.push(last - 4, last - 3, last - 2, last - 1, last);
            } else {
                pages.push(current - 2, current - 1, current, current + 1, current + 2);
            }
        }
        return pages;
    };

    return (
        <LandingLayout>
            <Seo
                title={currentCategory?.name || 'Каталог'}
                description={currentCategory
                    ? `${currentCategory.name} - купить в СтройМаркет с доставкой`
                    : 'Каталог строительных материалов - более 10 000 товаров'}
                keywords={currentCategory?.name || 'стройматериалы, каталог, купить'}
            />

            <div className="container mx-auto px-4 py-6 sm:py-8">
                {/* Хлебные крошки */}
                <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground sm:mb-6 sm:gap-2" aria-label="Хлебные крошки">
                    <Link href="/" className="hover:text-primary">Главная</Link>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    <Link href="/catalog" className="hover:text-primary">Каталог</Link>
                    {currentCategory && (
                        <>
                            <ChevronRight className="h-4 w-4" aria-hidden="true" />
                            <span className="text-foreground">{currentCategory.name}</span>
                        </>
                    )}
                </nav>

                <div className="mb-6 flex flex-col gap-2 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-2xl font-bold sm:text-3xl">{currentCategory?.name || 'Каталог товаров'}</h1>
                    <span className="text-sm text-muted-foreground">{products.meta.total} товаров</span>
                </div>

                <div className="flex gap-6 lg:gap-8">
                    {/* Фильтры - десктоп */}
                    <aside className="hidden w-52 shrink-0 lg:block">
                        <Card>
                            <CardContent className="p-4">
                                <FilterSidebar categories={categories} filters={filters} onFilterChange={handleFilterChange} />
                            </CardContent>
                        </Card>
                    </aside>

                    {/* Основной контент */}
                    <div className="min-w-0 flex-1">
                        {/* Панель управления */}
                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 sm:mb-6">
                            <div className="flex items-center gap-2">
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button variant="outline" size="sm" className="lg:hidden">
                                            <Filter className="mr-2 h-4 w-4" aria-hidden="true" />
                                            Фильтры
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent side="left" className="w-72 overflow-y-auto sm:w-80">
                                        <SheetHeader>
                                            <SheetTitle>Фильтры</SheetTitle>
                                        </SheetHeader>
                                        <div className="mt-6">
                                            <FilterSidebar categories={categories} filters={filters} onFilterChange={handleFilterChange} />
                                        </div>
                                    </SheetContent>
                                </Sheet>

                                <Select value={filters.sort || 'popular'} onValueChange={handleSortChange}>
                                    <SelectTrigger className="w-[150px] sm:w-[170px]">
                                        <SlidersHorizontal className="mr-2 h-4 w-4" aria-hidden="true" />
                                        <SelectValue placeholder="Сортировка" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="popular">По популярности</SelectItem>
                                        <SelectItem value="price-asc">Сначала дешевле</SelectItem>
                                        <SelectItem value="price-desc">Сначала дороже</SelectItem>
                                        <SelectItem value="name">По названию</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="hidden items-center gap-1 rounded-lg border p-1 sm:flex">
                                <Button
                                    variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setViewMode('grid')}
                                    aria-label="Сетка"
                                >
                                    <Grid className="h-4 w-4" aria-hidden="true" />
                                </Button>
                                <Button
                                    variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                                    size="icon"
                                    className="h-8 w-8"
                                    onClick={() => setViewMode('list')}
                                    aria-label="Список"
                                >
                                    <List className="h-4 w-4" aria-hidden="true" />
                                </Button>
                            </div>
                        </div>

                        {/* Товары */}
                        {products.data.length > 0 ? (
                            viewMode === 'grid' ? (
                                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4">
                                    {products.data.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {products.data.map((product) => (
                                        <ProductListItem key={product.id} product={product} />
                                    ))}
                                </div>
                            )
                        ) : (
                            <Card className="py-12 text-center">
                                <CardContent>
                                    <p className="text-muted-foreground">Товары не найдены</p>
                                    <Button variant="link" asChild className="mt-2">
                                        <Link href="/catalog">Сбросить фильтры</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        )}

                        {/* Пагинация */}
                        {products.meta.lastPage > 1 && (
                            <nav className="mt-6 flex justify-center sm:mt-8" aria-label="Пагинация">
                                <div className="flex flex-wrap items-center justify-center gap-1">
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={products.meta.currentPage === 1}
                                        onClick={() => handleFilterChange('page', String(products.meta.currentPage - 1))}
                                    >
                                        ←
                                    </Button>
                                    {getPageNumbers().map((page) => (
                                        <Button
                                            key={page}
                                            variant={products.meta.currentPage === page ? 'default' : 'outline'}
                                            size="sm"
                                            className="min-w-[36px]"
                                            onClick={() => handleFilterChange('page', String(page))}
                                        >
                                            {page}
                                        </Button>
                                    ))}
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        disabled={products.meta.currentPage === products.meta.lastPage}
                                        onClick={() => handleFilterChange('page', String(products.meta.currentPage + 1))}
                                    >
                                        →
                                    </Button>
                                </div>
                            </nav>
                        )}
                    </div>
                </div>
            </div>
        </LandingLayout>
    );
}
