import { LandingLayout } from '@/layouts/landing-layout';
import { Seo } from '@/shared/components/Seo';
import type { PaginatedResponse, Product } from '@/shared/types';
import { ProductCard } from '@/widgets';

interface SalesProps {
    products: PaginatedResponse<Product>;
}

export default function Sales({ products }: SalesProps) {
    return (
        <LandingLayout>
            <Seo
                title="Акции и скидки"
                description="Специальные предложения на строительные материалы. Скидки до 30% на популярные товары."
                keywords="акции, скидки, распродажа, стройматериалы"
            />

            <div className="container mx-auto px-4 py-8 sm:py-12">
                <div className="mb-6 text-center sm:mb-8">
                    <h1 className="mb-2 text-2xl font-bold sm:mb-4 sm:text-4xl">Акции и скидки</h1>
                    <p className="text-sm text-muted-foreground sm:text-lg">
                        Специальные предложения на строительные материалы
                    </p>
                </div>

                {products.data.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:gap-6">
                        {products.data.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="py-12 text-center">
                        <p className="text-muted-foreground">Сейчас нет активных акций</p>
                    </div>
                )}
            </div>
        </LandingLayout>
    );
}
