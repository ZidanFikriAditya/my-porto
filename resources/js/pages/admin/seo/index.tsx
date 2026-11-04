import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import {
    Search,
    Globe,
    Share2,
    Upload,
    Save,
    CheckCircle2,
    Eye,
    Sparkles,
    ShieldCheck,
    LineChart,
} from 'lucide-react';
import type { SeoSetting } from '@/types/portfolio';

interface SeoIndexProps {
    seo: SeoSetting;
}

export default function SeoIndex({ seo }: SeoIndexProps) {
    const [saved, setSaved] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        meta_title: seo.meta_title || '',
        meta_description: seo.meta_description || '',
        meta_keywords: seo.meta_keywords || '',
        author: seo.author || '',
        canonical_url: seo.canonical_url || '',
        robots: seo.robots || 'index, follow',
        og_title: seo.og_title || '',
        og_description: seo.og_description || '',
        og_image_url: seo.og_image_url || '/images/og-preview.png',
        og_image_file: null as File | null,
        favicon_url: seo.favicon_url || '/images/zidev-logo.png',
        favicon_file: null as File | null,
        twitter_card: seo.twitter_card || 'summary_large_image',
        twitter_handle: seo.twitter_handle || '@zidev_dev',
        google_site_verification: seo.google_site_verification || '',
        google_analytics_id: seo.google_analytics_id || '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/seo', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            },
        });
    };

    const effectiveTitle = data.meta_title || 'ZIDEV | Website Development';
    const effectiveDescription =
        data.meta_description ||
        'Official portfolio of Zulfan (ZIDEV). Specialized in full-stack web engineering with Laravel, React, Inertia.js, and interactive GSAP animations.';
    const effectiveOgTitle = data.og_title || effectiveTitle;
    const effectiveOgDesc = data.og_description || effectiveDescription;
    const effectiveDomain = (data.canonical_url || 'https://zidev.dev').replace(
        /^https?:\/\//,
        ''
    );

    return (
        <>
            <Head title="SEO & Social Media Settings" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-5xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Search className="w-5 h-5 text-indigo-500" />
                            <span>SEO & Social Share Optimization</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Configure Google search metadata, social sharing cards (Open Graph / WhatsApp / Twitter), and custom website favicon.
                        </p>
                    </div>

                    {saved && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 shadow-xs">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>SEO Settings Saved!</span>
                        </div>
                    )}
                </div>

                {/* 2-Column Live Previews: Google Search & Social Media Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Google Search Result Preview */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-500">
                            <span className="flex items-center gap-1.5">
                                <Globe className="w-4 h-4 text-emerald-500" />
                                <span>Google Search Snippet Preview</span>
                            </span>
                            <span className="text-[11px] font-mono font-normal">
                                {data.meta_title.length}/60 chars
                            </span>
                        </div>

                        <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-200/80 dark:border-neutral-700 space-y-1 font-sans">
                            <div className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                                <div className="h-4 w-4 rounded-full bg-white flex items-center justify-center p-0.5 border border-neutral-200">
                                    <img
                                        src={data.favicon_url || '/images/zidev-logo.png'}
                                        alt="Favicon"
                                        className="h-full w-full object-contain"
                                    />
                                </div>
                                <span className="font-semibold text-neutral-800 dark:text-neutral-200 truncate">
                                    {effectiveDomain}
                                </span>
                            </div>
                            <h3 className="text-base font-medium text-[#1a0dab] dark:text-[#8ab4f8] hover:underline cursor-pointer line-clamp-1 leading-snug">
                                {effectiveTitle}
                            </h3>
                            <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                                {effectiveDescription}
                            </p>
                        </div>
                    </div>

                    {/* Social Media Card (Open Graph / WhatsApp / Twitter Preview) */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 space-y-3 shadow-xs">
                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-neutral-500">
                            <span className="flex items-center gap-1.5">
                                <Share2 className="w-4 h-4 text-sky-500" />
                                <span>Social Share Card (OG Preview)</span>
                            </span>
                            <span className="text-[11px] font-mono font-normal">
                                1200 x 630 px
                            </span>
                        </div>

                        <div className="rounded-xl overflow-hidden border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800">
                            <div className="relative aspect-16/9 w-full bg-[#070e24] flex items-center justify-center overflow-hidden">
                                {data.og_image_url ? (
                                    <img
                                        src={data.og_image_url}
                                        alt="OG Share Preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="text-neutral-400 text-xs flex flex-col items-center gap-1">
                                        <Share2 className="w-6 h-6" />
                                        <span>No share image selected</span>
                                    </div>
                                )}
                            </div>
                            <div className="p-3 bg-white dark:bg-neutral-900 space-y-0.5 border-t border-neutral-200 dark:border-neutral-700">
                                <p className="text-[10px] uppercase font-bold text-neutral-400">
                                    {effectiveDomain}
                                </p>
                                <p className="text-xs font-bold text-neutral-900 dark:text-white line-clamp-1">
                                    {effectiveOgTitle}
                                </p>
                                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-1">
                                    {effectiveOgDesc}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Settings Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* 1. Core Meta Information */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-5">
                        <div className="flex items-center gap-2 pb-3 border-b border-sidebar-border">
                            <Search className="w-4 h-4 text-indigo-500" />
                            <h2 className="font-bold text-base text-neutral-900 dark:text-white">
                                Search Engine Metadata (Google, Bing)
                            </h2>
                        </div>

                        <div className="space-y-4">
                            <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Meta Title *
                                    </label>
                                    <span
                                        className={`text-xs font-mono font-semibold ${
                                            data.meta_title.length > 60
                                                ? 'text-amber-500'
                                                : 'text-neutral-400'
                                        }`}
                                    >
                                        {data.meta_title.length} / 60 recommended
                                    </span>
                                </div>
                                <input
                                    type="text"
                                    required
                                    value={data.meta_title}
                                    onChange={(e) => setData('meta_title', e.target.value)}
                                    placeholder="e.g. ZIDEV | Website Development & High-Performance Solutions"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                                {errors.meta_title && (
                                    <p className="text-xs text-red-500">{errors.meta_title}</p>
                                )}
                            </div>

                            <div className="space-y-1.5">
                                <div className="flex justify-between items-center">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Meta Description
                                    </label>
                                    <span
                                        className={`text-xs font-mono font-semibold ${
                                            data.meta_description.length > 160
                                                ? 'text-amber-500'
                                                : 'text-neutral-400'
                                        }`}
                                    >
                                        {data.meta_description.length} / 160 recommended
                                    </span>
                                </div>
                                <textarea
                                    rows={3}
                                    value={data.meta_description}
                                    onChange={(e) => setData('meta_description', e.target.value)}
                                    placeholder="A concise summary of your skills, agency, or portfolio that appears in Google search snippets..."
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Meta Keywords (comma separated)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.meta_keywords}
                                        onChange={(e) => setData('meta_keywords', e.target.value)}
                                        placeholder="website development, full-stack, laravel, react, portfolio"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Author
                                    </label>
                                    <input
                                        type="text"
                                        value={data.author}
                                        onChange={(e) => setData('author', e.target.value)}
                                        placeholder="Zulfan | ZIDEV"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Canonical URL
                                    </label>
                                    <input
                                        type="text"
                                        value={data.canonical_url}
                                        onChange={(e) => setData('canonical_url', e.target.value)}
                                        placeholder="https://zidev.dev"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Robots Indexing
                                    </label>
                                    <select
                                        value={data.robots}
                                        onChange={(e) => setData('robots', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    >
                                        <option value="index, follow">index, follow (Recommended - Allow search engines)</option>
                                        <option value="noindex, follow">noindex, follow (Do not index page, follow links)</option>
                                        <option value="noindex, nofollow">noindex, nofollow (Block all indexing)</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2. Open Graph & Social Share Preview Image */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-5">
                        <div className="flex items-center gap-2 pb-3 border-b border-sidebar-border">
                            <Share2 className="w-4 h-4 text-sky-500" />
                            <h2 className="font-bold text-base text-neutral-900 dark:text-white">
                                Social Media Sharing & Open Graph Banner (WhatsApp, X, Facebook, LinkedIn)
                            </h2>
                        </div>

                        <div className="space-y-4">
                            {/* OG Image Upload & URL */}
                            <div className="p-4 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/40 space-y-3">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 block">
                                    Social Share Preview Image (og:image) - Recommended: 1200x630 px
                                </label>
                                <div className="flex flex-col sm:flex-row items-center gap-4">
                                    <div className="h-20 w-36 rounded-xl overflow-hidden bg-[#070e24] border border-neutral-200 dark:border-neutral-700 flex items-center justify-center shrink-0">
                                        {data.og_image_url ? (
                                            <img
                                                src={data.og_image_url}
                                                alt="OG Preview"
                                                className="h-full w-full object-cover"
                                            />
                                        ) : (
                                            <Share2 className="w-6 h-6 text-neutral-400" />
                                        )}
                                    </div>
                                    <div className="space-y-2 flex-1 w-full">
                                        <input
                                            type="text"
                                            value={data.og_image_url}
                                            onChange={(e) => setData('og_image_url', e.target.value)}
                                            placeholder="/images/og-preview.png or https://..."
                                            className="w-full px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-xs"
                                        />
                                        <div className="flex items-center gap-2">
                                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold hover:bg-neutral-100 transition-colors">
                                                <Upload className="w-3 h-3" />
                                                <span>Upload Custom Share Banner</span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) {
                                                            setData('og_image_file', file);
                                                            setData('og_image_url', URL.createObjectURL(file));
                                                        }
                                                    }}
                                                />
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => setData('og_image_url', '/images/og-preview.png')}
                                                className="text-xs text-neutral-500 hover:text-black dark:hover:text-white underline"
                                            >
                                                Reset to Default ZIDEV Banner
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        OG Custom Title (optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.og_title}
                                        onChange={(e) => setData('og_title', e.target.value)}
                                        placeholder="Defaults to Meta Title if empty"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Twitter Card Type
                                    </label>
                                    <select
                                        value={data.twitter_card}
                                        onChange={(e) => setData('twitter_card', e.target.value)}
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    >
                                        <option value="summary_large_image">summary_large_image (Large preview photo)</option>
                                        <option value="summary">summary (Small thumbnail)</option>
                                    </select>
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        Twitter / X Handle
                                    </label>
                                    <input
                                        type="text"
                                        value={data.twitter_handle}
                                        onChange={(e) => setData('twitter_handle', e.target.value)}
                                        placeholder="@zidev_dev"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1.5">
                                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                        OG Custom Description (optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.og_description}
                                        onChange={(e) => setData('og_description', e.target.value)}
                                        placeholder="Defaults to Meta Description if empty"
                                        className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 3. Favicon & Browser Tab Branding */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-4">
                        <div className="flex items-center gap-2 pb-3 border-b border-sidebar-border">
                            <Globe className="w-4 h-4 text-emerald-500" />
                            <h2 className="font-bold text-base text-neutral-900 dark:text-white">
                                Website Favicon (Replaces Laravel Tab Icon)
                            </h2>
                        </div>

                        <div className="p-4 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/40">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-14 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center p-2 shadow-xs shrink-0">
                                    <img
                                        src={data.favicon_url || '/images/zidev-logo.png'}
                                        alt="Favicon preview"
                                        className="max-h-full max-w-full object-contain"
                                    />
                                </div>
                                <div className="space-y-2 flex-1">
                                    <input
                                        type="text"
                                        value={data.favicon_url}
                                        onChange={(e) => setData('favicon_url', e.target.value)}
                                        placeholder="/images/zidev-logo.png"
                                        className="w-full px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-xs"
                                    />
                                    <div className="flex items-center gap-2">
                                        <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold hover:bg-neutral-100 transition-colors">
                                            <Upload className="w-3 h-3" />
                                            <span>Upload Custom Favicon (.png / .ico)</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        setData('favicon_file', file);
                                                        setData('favicon_url', URL.createObjectURL(file));
                                                    }
                                                }}
                                            />
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setData('favicon_url', '/images/zidev-logo.png')}
                                            className="text-xs text-neutral-500 hover:text-black dark:hover:text-white underline"
                                        >
                                            Reset to ZIDEV Icon
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 4. Verification & Analytics Integrations */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-4">
                        <div className="flex items-center gap-2 pb-3 border-b border-sidebar-border">
                            <LineChart className="w-4 h-4 text-amber-500" />
                            <h2 className="font-bold text-base text-neutral-900 dark:text-white">
                                Google Search Console & Analytics
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Google Search Console Verification Code
                                </label>
                                <input
                                    type="text"
                                    value={data.google_site_verification}
                                    onChange={(e) => setData('google_site_verification', e.target.value)}
                                    placeholder="e.g. vZ9X_abc123... (content attribute)"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Google Analytics 4 Measurement ID
                                </label>
                                <input
                                    type="text"
                                    value={data.google_analytics_id}
                                    onChange={(e) => setData('google_analytics_id', e.target.value)}
                                    placeholder="e.g. G-XXXXXXXXXX"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Save Button */}
                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 shadow-md cursor-pointer"
                        >
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Saving...' : 'Save SEO & Social Settings'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

SeoIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'SEO & Social Share', href: '/admin/seo' },
    ],
};
