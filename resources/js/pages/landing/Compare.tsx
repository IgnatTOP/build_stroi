import { Link, router } from '@inertiajs/react';
import { Check, Scale, ShoppingCart, Trash2 } from 'lucide-react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { LandingLayout } from '@/layouts/landing-layout';
import { Seo } from '@/shared/components/Seo';
import type { Product } from '@/shared/types';
import { useCompare } from '@/hooks/use-compare';

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 0,
    }).format(price);
};

const getAttributeRow = (products: Product[], attributeName: string) => {
    return products.map((product) => {
        const attributes = product.attributes || [];
        const value = attributes.find((attr) => attr.name === attributeName)?.value;
        return value || '—';
    });
};

export default function Compare() {
    const { items, remove, clear } = useCompare();

    const attributes = items.reduce<string[]>((acc, product) => {
        const list = Array.isArray(product.attributes) ? product.attributes : [];
        list.forEach((attr) => {
            if (!acc.includes(attr.name)) acc.push(attr.name);
        });
        return acc;
    }, []);

    const addToCart = (productId: number) => {
        router.post('/cart/add', { product_id: productId, quantity: 1 }, { preserveScroll: true });
    };

    return (
        <LandingLayout>
            <Seo
                title="Сравнение товаров"
                description="Сравните товары по цене и характеристикам, чтобы выбрать лучшее предложение"
                keywords="сравнение товаров, сравнить товары"
            />

            <div className="container mx-auto px-4 py-6 sm:py-8">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-bold sm:text-3xl">Сравнение товаров</h1>
                        <p className="text-sm text-muted-foreground">Выбрано: {items.length}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                        <Button variant="outline" asChild>
                            <Link href="/catalog">Продолжить покупки</Link>
                        </Button>
                        {items.length > 0 && (
                            <Button variant="ghost" onClick={clear} className="text-destructive hover:text-destructive">
                                Очистить список
                            </Button>
                        )}
                    </div>
                </div>

                {items.length === 0 ? (
                    <Card>
                        <CardContent className="flex flex-col items-center gap-3 p-10 text-center">
                            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
                                <Scale className="h-6 w-6" aria-hidden="true" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold">Список сравнения пуст</h2>
                                <p className="text-sm text-muted-foreground">Добавьте товары из каталога, чтобы сравнить их характеристики.</p>
                            </div>
                            <Button asChild>
                                <Link href="/catalog">Перейти в каталог</Link>
                            </Button>
                        </CardContent>
                    </Card>
                ) : (
                    <div className="space-y-6">
                        <div className="overflow-x-auto rounded-lg border border-border/60">
                            <div className="min-w-[720px]">
                                <div className="grid" style={{ gridTemplateColumns: `200px repeat(${items.length}, minmax(220px, 1fr))` }}>
                                    <div className="bg-muted/50 p-4 text-sm font-medium text-muted-foreground">Товары</div>
                                    {items.map((product) => (
                                        <div key={product.id} className="border-l border-border/60 p-4">
                                            <div className="flex flex-col gap-3">
                                                <Link href={`/product/${product.slug}`} className="font-medium hover:text-primary">
                                                    {product.name}
                                                </Link>
                                                <div className="aspect-square overflow-hidden rounded-lg bg-muted">
                                                    {product.image ? (
                                                        <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center text-3xl">📦</div>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-lg font-bold text-primary">
                                                        {formatPrice(product.price)}
                                                    </span>
                                                    {product.oldPrice && (
                                                        <span className="text-xs text-muted-foreground line-through">
                                                            {formatPrice(product.oldPrice)}
                                                        </span>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <Button size="sm" onClick={() => addToCart(product.id)}>
                                                        <ShoppingCart className="mr-2 h-4 w-4" aria-hidden="true" />
                                                        В корзину
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="text-destructive hover:text-destructive"
                                                        onClick={() => remove(product.id)}
                                                    >
                                                        <Trash2 className="mr-2 h-4 w-4" aria-hidden="true" />
                                                        Удалить
                                                    </Button>
                                                </div>
                                                <Badge variant={product.inStock ? 'default' : 'secondary'} className={product.inStock ? 'bg-success text-success-foreground' : ''}>
                                                    {product.inStock ? 'В наличии' : 'Нет в наличии'}
                                                </Badge>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <Separator />

                                <div className="grid" style={{ gridTemplateColumns: `200px repeat(${items.length}, minmax(220px, 1fr))` }}>
                                    <div className="bg-muted/50 p-4 text-sm font-medium text-muted-foreground">Ед. изм.</div>
                                    {items.map((product) => (
                                        <div key={product.id} className="border-l border-border/60 p-4 text-sm">
                                            {product.unit}
                                        </div>
                                    ))}
                                </div>

                                <Separator />

                                <div className="grid" style={{ gridTemplateColumns: `200px repeat(${items.length}, minmax(220px, 1fr))` }}>
                                    <div className="bg-muted/50 p-4 text-sm font-medium text-muted-foreground">Остаток</div>
                                    {items.map((product) => (
                                        <div key={product.id} className="border-l border-border/60 p-4 text-sm">
                                            {product.inStock ? (
                                                <span>{product.stockQuantity.toLocaleString('ru-RU')} {product.unit}</span>
                                            ) : (
                                                '—'
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {attributes.length > 0 && (
                                    <>
                                        <Separator />
                                        {attributes.map((name) => (
                                            <div key={name}>
                                                <div className="grid" style={{ gridTemplateColumns: `200px repeat(${items.length}, minmax(220px, 1fr))` }}>
                                                    <div className="bg-muted/50 p-4 text-sm font-medium text-muted-foreground">{name}</div>
                                                    {getAttributeRow(items, name).map((value, index) => (
                                                        <div key={`${name}-${index}`} className="border-l border-border/60 p-4 text-sm">
                                                            {value}
                                                        </div>
                                                    ))}
                                                </div>
                                                <Separator />
                                            </div>
                                        ))}
                                    </>
                                )}
                            </div>
                        </div>

                        <div className="rounded-lg border border-border/60 bg-muted/30 p-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Check className="h-4 w-4 text-primary" aria-hidden="true" />
                                Добавляйте товары в список сравнения на странице товара или в карточках каталога.
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </LandingLayout>
    );
}
