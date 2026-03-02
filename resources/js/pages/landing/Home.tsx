import { Seo } from '@/shared/components/Seo';
import { LandingLayout } from '@/layouts/landing-layout';
import type { Category, Product } from '@/shared/types';
import { CallToAction, CategoryList, FeaturedProducts, Features, Hero } from '@/widgets';

interface HomeProps {
    featuredProducts: Product[];
    saleProducts: Product[];
    categories: Category[];
}

export default function Home({ featuredProducts, saleProducts, categories }: HomeProps) {
    return (
        <LandingLayout>
            <Seo
                title="Главная"
                description="СтройМаркет - интернет-магазин строительных материалов. Более 10 000 товаров с доставкой по России. Кирпич, цемент, пиломатериалы, кровля."
                keywords="стройматериалы, строительные материалы, кирпич, цемент, доска, купить"
            />

            <Hero />
            <CategoryList categories={categories} />
            
            {featuredProducts.length > 0 && (
                <FeaturedProducts
                    title="Популярные товары"
                    products={featuredProducts}
                    viewAllLink="/catalog"
                />
            )}
            
            <Features />
            
            {saleProducts.length > 0 && (
                <FeaturedProducts
                    title="Товары со скидкой"
                    products={saleProducts}
                    viewAllLink="/sales"
                />
            )}
            
            <CallToAction />
        </LandingLayout>
    );
}
