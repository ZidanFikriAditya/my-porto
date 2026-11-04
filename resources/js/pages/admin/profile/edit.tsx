import { useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { User, Save, Upload, Sparkles, CheckCircle2, BarChart3, Plus, Trash2, RotateCcw } from 'lucide-react';
import type { ProfileSetting } from '@/types/portfolio';

interface StatItem {
    value: string;
    label_en: string;
    label_id?: string;
}

const defaultStats: StatItem[] = [
    { label_en: 'Years Experience', label_id: 'Tahun Pengalaman', value: '6+' },
    { label_en: 'Completed Projects', label_id: 'Proyek Selesai', value: '48+' },
    { label_en: 'Happy Clients', label_id: 'Klien Puas', value: '35+' },
    { label_en: 'Client Satisfaction', label_id: 'Kepuasan Klien', value: '99%' },
];

interface ProfileEditProps {
    profile: ProfileSetting;
}

export default function ProfileEdit({ profile }: ProfileEditProps) {
    const breadcrumbs = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Profile & Hero Settings', href: '/admin/profile' },
    ];

    const [saved, setSaved] = useState(false);

    const initialStats: StatItem[] =
        profile.stats && Array.isArray(profile.stats) && profile.stats.length > 0
            ? profile.stats
            : defaultStats;

    const { data, setData, post, processing, errors } = useForm({
        name: profile.name || '',
        hero_big_text: profile.hero_big_text || '',
        hero_tagline_en: profile.hero_tagline_en || '',
        hero_tagline_id: profile.hero_tagline_id || '',
        badge_text: profile.badge_text || '',
        brand_title: profile.brand_title || '',
        logo_url: profile.logo_url || '',
        logo_file: null as File | null,
        avatar_url: profile.avatar_url || '',
        avatar_file: null as File | null,
        about_heading_en: profile.about_heading_en || '',
        about_heading_id: profile.about_heading_id || '',
        about_bio_en: profile.about_bio_en || '',
        about_bio_id: profile.about_bio_id || '',
        email: profile.email || '',
        phone: profile.phone || '',
        location: profile.location || '',
        status_badge_en: profile.status_badge_en || '',
        status_badge_id: profile.status_badge_id || '',
        resume_url: profile.resume_url || '',
        github_url: profile.github_url || '',
        linkedin_url: profile.linkedin_url || '',
        dribbble_url: profile.dribbble_url || '',
        twitter_url: profile.twitter_url || '',
        stats: initialStats,
    });

    const handleStatChange = (index: number, field: keyof StatItem, val: string) => {
        const updated = [...data.stats];
        updated[index] = { ...updated[index], [field]: val };
        setData('stats', updated);
    };

    const handleAddStat = () => {
        setData('stats', [
            ...data.stats,
            { value: '10+', label_en: 'New Metric', label_id: 'Metrik Baru' },
        ]);
    };

    const handleRemoveStat = (index: number) => {
        setData('stats', data.stats.filter((_, i) => i !== index));
    };

    const handleResetStats = () => {
        setData('stats', defaultStats);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/admin/profile', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setSaved(true);
                setTimeout(() => setSaved(false), 3000);
            },
        });
    };

    return (
        <>
            <Head title="Profile & Hero Settings" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-5xl">
                <div className="flex items-center justify-between pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <User className="w-5 h-5 text-indigo-500" />
                            <span>Profile & Hero Settings</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Configure your hero branding, layered cutout avatar, and bilingual portfolio details.
                        </p>
                    </div>

                    {saved && (
                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Settings Saved!</span>
                        </div>
                    )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Hero Section Configuration */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-6">
                        <div className="flex items-center gap-2 pb-3 border-b border-sidebar-border">
                            <Sparkles className="w-4 h-4 text-amber-500" />
                            <h2 className="font-bold text-base text-neutral-900 dark:text-white">
                                Hero Section & Visual Branding
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Full Display Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.name}
                                    onChange={(e) => setData('name', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                                {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Hero Giant Typography Text * (Behind Cutout)
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.hero_big_text}
                                    onChange={(e) => setData('hero_big_text', e.target.value)}
                                    placeholder="e.g. ED MATTHEW"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm font-black"
                                />
                                {errors.hero_big_text && <p className="text-xs text-red-500">{errors.hero_big_text}</p>}
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Logo Monogram Badge (Left Topbar)
                                </label>
                                <input
                                    type="text"
                                    value={data.badge_text}
                                    onChange={(e) => setData('badge_text', e.target.value)}
                                    placeholder="e.g. GU"
                                    maxLength={4}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm font-bold uppercase"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Brand Title Text (Beside Logo)
                                </label>
                                <input
                                    type="text"
                                    value={data.brand_title}
                                    onChange={(e) => setData('brand_title', e.target.value)}
                                    placeholder="e.g. ZIDEV"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm font-bold uppercase"
                                />
                            </div>

                            {/* Brand Logo Upload & Preview */}
                            <div className="space-y-1.5 md:col-span-2 p-4 rounded-xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-50/50 dark:bg-neutral-800/40">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 block mb-2">
                                    Brand Logo (Displayed in Navbar & Footer)
                                </label>
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center p-2 shadow-xs">
                                        {data.logo_url ? (
                                            <img src={data.logo_url} alt="Logo" className="max-h-full max-w-full object-contain" />
                                        ) : (
                                            <span className="text-xs font-bold text-neutral-400">NO LOGO</span>
                                        )}
                                    </div>
                                    <div className="space-y-2 flex-1">
                                        <input
                                            type="text"
                                            value={data.logo_url}
                                            onChange={(e) => setData('logo_url', e.target.value)}
                                            placeholder="/images/zidev-logo.png"
                                            className="w-full px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-xs"
                                        />
                                        <div className="flex items-center gap-2">
                                            <label className="cursor-pointer inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold hover:bg-neutral-100 transition-colors">
                                                <Upload className="w-3 h-3" />
                                                <span>Upload Custom Logo</span>
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    className="hidden"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) {
                                                            setData('logo_file', file);
                                                            setData('logo_url', URL.createObjectURL(file));
                                                        }
                                                    }}
                                                />
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => setData('logo_url', '/images/zidev-logo.png')}
                                                className="text-xs text-neutral-500 hover:text-black dark:hover:text-white underline"
                                            >
                                                Reset to ZIDEV Logo
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Hero Tagline (English) *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={data.hero_tagline_en}
                                    onChange={(e) => setData('hero_tagline_en', e.target.value)}
                                    placeholder="Freelance Designer & Developer"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Hero Tagline (Bahasa Indonesia - Optional)
                                </label>
                                <input
                                    type="text"
                                    value={data.hero_tagline_id}
                                    onChange={(e) => setData('hero_tagline_id', e.target.value)}
                                    placeholder="Desainer & Pengembang Freelance"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>
                        </div>

                        {/* Portrait cutout image preview & upload */}
                        <div className="pt-4 border-t border-sidebar-border">
                            <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300 block mb-2">
                                Foreground Cutout Portrait Image
                            </label>
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                <div className="h-28 w-28 rounded-2xl bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 overflow-hidden flex items-center justify-center shrink-0">
                                    {data.avatar_url ? (
                                        <img
                                            src={data.avatar_url}
                                            alt="Avatar preview"
                                            className="h-full w-full object-contain"
                                        />
                                    ) : (
                                        <User className="w-10 h-10 text-neutral-400" />
                                    )}
                                </div>
                                <div className="space-y-2 flex-1 w-full">
                                    <input
                                        type="text"
                                        value={data.avatar_url}
                                        onChange={(e) => setData('avatar_url', e.target.value)}
                                        placeholder="URL path (e.g. /images/portrait-cutout.png)"
                                        className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-xs"
                                    />
                                    <div className="flex items-center gap-2">
                                        <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 text-xs font-semibold hover:bg-neutral-100 transition-colors">
                                            <Upload className="w-3.5 h-3.5" />
                                            <span>Upload Custom Cutout Image</span>
                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0];
                                                    if (file) {
                                                        setData('avatar_file', file);
                                                        setData('avatar_url', URL.createObjectURL(file));
                                                    }
                                                }}
                                            />
                                        </label>
                                        <button
                                            type="button"
                                            onClick={() => setData('avatar_url', '/images/hero-reference.png')}
                                            className="text-xs text-neutral-500 hover:text-black dark:hover:text-white underline underline-offset-2"
                                        >
                                            Use Original Reference Photo
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* About & Bio Configuration (Bilingual) */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-5">
                        <h2 className="font-bold text-base text-neutral-900 dark:text-white pb-3 border-b border-sidebar-border">
                            About Section & Multilingual Content
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    About Heading (English)
                                </label>
                                <input
                                    type="text"
                                    value={data.about_heading_en}
                                    onChange={(e) => setData('about_heading_en', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    About Heading (Bahasa Indonesia - Optional)
                                </label>
                                <input
                                    type="text"
                                    value={data.about_heading_id}
                                    onChange={(e) => setData('about_heading_id', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Bio Description (English)
                                </label>
                                <textarea
                                    rows={4}
                                    value={data.about_bio_en}
                                    onChange={(e) => setData('about_bio_en', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Bio Description (Bahasa Indonesia - Optional)
                                </label>
                                <textarea
                                    rows={4}
                                    value={data.about_bio_id}
                                    onChange={(e) => setData('about_bio_id', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Key Metrics & Achievement Counters */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-sidebar-border">
                            <div className="flex items-center gap-2">
                                <BarChart3 className="w-4 h-4 text-sky-500" />
                                <div>
                                    <h2 className="font-bold text-base text-neutral-900 dark:text-white">
                                        Key Metrics & Achievement Counters
                                    </h2>
                                    <p className="text-xs text-neutral-500">
                                        Statistik angka pencapaian (Years Experience, Completed Projects, dll) yang tampil di bagian About.
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleResetStats}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-semibold text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                                    title="Reset ke nilai default"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    <span>Reset Default</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={handleAddStat}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>Add Metric Card</span>
                                </button>
                            </div>
                        </div>

                        {/* Live Preview Box (Navy theme matching public portfolio) */}
                        <div className="rounded-2xl bg-[#060d21] border border-[#0d2258] p-5 space-y-3">
                            <div className="flex items-center justify-between text-xs">
                                <span className="font-bold text-sky-400 tracking-wider uppercase text-[10px]">
                                    Live Preview (Tampilan di Halaman Depan)
                                </span>
                                <span className="text-neutral-400 text-[11px]">
                                    {data.stats.length} metrics active
                                </span>
                            </div>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                                {data.stats.map((stat, idx) => (
                                    <div
                                        key={idx}
                                        className="rounded-2xl bg-[#091538] border border-white/15 p-4 text-center space-y-1 shadow-sm"
                                    >
                                        <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                                            {stat.value || '0'}
                                        </p>
                                        <p className="text-[10px] uppercase tracking-wider font-bold text-sky-200/80">
                                            {stat.label_en || 'Metric'}
                                        </p>
                                        {stat.label_id && (
                                            <p className="text-[9px] text-sky-400/60 italic font-medium">
                                                ID: {stat.label_id}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Stat Editors List */}
                        <div className="space-y-4">
                            {data.stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-800/40 space-y-3"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-black uppercase tracking-wider text-sky-600 dark:text-sky-400">
                                            Metric #{idx + 1}
                                        </span>
                                        {data.stats.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => handleRemoveStat(idx)}
                                                className="inline-flex items-center gap-1 text-xs text-red-500 hover:text-red-700 transition-colors p-1 cursor-pointer"
                                                title="Hapus metrik ini"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                                <span>Remove</span>
                                            </button>
                                        )}
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                                        {/* Value */}
                                        <div className="md:col-span-3 space-y-1">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                                Stat Value / Angka *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={stat.value}
                                                onChange={(e) => handleStatChange(idx, 'value', e.target.value)}
                                                placeholder="e.g. 6+, 48+, 99%, 5.0★"
                                                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm font-black text-neutral-900 dark:text-white"
                                            />
                                        </div>

                                        {/* Label EN */}
                                        <div className="md:col-span-5 space-y-1">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                                English Label *
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={stat.label_en}
                                                onChange={(e) => handleStatChange(idx, 'label_en', e.target.value)}
                                                placeholder="e.g. Years Experience, Completed Projects"
                                                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white"
                                            />
                                        </div>

                                        {/* Label ID */}
                                        <div className="md:col-span-4 space-y-1">
                                            <label className="text-[11px] font-bold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                                                Indonesian Label (Optional)
                                            </label>
                                            <input
                                                type="text"
                                                value={stat.label_id || ''}
                                                onChange={(e) => handleStatChange(idx, 'label_id', e.target.value)}
                                                placeholder="e.g. Tahun Pengalaman, Proyek Selesai"
                                                className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact & Social Links */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-5">
                        <h2 className="font-bold text-base text-neutral-900 dark:text-white pb-3 border-b border-sidebar-border">
                            Contact Info & Social Networks
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Email Address *
                                </label>
                                <input
                                    type="email"
                                    required
                                    value={data.email}
                                    onChange={(e) => setData('email', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Phone Number
                                </label>
                                <input
                                    type="text"
                                    value={data.phone}
                                    onChange={(e) => setData('phone', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Location
                                </label>
                                <input
                                    type="text"
                                    value={data.location}
                                    onChange={(e) => setData('location', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    GitHub URL
                                </label>
                                <input
                                    type="text"
                                    value={data.github_url}
                                    onChange={(e) => setData('github_url', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    LinkedIn URL
                                </label>
                                <input
                                    type="text"
                                    value={data.linkedin_url}
                                    onChange={(e) => setData('linkedin_url', e.target.value)}
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>

                            <div className="space-y-1.5">
                                <label className="text-xs font-bold uppercase tracking-wider text-neutral-700 dark:text-neutral-300">
                                    Resume / CV Download Link
                                </label>
                                <input
                                    type="text"
                                    value={data.resume_url}
                                    onChange={(e) => setData('resume_url', e.target.value)}
                                    placeholder="https://... or /resume.pdf"
                                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Submit Bar */}
                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity disabled:opacity-50 shadow-md"
                        >
                            <Save className="w-4 h-4" />
                            <span>{processing ? 'Saving...' : 'Save Profile & Hero'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}

ProfileEdit.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Profile & Hero Settings', href: '/admin/profile' },
    ],
};
