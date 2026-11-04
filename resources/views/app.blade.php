<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" @class(['dark' => ($appearance ?? 'system') == 'dark'])>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        {{-- Inline script to detect system dark mode preference and apply it immediately --}}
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

        {{-- Inline style to set the HTML background color based on our theme in app.css --}}
        <style>
            html {
                background-color: oklch(1 0 0);
            }

            html.dark {
                background-color: oklch(0.145 0 0);
            }
        </style>

        @php
            $seo = \App\Models\SeoSetting::first();
            $profile = \App\Models\ProfileSetting::first();

            $metaTitle = $seo?->meta_title ?: ($profile?->brand_title ? "{$profile->brand_title} | Website Development" : config('app.name', 'ZIDEV'));
            $metaDescription = $seo?->meta_description ?: 'Official portfolio of ZIDEV - High-performance website development with Laravel, React, Inertia, and GSAP.';
            $keywords = $seo?->meta_keywords;
            $author = $seo?->author ?: ($profile?->name ?: 'ZIDEV');
            $robots = $seo?->robots ?: 'index, follow';
            $canonicalUrl = $seo?->canonical_url ?: url()->current();

            // Open Graph & Social Cards (WhatsApp, Facebook, LinkedIn, X, Telegram)
            $ogTitle = $seo?->og_title ?: $metaTitle;
            $ogDescription = $seo?->og_description ?: $metaDescription;

            $rawOgImage = $seo?->og_image_url ?: '/images/og-preview.png';
            $ogImage = str_starts_with($rawOgImage, 'http://') || str_starts_with($rawOgImage, 'https://')
                ? $rawOgImage
                : url($rawOgImage);

            if ($seo?->updated_at && !str_contains($ogImage, '?')) {
                $ogImage .= '?v=' . $seo->updated_at->timestamp;
            }

            $rawFavicon = $seo?->favicon_url ?: '/images/zidev-logo.png';
            $favicon = str_starts_with($rawFavicon, 'http://') || str_starts_with($rawFavicon, 'https://')
                ? $rawFavicon
                : url($rawFavicon);

            $twitterCard = $seo?->twitter_card ?: 'summary_large_image';
            $twitterHandle = $seo?->twitter_handle;
            $siteVerification = $seo?->google_site_verification;
        @endphp

        <meta name="description" content="{{ $metaDescription }}">
        @if(!empty($keywords))
            <meta name="keywords" content="{{ $keywords }}">
        @endif
        @if(!empty($author))
            <meta name="author" content="{{ $author }}">
        @endif
        <meta name="robots" content="{{ $robots }}">
        <link rel="canonical" href="{{ $canonicalUrl }}">

        {{-- Open Graph / Facebook / WhatsApp / LinkedIn / Telegram --}}
        <meta property="og:type" content="website">
        <meta property="og:site_name" content="{{ $profile?->brand_title ?: config('app.name', 'ZIDEV') }}">
        <meta property="og:url" content="{{ $canonicalUrl }}">
        <meta property="og:title" content="{{ $ogTitle }}">
        <meta property="og:description" content="{{ $ogDescription }}">
        <meta property="og:image" content="{{ $ogImage }}">
        <meta property="og:image:secure_url" content="{{ $ogImage }}">
        <meta property="og:image:type" content="{{ str_contains(strtolower($ogImage), '.png') ? 'image/png' : 'image/jpeg' }}">
        <meta property="og:image:width" content="1200">
        <meta property="og:image:height" content="630">
        <meta property="og:image:alt" content="{{ $ogTitle }}">

        {{-- Twitter / X Cards --}}
        <meta name="twitter:card" content="{{ $twitterCard }}">
        <meta name="twitter:title" content="{{ $ogTitle }}">
        <meta name="twitter:description" content="{{ $ogDescription }}">
        <meta name="twitter:image" content="{{ $ogImage }}">
        @if(!empty($twitterHandle))
            <meta name="twitter:site" content="{{ $twitterHandle }}">
            <meta name="twitter:creator" content="{{ $twitterHandle }}">
        @endif

        {{-- Google Site Verification --}}
        @if(!empty($siteVerification))
            <meta name="google-site-verification" content="{{ $siteVerification }}">
        @endif

        {{-- Favicons --}}
        <link rel="icon" href="{{ $favicon }}">
        <link rel="apple-touch-icon" href="{{ $favicon }}">

        @if(!empty($seo?->google_analytics_id))
            <script async src="https://www.googletagmanager.com/gtag/js?id={{ $seo->google_analytics_id }}"></script>
            <script>
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '{{ $seo->google_analytics_id }}');
            </script>
        @endif

        @fonts

        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        <x-inertia::head>
            <title>{{ $metaTitle }}</title>
        </x-inertia::head>
    </head>
    <body class="font-sans antialiased">
        <x-inertia::app />
    </body>
</html>
