import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles, Code2, Server, Palette, Boxes } from 'lucide-react';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, Skill } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface SkillsSectionProps {
    skills: Skill[];
    locale: Locale;
}

export function SkillsSection({ skills, locale }: SkillsSectionProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const t = translations[locale];

    const categories = ['All', ...Array.from(new Set(skills.map((s) => s.category_en)))];

    const filteredSkills = selectedCategory === 'All'
        ? skills
        : skills.filter((s) => s.category_en === selectedCategory);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                grid.children,
                { opacity: 0, y: 30, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.5,
                    stagger: 0.05,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: grid,
                        start: 'top 85%',
                    },
                }
            );

            const progressBars = grid.querySelectorAll('.proficiency-bar');
            progressBars.forEach((bar) => {
                const targetWidth = bar.getAttribute('data-target-width') || '0%';
                gsap.fromTo(
                    bar,
                    { width: '0%' },
                    {
                        width: targetWidth,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: bar,
                            start: 'top 90%',
                        },
                    }
                );
            });
        }, sectionRef);

        return () => ctx.revert();
    }, [filteredSkills]);

    const getCategoryIcon = (category: string) => {
        switch (category.toLowerCase()) {
            case 'frontend':
                return <Code2 className="w-4 h-4" />;
            case 'backend':
                return <Server className="w-4 h-4" />;
            case 'design & creative':
                return <Palette className="w-4 h-4" />;
            default:
                return <Boxes className="w-4 h-4" />;
        }
    };

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#050c1e] text-white overflow-hidden border-t border-white/10"
        >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] bg-[#0f2868]/20 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative max-w-6xl mx-auto space-y-12">
                {/* Header */}
                <div className="space-y-4 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest border border-white/15">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t.skills.tag}</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        {t.skills.title}
                    </h2>
                    <p className="text-base sm:text-lg text-sky-100/70 font-light leading-relaxed">
                        {t.skills.subtitle}
                    </p>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap items-center gap-2">
                    {categories.map((cat) => {
                        const isSelected = selectedCategory === cat;
                        const label = cat === 'All' ? t.skills.all : cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                                    isSelected
                                        ? 'bg-white text-[#050c1e] shadow-[0_0_20px_rgba(255,255,255,0.35)] scale-105 font-black'
                                        : 'bg-[#0d1e4c]/70 border border-white/15 text-white/70 hover:text-white hover:border-white/40'
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>

                {/* Skills Grid */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
                >
                    {filteredSkills.map((skill) => {
                        const category = getLocalized(skill, 'category', locale);

                        return (
                            <div
                                key={skill.id}
                                className="group relative rounded-2xl bg-[#091538]/90 border border-white/15 p-5 sm:p-6 hover:bg-[#0c1c48] hover:border-white/45 transition-all duration-300 shadow-xl backdrop-blur-md"
                            >
                                <div className="flex items-center justify-between gap-3 mb-3">
                                    <div className="flex items-center gap-3">
                                        <div className="h-9 w-9 rounded-xl bg-white text-[#050c1e] flex items-center justify-center font-bold group-hover:scale-105 transition-transform shadow-xs">
                                            {getCategoryIcon(skill.category_en)}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-base text-white tracking-tight">
                                                {skill.name}
                                            </h3>
                                            <span className="text-xs text-sky-200/70 font-medium">
                                                {category}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Percentage */}
                                    <span className="text-sm font-black text-white font-mono">
                                        {skill.proficiency}%
                                    </span>
                                </div>

                                {/* Progress Track (Cyan to Pure White Glow) */}
                                <div className="w-full h-1.5 rounded-full bg-white/15 overflow-hidden mt-3">
                                    <div
                                        className="proficiency-bar h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-white shadow-[0_0_8px_rgba(255,255,255,0.7)] transition-all duration-300"
                                        data-target-width={`${skill.proficiency}%`}
                                        style={{ width: '0%' }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
