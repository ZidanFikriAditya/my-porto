import { useState, useRef, useEffect, type MouseEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { ProjectModal } from './project-modal';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, Project } from '@/types/portfolio';

gsap.registerPlugin(ScrollTrigger);

interface ProjectsSectionProps {
    projects: Project[];
    locale: Locale;
}

export function ProjectsSection({ projects, locale }: ProjectsSectionProps) {
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [activeProject, setActiveProject] = useState<Project | null>(null);
    const sectionRef = useRef<HTMLElement>(null);
    const gridRef = useRef<HTMLDivElement>(null);

    const t = translations[locale];

    const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category_en)))];

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter((p) => p.category_en === selectedCategory);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const ctx = gsap.context(() => {
            gsap.fromTo(
                grid.children,
                { opacity: 0, y: 50, scale: 0.96 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    stagger: 0.12,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: grid,
                        start: 'top 85%',
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, [filteredProjects]);

    const handleCardMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        gsap.to(card, {
            rotateX,
            rotateY,
            transformPerspective: 1000,
            duration: 0.3,
            ease: 'power1.out',
        });
    };

    const handleCardMouseLeave = (e: MouseEvent<HTMLDivElement>) => {
        const card = e.currentTarget;
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: 'power2.out',
        });
    };

    return (
        <section
            id="projects"
            ref={sectionRef}
            className="relative py-24 sm:py-32 px-4 sm:px-8 bg-[#060e24] text-white overflow-hidden border-t border-white/10"
        >
            {/* Ambient deep navy glow */}
            <div className="absolute top-1/4 right-1/3 w-[500px] h-[500px] bg-[#142d6f]/25 rounded-full blur-[140px] pointer-events-none" />

            <div className="relative max-w-6xl mx-auto space-y-12">
                {/* Section Header */}
                <div className="space-y-4 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky-200 text-xs font-bold uppercase tracking-widest border border-white/15">
                        <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{t.projects.tag}</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
                        {t.projects.title}
                    </h2>
                    <p className="text-base sm:text-lg text-sky-100/70 font-light leading-relaxed">
                        {t.projects.subtitle}
                    </p>
                </div>

                {/* Filter Pill Tabs (Biru Dongker + Putih) */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                    {categories.map((cat) => {
                        const isSelected = selectedCategory === cat;
                        const label = cat === 'All' ? t.projects.all : cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                                    isSelected
                                        ? 'bg-white text-[#060e24] shadow-[0_0_20px_rgba(255,255,255,0.35)] scale-105 font-black'
                                        : 'bg-[#0d1e4c]/70 border border-white/15 text-white/70 hover:text-white hover:border-white/40'
                                }`}
                            >
                                {label}
                            </button>
                        );
                    })}
                </div>

                {/* Projects Grid */}
                <div
                    ref={gridRef}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                    {filteredProjects.map((project) => {
                        const title = getLocalized(project, 'title', locale);
                        const category = getLocalized(project, 'category', locale);
                        const summary = getLocalized(project, 'summary', locale);

                        return (
                            <div
                                key={project.id}
                                onMouseMove={handleCardMouseMove}
                                onMouseLeave={handleCardMouseLeave}
                                onClick={() => setActiveProject(project)}
                                className="group relative rounded-3xl bg-[#0a163a]/90 border border-white/15 hover:border-white/50 shadow-xl hover:shadow-[0_15px_40px_rgba(0,0,0,0.6)] transition-all duration-300 flex flex-col overflow-hidden cursor-pointer will-change-transform backdrop-blur-md"
                                style={{ transformStyle: 'preserve-3d' }}
                            >
                                {/* Project Thumbnail */}
                                <div className="relative aspect-16/10 w-full overflow-hidden bg-[#040816]">
                                    <img
                                        src={project.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'}
                                        alt={title}
                                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 opacity-90 group-hover:opacity-100"
                                        loading="lazy"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a163a] via-transparent to-transparent opacity-80" />

                                    {/* Top badges */}
                                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-xs font-bold">
                                        <span className="px-3 py-1 rounded-full bg-[#060e24]/90 backdrop-blur-md text-white border border-white/20 uppercase tracking-wider text-[11px]">
                                            {category}
                                        </span>
                                        {project.year && (
                                            <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[11px] font-mono">
                                                {project.year}
                                            </span>
                                        )}
                                    </div>

                                    {/* Floating Hover Arrow Action */}
                                    <div className="absolute bottom-4 right-4 h-10 w-10 rounded-full bg-white text-[#060e24] flex items-center justify-center opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-md">
                                        <ArrowUpRight className="w-5 h-5 stroke-[2.4]" />
                                    </div>
                                </div>

                                {/* Content Details */}
                                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                                    <div className="space-y-2">
                                        <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                                            {title}
                                        </h3>
                                        <p className="text-sm text-slate-300 font-light line-clamp-2 leading-relaxed">
                                            {summary}
                                        </p>
                                    </div>

                                    {/* Tech badges */}
                                    {project.technologies && project.technologies.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                                            {project.technologies.slice(0, 3).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="px-2.5 py-0.5 rounded-full bg-white/10 text-sky-200 text-[11px] font-medium border border-white/10"
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                            {project.technologies.length > 3 && (
                                                <span className="px-2 py-0.5 rounded-full bg-white/10 text-white/60 text-[11px] font-medium">
                                                    +{project.technologies.length - 3}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Project Details Modal */}
            <ProjectModal
                project={activeProject}
                locale={locale}
                onClose={() => setActiveProject(null)}
            />
        </section>
    );
}
