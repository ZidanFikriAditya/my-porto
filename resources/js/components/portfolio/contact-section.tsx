import { useState, useEffect } from 'react';
import { useForm } from '@inertiajs/react';
import confetti from 'canvas-confetti';
import { Mail, Phone, MapPin, Send, CheckCircle2, Sparkles } from 'lucide-react';
import { translations } from '@/lib/i18n';
import type { Locale, ProfileSetting } from '@/types/portfolio';

interface ContactSectionProps {
    profile: ProfileSetting;
    locale: Locale;
}

export function ContactSection({ profile, locale }: ContactSectionProps) {
    const [submitted, setSubmitted] = useState(false);
    const t = translations[locale];

    const services = [
        t.contact.serviceLanding,
        t.contact.serviceFullStack,
        t.contact.serviceUIUX,
        t.contact.serviceGSAP,
        t.contact.serviceConsulting,
    ];

    const budgets = [
        t.contact.budgetTier1,
        t.contact.budgetTier2,
        t.contact.budgetTier3,
        t.contact.budgetTier4,
    ];

    const [selectedServiceIdx, setSelectedServiceIdx] = useState<number>(0);
    const [selectedBudgetIdx, setSelectedBudgetIdx] = useState<number>(0);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        service: services[0],
        budget: budgets[0],
        message: '',
    });

    // Synchronize localized service and budget when language switches
    useEffect(() => {
        setData((prev) => ({
            ...prev,
            service: services[selectedServiceIdx] || services[0],
            budget: budgets[selectedBudgetIdx] || budgets[0],
        }));
    }, [locale, selectedServiceIdx, selectedBudgetIdx]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post('/inquiries', {
            preserveScroll: true,
            onSuccess: () => {
                setSubmitted(true);
                reset();
                confetti({
                    particleCount: 120,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ['#ffffff', '#38bdf8', '#2563eb', '#10b981'],
                });
            },
        });
    };

    return (
        <section
            id="contact"
            className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#04091a] text-white overflow-hidden border-t border-white/10"
        >
            <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-[#0c235a]/30 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative max-w-6xl mx-auto space-y-16">
                {/* Header */}
                <div className="space-y-4 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest border border-white/15">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t.contact.tag}</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-tight">
                        {t.contact.title}
                    </h2>
                    <p className="text-base sm:text-lg text-sky-100/70 font-light leading-relaxed">
                        {t.contact.subtitle}
                    </p>
                </div>

                {/* Form & Info Grid (Biru Dongker + Putih) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left Info Panel */}
                    <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
                        <div className="space-y-6">
                            <h3 className="text-base font-bold uppercase tracking-wider text-sky-200">
                                Contact Information
                            </h3>

                            <div className="space-y-4">
                                <a
                                    href={`mailto:${profile.email}`}
                                    className="flex items-center gap-4 p-4 rounded-2xl bg-[#09153a] border border-white/15 hover:border-white/40 hover:bg-[#0c1c4a] transition-all group shadow-sm"
                                >
                                    <div className="h-10 w-10 rounded-xl bg-white text-[#04091a] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs uppercase tracking-wider font-semibold text-sky-200/70">
                                            Email
                                        </p>
                                        <p className="text-sm font-bold text-white mt-0.5">
                                            {profile.email}
                                        </p>
                                    </div>
                                </a>

                                {profile.phone && (
                                    <a
                                        href={`tel:${profile.phone}`}
                                        className="flex items-center gap-4 p-4 rounded-2xl bg-[#09153a] border border-white/15 hover:border-white/40 hover:bg-[#0c1c4a] transition-all group shadow-sm"
                                    >
                                        <div className="h-10 w-10 rounded-xl bg-white text-[#04091a] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-wider font-semibold text-sky-200/70">
                                                Phone
                                            </p>
                                            <p className="text-sm font-bold text-white mt-0.5">
                                                {profile.phone}
                                            </p>
                                        </div>
                                    </a>
                                )}

                                {profile.location && (
                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#09153a] border border-white/15">
                                        <div className="h-10 w-10 rounded-xl bg-white text-[#04091a] flex items-center justify-center font-bold">
                                            <MapPin className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs uppercase tracking-wider font-semibold text-sky-200/70">
                                                Location
                                            </p>
                                            <p className="text-sm font-bold text-white mt-0.5">
                                                {profile.location}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Availability card */}
                        <div className="p-6 rounded-3xl bg-[#09153a] border border-white/15 space-y-2">
                            <div className="flex items-center gap-2 text-cyan-300 text-xs font-bold uppercase tracking-wider">
                                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                                <span>Status</span>
                            </div>
                            <p className="text-sm font-medium text-slate-200">
                                Currently booking website design and full-stack development contracts worldwide.
                            </p>
                        </div>
                    </div>

                    {/* Right Interactive Form */}
                    <div className="lg:col-span-7">
                        <div className="rounded-3xl bg-[#081436] border border-white/20 p-6 sm:p-10 shadow-2xl backdrop-blur-md">
                            {submitted ? (
                                <div className="py-12 text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                                    <div className="mx-auto h-16 w-16 rounded-full bg-cyan-400/20 text-cyan-300 flex items-center justify-center border border-cyan-400/40">
                                        <CheckCircle2 className="w-8 h-8" />
                                    </div>
                                    <h4 className="text-2xl font-black text-white">
                                        {t.contact.successTitle}
                                    </h4>
                                    <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                                        {t.contact.successBody}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => setSubmitted(false)}
                                        className="mt-6 px-6 py-2.5 rounded-full bg-white text-[#04091a] text-xs font-black uppercase tracking-wider hover:bg-sky-100 transition-colors"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    {/* Name & Email inputs */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div className="space-y-1.5">
                                            <label className="text-xs uppercase tracking-wider font-bold text-sky-200">
                                                {t.contact.nameLabel} <span className="text-cyan-400">*</span>
                                            </label>
                                            <input
                                                type="text"
                                                required
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                placeholder={t.contact.namePlaceholder}
                                                className="w-full px-4 py-3 rounded-xl bg-[#0b1b46] border border-white/20 text-white placeholder-white/40 text-sm focus:outline-hidden focus:border-white focus:bg-[#0e235a] transition-all"
                                            />
                                            {errors.name && (
                                                <p className="text-xs text-red-400">{errors.name}</p>
                                            )}
                                        </div>

                                        <div className="space-y-1.5">
                                            <label className="text-xs uppercase tracking-wider font-bold text-sky-200">
                                                {t.contact.emailLabel} <span className="text-cyan-400">*</span>
                                            </label>
                                            <input
                                                type="email"
                                                required
                                                value={data.email}
                                                onChange={(e) => setData('email', e.target.value)}
                                                placeholder={t.contact.emailPlaceholder}
                                                className="w-full px-4 py-3 rounded-xl bg-[#0b1b46] border border-white/20 text-white placeholder-white/40 text-sm focus:outline-hidden focus:border-white focus:bg-[#0e235a] transition-all"
                                            />
                                            {errors.email && (
                                                <p className="text-xs text-red-400">{errors.email}</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Service Selector Pills */}
                                    <div className="space-y-2">
                                        <label className="text-xs uppercase tracking-wider font-bold text-sky-200">
                                            {t.contact.serviceLabel}
                                        </label>
                                        <div className="flex flex-wrap gap-2">
                                            {services.map((srv, idx) => (
                                                <button
                                                    key={srv}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedServiceIdx(idx);
                                                        setData('service', srv);
                                                    }}
                                                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                                                        selectedServiceIdx === idx
                                                            ? 'bg-white text-[#04091a] font-black shadow-md scale-102 ring-2 ring-sky-400/40'
                                                            : 'bg-[#0b1b46] text-white/80 border border-white/20 hover:border-white/50'
                                                    }`}
                                                >
                                                    {srv}
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Budget Selector Pills */}
                                    <div className="space-y-2.5">
                                        <div className="flex items-center justify-between">
                                            <label className="text-xs uppercase tracking-wider font-bold text-sky-200">
                                                {t.contact.budgetLabel}
                                            </label>
                                            <span className="text-[11px] font-semibold text-emerald-300 bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 rounded-full tracking-wide">
                                                {t.contact.budgetBadgeTier1}
                                            </span>
                                        </div>
                                        <div className="flex flex-wrap gap-2">
                                            {budgets.map((bdg, idx) => (
                                                <button
                                                    key={bdg}
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedBudgetIdx(idx);
                                                        setData('budget', bdg);
                                                    }}
                                                    className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-200 cursor-pointer ${
                                                        selectedBudgetIdx === idx
                                                            ? 'bg-white text-[#04091a] font-black shadow-md scale-102 ring-2 ring-sky-400/50'
                                                            : 'bg-[#0b1b46] text-white/85 border border-white/20 hover:border-white/50'
                                                    }`}
                                                >
                                                    <span>{bdg}</span>
                                                    {idx === 0 && (
                                                        <span
                                                            className={`text-[10px] px-1.5 py-0.5 rounded font-black tracking-normal uppercase ${
                                                                selectedBudgetIdx === 0
                                                                    ? 'bg-emerald-600 text-white'
                                                                    : 'bg-emerald-500/25 text-emerald-300'
                                                            }`}
                                                        >
                                                            {locale === 'id' ? 'Terjangkau' : 'Starter'}
                                                        </span>
                                                    )}
                                                </button>
                                            ))}
                                        </div>

                                        {/* Friendly reassurance note */}
                                        <div className="pt-1 flex items-start gap-2 text-xs text-sky-200/90 font-medium bg-[#0b1b46]/70 border border-emerald-500/30 rounded-xl px-3.5 py-2.5 backdrop-blur-xs">
                                            <span className="flex h-2 w-2 relative shrink-0 mt-1">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                            </span>
                                            <span className="leading-relaxed">{t.contact.budgetHint}</span>
                                        </div>
                                    </div>

                                    {/* Message Textarea */}
                                    <div className="space-y-1.5">
                                        <label className="text-xs uppercase tracking-wider font-bold text-sky-200">
                                            {t.contact.messageLabel} <span className="text-cyan-400">*</span>
                                        </label>
                                        <textarea
                                            required
                                            rows={4}
                                            value={data.message}
                                            onChange={(e) => setData('message', e.target.value)}
                                            placeholder={t.contact.messagePlaceholder}
                                            className="w-full px-4 py-3 rounded-xl bg-[#0b1b46] border border-white/20 text-white placeholder-white/40 text-sm focus:outline-hidden focus:border-white focus:bg-[#0e235a] transition-all resize-none"
                                        />
                                        {errors.message && (
                                            <p className="text-xs text-red-400">{errors.message}</p>
                                        )}
                                    </div>

                                    {/* Submit Button (Crisp White on Deep Navy) */}
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-xl bg-white text-[#04091a] font-black text-xs uppercase tracking-widest hover:bg-sky-100 hover:shadow-[0_0_25px_rgba(255,255,255,0.45)] active:scale-98 transition-all disabled:opacity-50 shadow-md cursor-pointer"
                                    >
                                        <Send className="w-4 h-4" />
                                        <span>
                                            {processing ? t.contact.sending : t.contact.submitBtn}
                                        </span>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
