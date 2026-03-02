import { Link, router, usePage } from '@inertiajs/react';
import { Check, ChevronRight, Minus, Plus, Scale, ShoppingCart, Truck } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useCompare } from '@/hooks/use-compare';
import { LandingLayout } from '@/layouts/landing-layout';
import { Seo } from '@/shared/components/Seo';
import type { Product as ProductType } from '@/shared/types';
import { ProductCard } from '@/widgets';

interface ProductPageProps {
    product: ProductType;
    relatedProducts: ProductType[];
}

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 0,
    }).format(price);
};

export default function Product({ product, relatedProducts }: ProductPageProps) {
    const { flash } = usePage().props as { flash?: { success?: string } };
    const [quantity, setQuantity] = useState(1);
    const [adding, setAdding] = useState(false);
    const { isCompared, toggle } = useCompare();
    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : 0;

    const attributes = product.attributes || [];

    const addToCart = () => {
        setAdding(true);
        router.post('/cart/add', { product_id: product.id, quantity }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    };

    const maxQuantity = product.stockQuantity || 1;

    return (
        <LandingLayout>
            <Seo
                title={product.name}
                description={product.description || `${product.name} - купить в СтройМаркет с доставкой`}
                keywords={`${product.name}, купить, цена, ${product.category?.name || ''}`}
                type="product"
            />

            <div className="container mx-auto px-4 py-6 sm:py-8">
                {/* Хлебные крошки */}
                <nav className="mb-4 flex flex-wrap items-center gap-1 text-sm text-muted-foreground sm:mb-6 sm:gap-2" aria-label="Хлебные крошки">
                    <Link href="/" className="hover:text-primary">Главная</Link>
                    <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <Link href="/catalog" className="hover:text-primary">Каталог</Link>
                    {product.category && (
                        <>
                            <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                            <Link href={`/catalog/${product.category.slug}`} className="hover:text-primary">
                                {product.category.name}
                            </Link>
                        </>
                    )}
                    <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="line-clamp-1 text-foreground">{product.name}</span>
                </nav>

                <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
                    {/* Изображение */}
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-muted sm:rounded-2xl">
                        {product.image ? (
                            <img
                                src={product.image}
                                alt={product.name}
                                className="h-full w-full object-cover"
                                loading="eager"
                            />
                        ) : (
                            <div className="flex h-full items-center justify-center text-6xl sm:text-8xl">📦</div>
                        )}
                        {discount > 0 && (
                            <Badge variant="destructive" className="absolute left-3 top-3 text-sm sm:left-4 sm:top-4">
                                -{discount}%
                            </Badge>
                        )}
                    </div>

                    {/* Информация */}
                    <div>
                        <h1 className="mb-3 text-xl font-bold sm:mb-4 sm:text-2xl lg:text-3xl">{product.name}</h1>

                        <div className="mb-4 flex flex-wrap items-baseline gap-2 sm:mb-6 sm:gap-3">
                            <span className="text-2xl font-bold text-primary sm:text-3xl">
                                {formatPrice(product.price)}
                            </span>
                            {product.oldPrice && (
                                <span className="text-lg text-muted-foreground line-through sm:text-xl">
                                    {formatPrice(product.oldPrice)}
                                </span>
                            )}
                            <span className="text-muted-foreground">/ {product.unit}</span>
                        </div>

                        {/* Наличие */}
                        <div className="mb-4 sm:mb-6">
                            {product.inStock ? (
                                <Badge variant="default" className="bg-success text-success-foreground">
                                    В наличии: {product.stockQuantity.toLocaleString('ru-RU')} {product.unit}
                                </Badge>
                            ) : (
                                <Badge variant="secondary">Нет в наличии</Badge>
                            )}
                        </div>

                        {/* Количество и корзина */}
                        <Card className="mb-4 sm:mb-6">
                            <CardContent className="p-3 sm:p-4">
                                {flash?.success && (
                                    <div className="mb-3 rounded bg-green-100 p-2 text-sm text-green-800 dark:bg-green-900/30 dark:text-green-400">
                                        {flash.success}
                                    </div>
                                )}
                                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            aria-label="Уменьшить количество"
                                        >
                                            <Minus className="h-4 w-4" aria-hidden="true" />
                                        </Button>
                                        <Input
                                            type="number"
                                            value={quantity}
                                            onChange={(e) => setQuantity(Math.max(1, Math.min(maxQuantity, Number(e.target.value))))}
                                            className="w-20 text-center"
                                            min={1}
                                            max={maxQuantity}
                                            aria-label="Количество"
                                        />
                                        <Button
                                            variant="outline"
                                            size="icon"
                                            onClick={() => setQuantity(Math.min(maxQuantity, quantity + 1))}
                                            disabled={quantity >= maxQuantity}
                                            aria-label="Увеличить количество"
                                        >
                                            <Plus className="h-4 w-4" aria-hidden="true" />
                                        </Button>
                                    </div>
                                    <div className="flex-1">
                                        <div className="text-sm text-muted-foreground">Сумма:</div>
                                        <div className="text-xl font-bold">
                                            {formatPrice(product.price * quantity)}
                                        </div>
                                    </div>
                                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                                        <Button size="lg" disabled={!product.inStock || adding} onClick={addToCart} className="w-full sm:w-auto">
                                            <ShoppingCart className="mr-2 h-5 w-5" aria-hidden="true" />
                                            {adding ? 'Добавление...' : 'В корзину'}
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="lg"
                                            onClick={() => toggle(product)}
                                            className="w-full sm:w-auto"
                                        >
                                            {isCompared(product.id) ? (
                                                <Check className="mr-2 h-4 w-4" aria-hidden="true" />
                                            ) : (
                                                <Scale className="mr-2 h-4 w-4" aria-hidden="true" />
                                            )}
                                            {isCompared(product.id) ? 'В сравнении' : 'Сравнить'}
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Доставка */}
                        <div className="mb-4 flex items-center gap-3 rounded-lg bg-muted p-3 sm:mb-6 sm:p-4">
                            <Truck className="h-5 w-5 shrink-0 text-primary sm:h-6 sm:w-6" aria-hidden="true" />
                            <div>
                                <div className="font-medium">Бесплатная доставка</div>
                                <div className="text-sm text-muted-foreground">При заказе от 50 000 ₽</div>
                            </div>
                        </div>

                        {/* Описание */}
                        {product.description && (
                            <div className="mb-4 sm:mb-6">
                                <h2 className="mb-2 text-lg font-semibold sm:mb-3">Описание</h2>
                                <p className="text-sm text-muted-foreground sm:text-base">{product.description}</p>
                            </div>
                        )}

                        {/* Характеристики */}
                        {attributes.length > 0 && (
                            <>
                                <Separator className="my-4 sm:my-6" />
                                <div>
                                    <h2 className="mb-3 text-lg font-semibold sm:mb-4">Характеристики</h2>
                                    <div className="space-y-2">
                                        {attributes.map((attr, index) => (
                                            <div
                                                key={index}
                                                className="flex justify-between border-b border-dashed py-2 text-sm last:border-0 sm:text-base"
                                            >
                                                <span className="text-muted-foreground">{attr.name}</span>
                                                <span className="font-medium">{attr.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Похожие товары */}
                {relatedProducts.length > 0 && (
                    <section className="mt-12 sm:mt-16" aria-labelledby="related-heading">
                        <h2 id="related-heading" className="mb-6 text-2xl font-bold">Похожие товары</h2>
                        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
                            {relatedProducts.map((p) => (
                                <ProductCard key={p.id} product={p} />
                            ))}
                        </div>
                    </section>
                )}
            </div>
        </LandingLayout>
    );
}
