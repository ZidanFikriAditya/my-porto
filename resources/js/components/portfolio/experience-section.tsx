import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, Experience } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
    experiences: Experience[];
    locale: Locale;
}

export function ExperienceSection({ experiences, locale }: ExperienceSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const lineRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<HTMLDivElement>(null);

    const t = translations[locale];

    useEffect(() => {
        const line = lineRef.current;
        const items = itemsRef.current;
        const section = sectionRef.current;

        if (!line || !items || !section) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                line,
                { scaleY: 0 },
                {
                    scaleY: 1,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: items,
                        start: 'top 80%',
                        end: 'bottom 80%',
                        scrub: 0.5,
                    },
                }
            );

            gsap.fromTo(
                items.children,
                { opacity: 0, x: -30 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: items,
                        start: 'top 85%',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [experiences]);

    return (
        <section
            id="experience"
            ref={sectionRef}
            className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#08122c] text-white overflow-hidden border-t border-white/10"
        >
            <div className="max-w-5xl mx-auto space-y-16">
                {/* Header */}
                <div className="space-y-4 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest border border-white/15">
                        <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t.experience.tag}</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        {t.experience.title}
                    </h2>
                    <p className="text-base sm:text-lg text-sky-100/70 font-light leading-relaxed">
                        {t.experience.subtitle}
                    </p>
                </div>

                {/* Timeline Container (Biru Dongker + Putih) */}
                <div className="relative pl-6 sm:pl-10">
                    {/* Background faint guide track */}
                    <div className="absolute left-2 sm:left-4 top-3 bottom-3 w-0.5 bg-white/15" />

                    {/* GSAP Animated Fill Line (Luminous White) */}
                    <div
                        ref={lineRef}
                        className="absolute left-2 sm:left-4 top-3 bottom-3 w-0.5 bg-white origin-top shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    />

                    {/* Timeline List */}
                    <div ref={itemsRef} className="space-y-10 sm:space-y-14">
                        {experiences.map((exp) => {
                            const role = getLocalized(exp, 'role', locale);
                            const description = getLocalized(exp, 'description', locale);
                            const employmentType = getLocalized(exp, 'employment_type', locale);

                            return (
                                <div key={exp.id} className="relative group">
                                    {/* Timeline Marker Dot */}
                                    <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 h-4 w-4 rounded-full border-2 border-white bg-[#08122c] shadow-[0_0_8px_rgba(255,255,255,0.7)] group-hover:scale-125 group-hover:bg-white transition-all" />

                                    {/* Experience Card */}
                                    <div className="rounded-3xl bg-[#0a1739]/90 border border-white/15 p-6 sm:p-8 hover:bg-[#0d1e4c] hover:border-white/40 hover:shadow-xl transition-all duration-300 backdrop-blur-md">
                                        {/* Card Top Row */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/10">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white">
                                                        {role}
                                                    </h3>
                                                    {exp.is_current && (
                                                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-400/20 text-cyan-300 text-[11px] font-bold uppercase tracking-wider border border-cyan-400/30">
                                                            {t.experience.present}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-base font-bold text-sky-300 mt-0.5">
                                                    {exp.company}
                                                </p>
                                            </div>

                                            {/* Meta pills */}
                                            <div className="flex flex-wrap items-center gap-3 text-xs text-sky-200/80 font-medium">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="w-3.5 h-3.5" />
                                                    <span>
                                                        {exp.start_date} – {exp.is_current ? t.experience.present : exp.end_date}
                                                    </span>
                                                </div>
                                                {exp.location && (
                                                    <div className="flex items-center gap-1">
                                                        <MapPin className="w-3.5 h-3.5" />
                                                        <span>{exp.location}</span>
                                                    </div>
                                                )}
                                                {employmentType && (
                                                    <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-white font-semibold">
                                                        {employmentType}
                                                    </span>
                                                )}
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-sm sm:text-base text-slate-200 font-light leading-relaxed pt-4 whitespace-pre-line">
                                            {description}
                                        </p>

                                        {/* Technologies Pills */}
                                        {exp.technologies && exp.technologies.length > 0 && (
                                            <div className="flex flex-wrap gap-2 pt-4">
                                                {exp.technologies.map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-medium border border-white/15"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
