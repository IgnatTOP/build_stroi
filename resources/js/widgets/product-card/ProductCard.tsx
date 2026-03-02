import { Link, router } from '@inertiajs/react';
import { Check, Scale, ShoppingCart } from 'lucide-react';
import { useState } from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Toggle } from '@/components/ui/toggle';
import { useCompare } from '@/hooks/use-compare';
import type { Product } from '@/shared/types';

interface ProductCardProps {
    product: Product;
}

const formatPrice = (price: number) => {
    return new Intl.NumberFormat('ru-RU', {
        style: 'currency',
        currency: 'RUB',
        maximumFractionDigits: 0,
    }).format(price);
};

export function ProductCard({ product }: ProductCardProps) {
    const [adding, setAdding] = useState(false);
    const { isCompared, toggle } = useCompare();

    const discount = product.oldPrice
        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
        : 0;

    const addToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setAdding(true);
        router.post('/cart/add', { product_id: product.id, quantity: 1 }, {
            preserveScroll: true,
            onFinish: () => setAdding(false),
        });
    };

    return (
        <Card className="group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
            <Link href={`/product/${product.slug}`} className="block">
                <div className="relative aspect-square overflow-hidden bg-muted">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-3xl" aria-hidden="true">📦</div>
                    )}

                    <div className="absolute right-1.5 top-1.5">
                        <Toggle
                            aria-label={isCompared(product.id) ? 'Убрать из сравнения' : 'Добавить к сравнению'}
                            pressed={isCompared(product.id)}
                            onPressedChange={(pressed) => {
                                toggle(product);
                            }}
                            className="h-7 w-7 rounded-full bg-background/80 p-0 shadow-sm hover:bg-background"
                        >
                            {isCompared(product.id) ? (
                                <Check className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                            ) : (
                                <Scale className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                        </Toggle>
                    </div>

                    {/* Бейджи */}
                    <div className="absolute left-1.5 top-1.5 flex flex-col gap-1">
                        {discount > 0 && (
                            <Badge variant="destructive" className="px-1.5 py-0 text-[10px]">
                                -{discount}%
                            </Badge>
                        )}
                        {!product.inStock && (
                            <Badge variant="secondary" className="px-1.5 py-0 text-[10px]">
                                Нет в наличии
                            </Badge>
                        )}
                    </div>
                </div>
            </Link>

            <CardContent className="flex-1 p-2 sm:p-3">
                <Link href={`/product/${product.slug}`}>
                    <h3 className="mb-1.5 line-clamp-2 min-h-[2.5rem] text-xs font-medium leading-tight transition-colors hover:text-primary sm:text-sm">
                        {product.name}
                    </h3>
                </Link>

                <div className="flex flex-wrap items-baseline gap-1">
                    <span className="text-sm font-bold text-primary sm:text-base">
                        {formatPrice(product.price)}
                    </span>
                    {product.oldPrice && (
                        <span className="text-[10px] text-muted-foreground line-through sm:text-xs">
                            {formatPrice(product.oldPrice)}
                        </span>
                    )}
                    <span className="text-[10px] text-muted-foreground sm:text-xs">/ {product.unit}</span>
                </div>
            </CardContent>

            <CardFooter className="p-2 pt-0 sm:p-3 sm:pt-0">
                <Button
                    className="h-8 w-full text-xs sm:h-9 sm:text-sm"
                    size="sm"
                    disabled={!product.inStock || adding}
                    onClick={addToCart}
                >
                    <ShoppingCart className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                    <span>{adding ? 'Добавление...' : product.inStock ? 'В корзину' : 'Нет в наличии'}</span>
                </Button>
            </CardFooter>
        </Card>
    );
}
