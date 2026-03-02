import { Head } from '@inertiajs/react';

interface SeoProps {
    title: string;
    description?: string;
    keywords?: string;
    image?: string;
    type?: 'website' | 'product' | 'article';
    noindex?: boolean;
}

export function Seo({
    title,
    description = 'СтройМаркет - интернет-магазин строительных материалов с доставкой по России',
    keywords,
    image,
    type = 'website',
    noindex = false,
}: SeoProps) {
    const fullTitle = `${title} | СтройМаркет`;

    return (
        <Head>
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            {keywords && <meta name="keywords" content={keywords} />}
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={description} />
            <meta property="og:type" content={type} />
            {image && <meta property="og:image" content={image} />}
            
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={description} />
        </Head>
    );
}
