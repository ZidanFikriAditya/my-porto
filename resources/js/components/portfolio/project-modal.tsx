import { useEffect } from 'react';
import { X, ExternalLink, Github, Calendar, UserCheck, Layers } from 'lucide-react';
import { translations, getLocalized } from '@/lib/i18n';
import type { Locale, Project } from '@/types/portfolio';

interface ProjectModalProps {
    project: Project | null;
    locale: Locale;
    onClose: () => void;
}

export function ProjectModal({ project, locale, onClose }: ProjectModalProps) {
    const t = translations[locale];

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (project) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [project, onClose]);

    if (!project) return null;

    const title = getLocalized(project, 'title', locale);
    const category = getLocalized(project, 'category', locale);
    const summary = getLocalized(project, 'summary', locale);
    const description = getLocalized(project, 'description', locale) || summary;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
            <div
                className="relative w-full max-w-3xl rounded-3xl bg-[#09153a] border border-white/20 shadow-2xl overflow-hidden my-8 text-white"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Image */}
                <div className="relative h-64 sm:h-80 w-full bg-[#040816] overflow-hidden">
                    <img
                        src={project.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#09153a] via-[#09153a]/40 to-transparent" />

                    {/* Close button */}
                    <button
                        type="button"
                        onClick={onClose}
                        className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 text-white hover:bg-black/90 transition-colors backdrop-blur-md border border-white/20"
                        aria-label="Close modal"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    {/* Header Overlay Badges */}
                    <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-3 text-white">
                        <div>
                            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/20 backdrop-blur-md border border-white/20 text-sky-200">
                                {category}
                            </span>
                            <h3 className="text-xl sm:text-3xl font-black tracking-tight mt-1 text-white">
                                {title}
                            </h3>
                        </div>
                    </div>
                </div>

                {/* Content Body */}
                <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
                    {/* Meta info row */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pb-4 border-b border-white/10 text-xs sm:text-sm">
                        {project.client && (
                            <div className="space-y-1">
                                <span className="text-sky-300/70 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                                    <UserCheck className="w-3.5 h-3.5" />
                                    {t.projects.client}
                                </span>
                                <p className="font-bold text-white">{project.client}</p>
                            </div>
                        )}
                        {project.year && (
                            <div className="space-y-1">
                                <span className="text-sky-300/70 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                                    <Calendar className="w-3.5 h-3.5" />
                                    {t.projects.year}
                                </span>
                                <p className="font-bold text-white font-mono">{project.year}</p>
                            </div>
                        )}
                        <div className="space-y-1">
                            <span className="text-sky-300/70 uppercase tracking-wider font-semibold flex items-center gap-1.5">
                                <Layers className="w-3.5 h-3.5" />
                                {t.projects.tag}
                            </span>
                            <p className="font-bold text-white">{category}</p>
                        </div>
                    </div>

                    {/* Description */}
                    <div className="space-y-3">
                        <h4 className="text-xs uppercase tracking-widest font-black text-white/90">
                            {t.projects.details}
                        </h4>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-light whitespace-pre-line">
                            {description}
                        </p>
                    </div>

                    {/* Tech Stack */}
                    {project.technologies && project.technologies.length > 0 && (
                        <div className="space-y-2 pt-2">
                            <h4 className="text-xs uppercase tracking-widest font-bold text-sky-300/80">
                                {t.projects.techStack}
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {project.technologies.map((tech) => (
                                    <span
                                        key={tech}
                                        className="px-3 py-1 rounded-full bg-white/10 text-sky-200 text-xs font-medium border border-white/15"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Action Links (Biru Dongker + Putih) */}
                    <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                        {project.live_url && (
                            <a
                                href={project.live_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#081333] font-black text-xs uppercase tracking-wider hover:bg-sky-100 transition-colors shadow-sm"
                            >
                                <span>{t.projects.viewLive}</span>
                                <ExternalLink className="w-4 h-4" />
                            </a>
                        )}
                        {project.github_url && (
                            <a
                                href={project.github_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/30 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/10 transition-colors"
                            >
                                <Github className="w-4 h-4" />
                                <span>{t.projects.viewCode}</span>
                            </a>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="ml-auto px-5 py-2.5 rounded-full text-xs font-semibold text-white/70 hover:text-white transition-colors cursor-pointer"
                        >
                            {t.projects.close}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
