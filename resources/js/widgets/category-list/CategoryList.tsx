import { Link } from '@inertiajs/react';
import { Blocks, Hammer, Home, Layers, Package, TreePine, Wrench, Zap } from 'lucide-react';

import { Card, CardContent } from '@/components/ui/card';
import { categories as defaultCategories } from '@/shared/config/site';
import type { Category } from '@/shared/types';

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    Blocks,
    Package,
    TreePine,
    Home,
    Layers,
    Wrench,
    Hammer,
    Zap,
};

interface CategoryListProps {
    categories?: Category[];
}

export function CategoryList({ categories }: CategoryListProps) {
    const items = categories?.length ? categories : defaultCategories;

    return (
        <section className="py-12 sm:py-16" aria-labelledby="categories-heading">
            <div className="container mx-auto px-4">
                <div className="mb-8 text-center sm:mb-10">
                    <h2 id="categories-heading" className="mb-2 text-2xl font-bold sm:mb-3 sm:text-3xl">
                        Категории товаров
                    </h2>
                    <p className="text-sm text-muted-foreground sm:text-base">
                        Выберите нужную категорию для быстрого поиска
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:gap-6">
                    {items.map((category) => {
                        const Icon = iconMap[category.icon || 'Package'] || Package;
                        return (
                            <Link key={category.id} href={`/catalog/${category.slug}`}>
                                <Card className="group h-full transition-all hover:border-primary hover:shadow-md">
                                    <CardContent className="flex flex-col items-center p-4 text-center sm:p-6">
                                        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground sm:mb-4 sm:h-14 sm:w-14">
                                            <Icon className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true" />
                                        </div>
                                        <h3 className="text-sm font-semibold sm:text-base">{category.name}</h3>
                                    </CardContent>
                                </Card>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
