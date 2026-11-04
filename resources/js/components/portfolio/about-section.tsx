import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Download, Github, Linkedin, Dribbble, Twitter } from 'lucide-react';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, ProfileSetting } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
    profile: ProfileSetting;
    locale: Locale;
}

export function AboutSection({ profile, locale }: AboutSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const statsRef = useRef<HTMLDivElement>(null);

    const t = translations[locale];

    const heading = getLocalized(profile, 'about_heading', locale) || t.about.title;
    const bio = getLocalized(profile, 'about_bio', locale) || (
        locale === 'id'
            ? 'Pendiri ZIDEV Website Development. Berspesialisasi dalam rekayasa web modern full-stack dengan Laravel, React, dan animasi GSAP interaktif.'
            : 'Founder of ZIDEV Website Development. Specialized in modern full-stack engineering with Laravel, React, and interactive GSAP animations.'
    );

    const stats = profile.stats || [
        { label_en: 'Years Experience', label_id: 'Tahun Pengalaman', value: '6+' },
        { label_en: 'Completed Projects', label_id: 'Proyek Selesai', value: '48+' },
        { label_en: 'Happy Clients', label_id: 'Klien Puas', value: '35+' },
        { label_en: 'Client Satisfaction', label_id: 'Kepuasan Klien', value: '99%' },
    ];

    useEffect(() => {
        const statsEl = statsRef.current;
        if (!statsEl) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                statsEl.children,
                { opacity: 0, y: 30, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: statsEl,
                        start: 'top 85%',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [stats]);

    return (
        <section
            id="about"
            ref={sectionRef}
            className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#060d21] text-white overflow-hidden border-t border-white/10"
        >
            <div className="max-w-6xl mx-auto space-y-16">
                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left Editorial Profile Card */}
                    <div className="lg:col-span-5 flex justify-center">
                        <div className="relative w-full max-w-sm rounded-3xl bg-[#091538] p-3 sm:p-4 border border-white/20 shadow-2xl">
                            <div className="relative aspect-4/5 w-full rounded-2xl overflow-hidden bg-[#040816]">
                                <img
                                    src="/images/user-portrait-original.jpg"
                                    alt={profile.name}
                                    className="w-full h-full object-cover object-top"
                                    onError={(e) => {
                                        const target = e.currentTarget;
                                        target.src = profile.avatar_url || '/images/user-portrait-cutout.png';
                                    }}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#060d21] via-transparent to-transparent opacity-90" />
                                <div className="absolute bottom-4 left-4 right-4 text-white">
                                    <p className="text-xl font-black tracking-tight">{profile.name}</p>
                                    <p className="text-xs uppercase tracking-widest text-sky-300 font-bold">
                                        {profile.location || 'Indonesia & Worldwide'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Biography & Info */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest border border-white/15">
                            <span>{t.about.tag}</span>
                        </div>

                        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white leading-tight">
                            {heading}
                        </h2>

                        <p className="text-base sm:text-lg text-slate-200 font-light leading-relaxed whitespace-pre-line">
                            {bio}
                        </p>

                        {/* Social Links */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                            {profile.github_url && (
                                <a
                                    href={profile.github_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="h-10 w-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#060d21] transition-colors"
                                    aria-label="GitHub"
                                >
                                    <Github className="w-4 h-4" />
                                </a>
                            )}
                            {profile.linkedin_url && (
                                <a
                                    href={profile.linkedin_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="h-10 w-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#060d21] transition-colors"
                                    aria-label="LinkedIn"
                                >
                                    <Linkedin className="w-4 h-4" />
                                </a>
                            )}
                            {profile.dribbble_url && (
                                <a
                                    href={profile.dribbble_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="h-10 w-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#060d21] transition-colors"
                                    aria-label="Dribbble"
                                >
                                    <Dribbble className="w-4 h-4" />
                                </a>
                            )}
                            {profile.twitter_url && (
                                <a
                                    href={profile.twitter_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="h-10 w-10 rounded-full border border-white/25 flex items-center justify-center text-white hover:bg-white hover:text-[#060d21] transition-colors"
                                    aria-label="Twitter / X"
                                >
                                    <Twitter className="w-4 h-4" />
                                </a>
                            )}
                        </div>

                        {/* Action CTA buttons (Biru Dongker + Putih) */}
                        <div className="flex flex-wrap items-center gap-3 pt-4">
                            <a
                                href="#contact"
                                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-[#060d21] font-black text-xs uppercase tracking-wider hover:bg-sky-100 hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all cursor-pointer"
                            >
                                <span>{t.about.startProject}</span>
                                <ArrowUpRight className="w-4 h-4 stroke-[2.4]" />
                            </a>
                            {profile.resume_url && (
                                <a
                                    href={profile.resume_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                                >
                                    <Download className="w-4 h-4" />
                                    <span>{t.about.downloadResume}</span>
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                {/* Animated Stats Bar */}
                <div
                    ref={statsRef}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-white/15"
                >
                    {stats.map((stat, idx) => {
                        const label = locale === 'id' && stat.label_id ? stat.label_id : stat.label_en;

                        return (
                            <div
                                key={idx}
                                className="rounded-3xl bg-[#091538] border border-white/15 p-6 text-center space-y-1 hover:border-white/40 transition-colors"
                            >
                                <p className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                                    {stat.value}
                                </p>
                                <p className="text-xs uppercase tracking-wider font-bold text-sky-200/70">
                                    {label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
