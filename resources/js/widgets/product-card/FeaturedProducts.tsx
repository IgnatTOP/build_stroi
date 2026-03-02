import { Link } from '@inertiajs/react';
import { ArrowRight } from 'lucide-react';

import { Button } from '@/components/ui/button';
import type { Product } from '@/shared/types';

import { ProductCard } from './ProductCard';

interface FeaturedProductsProps {
    title: string;
    products: Product[];
    viewAllLink?: string;
}

export function FeaturedProducts({ title, products, viewAllLink }: FeaturedProductsProps) {
    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="mb-10 flex items-center justify-between">
                    <h2 className="text-3xl font-bold">{title}</h2>
                    {viewAllLink && (
                        <Button variant="ghost" asChild>
                            <Link href={viewAllLink}>
                                Смотреть все
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    )}
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            </div>
        </section>
    );
}
