import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, Education } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface EducationSectionProps {
    educations: Education[];
    locale: Locale;
}

export function EducationSection({ educations, locale }: EducationSectionProps) {
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const t = translations[locale];

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                grid.children,
                { opacity: 0, y: 40 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    stagger: 0.15,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: grid,
                        start: 'top 85%',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [educations]);

    return (
        <section
            id="education"
            ref={sectionRef}
            className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#081330] text-white overflow-hidden border-t border-white/10"
        >
            <div className="max-w-5xl mx-auto space-y-14">
                {/* Header */}
                <div className="space-y-4 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest border border-white/15">
                        <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t.education.tag}</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        {t.education.title}
                    </h2>
                    <p className="text-base sm:text-lg text-sky-100/70 font-light leading-relaxed">
                        {t.education.subtitle}
                    </p>
                </div>

                {/* Cards Grid */}
                <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                    {educations.map((edu) => {
                        const degree = getLocalized(edu, 'degree', locale);
                        const fieldOfStudy = getLocalized(edu, 'field_of_study', locale);
                        const description = getLocalized(edu, 'description', locale);

                        return (
                            <div
                                key={edu.id}
                                className="group rounded-3xl bg-[#0a173d]/90 border border-white/15 p-7 sm:p-9 shadow-xl hover:bg-[#0d1e4e] hover:border-white/40 transition-all duration-300 flex flex-col justify-between backdrop-blur-md"
                            >
                                <div className="space-y-4">
                                    {/* Top Row */}
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="h-11 w-11 rounded-2xl bg-white text-[#081330] flex items-center justify-center font-bold shadow-xs">
                                            <BookOpen className="w-5 h-5" />
                                        </div>
                                        <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-bold font-mono border border-white/15">
                                            {edu.start_year} – {edu.end_year}
                                        </span>
                                    </div>

                                    {/* Degree & Field */}
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight text-white">
                                            {degree}
                                        </h3>
                                        <p className="text-sm font-bold text-sky-300 mt-1">
                                            {fieldOfStudy}
                                        </p>
                                        <p className="text-xs uppercase tracking-wider font-extrabold text-white/60 mt-1">
                                            {edu.institution}
                                        </p>
                                    </div>

                                    {/* Description */}
                                    {description && (
                                        <p className="text-sm text-slate-200 font-light leading-relaxed pt-2">
                                            {description}
                                        </p>
                                    )}
                                </div>

                                {/* Grade / Distinction Badge */}
                                {edu.grade && (
                                    <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-bold text-cyan-300">
                                        <Award className="w-4 h-4 text-cyan-400" />
                                        <span>{edu.grade}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
