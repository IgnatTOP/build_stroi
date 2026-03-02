<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <meta name="theme-color" content="#ea580c" media="(prefers-color-scheme: light)">
        <meta name="theme-color" content="#f97316" media="(prefers-color-scheme: dark)">
        
        {{-- SEO Meta Tags --}}
        <meta name="description" content="СтройМаркет - интернет-магазин строительных материалов. Более 10 000 товаров с доставкой по России.">
        <meta name="keywords" content="стройматериалы, строительные материалы, кирпич, цемент, доска, пиломатериалы, кровля, утеплитель, инструменты, купить">
        <meta name="author" content="СтройМаркет">
        <meta name="robots" content="index, follow">
        
        {{-- Open Graph --}}
        <meta property="og:type" content="website">
        <meta property="og:locale" content="ru_RU">
        <meta property="og:site_name" content="СтройМаркет">
        <meta property="og:title" content="СтройМаркет - Строительные материалы с доставкой">
        <meta property="og:description" content="Интернет-магазин строительных материалов. Более 10 000 товаров.">
        <meta property="og:image" content="{{ url('/logo.svg') }}">
        <meta property="og:url" content="{{ url()->current() }}">
        
        {{-- Twitter Card --}}
        <meta name="twitter:card" content="summary_large_image">
        <meta name="twitter:title" content="СтройМаркет">
        <meta name="twitter:description" content="Строительные материалы с доставкой">
        
        {{-- Canonical URL --}}
        <link rel="canonical" href="{{ url()->current() }}">

        {{-- Inline script to detect system dark mode preference --}}
        <script>
            (function() {
                const appearance = '{{ $appearance ?? "system" }}';
                if (appearance === 'system') {
                    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                    if (prefersDark) {
                        document.documentElement.classList.add('dark');
                    }
                }
            })();
        </script>

        {{-- Critical CSS for initial render --}}
        <style>
            html { background-color: oklch(0.985 0 0); }
            html.dark { background-color: oklch(0.14 0.015 250); }
        </style>

        <title inertia>{{ config('app.name', 'СтройМаркет') }}</title>

        {{-- Favicons --}}
        <link rel="icon" href="/favicon.ico" sizes="any">
        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        <link rel="manifest" href="/manifest.json">

        {{-- Preconnect to external resources --}}
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        
        {{-- Font - Inter for professional look --}}
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
        
        {{-- Structured Data for Organization --}}
        <script type="application/ld+json">
        {
            "@@context": "https://schema.org",
            "@@type": "Organization",
            "name": "СтройМаркет",
            "url": "{{ url('/') }}",
            "logo": "{{ url('/logo.svg') }}",
            "contactPoint": {
                "@@type": "ContactPoint",
                "telephone": "+7-800-123-45-67",
                "contactType": "customer service",
                "availableLanguage": "Russian"
            },
            "address": {
                "@@type": "PostalAddress",
                "addressLocality": "Москва",
                "streetAddress": "ул. Строителей, д. 1",
                "addressCountry": "RU"
            }
        }
        </script>
    </body>
</html>
