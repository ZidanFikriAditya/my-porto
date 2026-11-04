import { Head, Link } from '@inertiajs/react';
import {
    FolderKanban,
    Briefcase,
    GraduationCap,
    Sparkles,
    Mail,
    ArrowUpRight,
    Globe,
    CheckCircle,
} from 'lucide-react';
import type { Project, Inquiry } from '@/types/portfolio';

interface DashboardProps {
    stats: {
        projects_count: number;
        experiences_count: number;
        educations_count: number;
        skills_count: number;
        unread_inquiries: number;
        total_inquiries: number;
    };
    recentInquiries: Inquiry[];
    recentProjects: Project[];
}

export default function Dashboard({
    stats,
    recentInquiries = [],
    recentProjects = [],
}: DashboardProps) {
    return (
        <>
            <Head title="Admin Dashboard" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6">
                {/* Header Welcome Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white">
                            Portfolio CMS & Overview
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Manage your projects, career history, skills, hero showcase, and client inquiries.
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <a
                            href="/"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-semibold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                        >
                            <Globe className="w-4 h-4" />
                            <span>Preview Live Site</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                    </div>
                </div>

                {/* Metrics Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Link
                        href="/admin/projects"
                        className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 space-y-2 hover:border-neutral-400 transition-colors shadow-xs"
                    >
                        <div className="flex items-center justify-between text-neutral-500">
                            <span className="text-xs uppercase tracking-wider font-semibold">Projects</span>
                            <FolderKanban className="w-4 h-4 text-indigo-500" />
                        </div>
                        <p className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                            {stats?.projects_count ?? 0}
                        </p>
                    </Link>

                    <Link
                        href="/admin/experiences"
                        className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 space-y-2 hover:border-neutral-400 transition-colors shadow-xs"
                    >
                        <div className="flex items-center justify-between text-neutral-500">
                            <span className="text-xs uppercase tracking-wider font-semibold">Experience</span>
                            <Briefcase className="w-4 h-4 text-emerald-500" />
                        </div>
                        <p className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                            {stats?.experiences_count ?? 0}
                        </p>
                    </Link>

                    <Link
                        href="/admin/skills"
                        className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 space-y-2 hover:border-neutral-400 transition-colors shadow-xs"
                    >
                        <div className="flex items-center justify-between text-neutral-500">
                            <span className="text-xs uppercase tracking-wider font-semibold">Skills</span>
                            <Sparkles className="w-4 h-4 text-amber-500" />
                        </div>
                        <p className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                            {stats?.skills_count ?? 0}
                        </p>
                    </Link>

                    <Link
                        href="/admin/inquiries"
                        className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 space-y-2 hover:border-neutral-400 transition-colors shadow-xs"
                    >
                        <div className="flex items-center justify-between text-neutral-500">
                            <span className="text-xs uppercase tracking-wider font-semibold">Inquiries</span>
                            <Mail className="w-4 h-4 text-rose-500" />
                        </div>
                        <div className="flex items-baseline gap-2">
                            <span className="text-3xl font-extrabold text-neutral-900 dark:text-white">
                                {stats?.total_inquiries ?? 0}
                            </span>
                            {stats?.unread_inquiries > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-500 text-xs font-bold">
                                    {stats.unread_inquiries} unread
                                </span>
                            )}
                        </div>
                    </Link>
                </div>

                {/* 2-Column Content: Recent Inquiries & Quick Projects */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Recent Inquiries */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                                <Mail className="w-4 h-4 text-rose-500" />
                                <span>Recent Client Inquiries</span>
                            </h2>
                            <Link
                                href="/admin/inquiries"
                                className="text-xs font-semibold text-neutral-500 hover:text-black dark:hover:text-white"
                            >
                                View all →
                            </Link>
                        </div>

                        {recentInquiries.length === 0 ? (
                            <p className="text-sm text-neutral-400 py-6 text-center">
                                No inquiries received yet. They will appear here once visitors submit the Hire Me form!
                            </p>
                        ) : (
                            <div className="divide-y divide-sidebar-border/60">
                                {recentInquiries.map((inquiry) => (
                                    <div key={inquiry.id} className="py-3 flex items-start justify-between gap-3">
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <p className="text-sm font-bold text-neutral-900 dark:text-white">
                                                    {inquiry.name}
                                                </p>
                                                {!inquiry.is_read && (
                                                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                                                )}
                                            </div>
                                            <p className="text-xs text-neutral-500">{inquiry.email}</p>
                                            <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-1">
                                                {inquiry.message}
                                            </p>
                                        </div>
                                        <span className="text-[11px] text-neutral-400 shrink-0">
                                            {inquiry.budget || 'Inquiry'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Quick Projects */}
                    <div className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-base font-bold text-neutral-900 dark:text-white flex items-center gap-2">
                                <FolderKanban className="w-4 h-4 text-indigo-500" />
                                <span>Recent Portfolio Projects</span>
                            </h2>
                            <Link
                                href="/admin/projects"
                                className="text-xs font-semibold text-neutral-500 hover:text-black dark:hover:text-white"
                            >
                                Manage all →
                            </Link>
                        </div>

                        {recentProjects.length === 0 ? (
                            <p className="text-sm text-neutral-400 py-6 text-center">
                                No projects added yet.
                            </p>
                        ) : (
                            <div className="divide-y divide-sidebar-border/60">
                                {recentProjects.map((proj) => (
                                    <div key={proj.id} className="py-3 flex items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={proj.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'}
                                                alt={proj.title_en}
                                                className="h-10 w-14 rounded-lg object-cover bg-neutral-200"
                                            />
                                            <div>
                                                <p className="text-sm font-bold text-neutral-900 dark:text-white line-clamp-1">
                                                    {proj.title_en}
                                                </p>
                                                <p className="text-xs text-neutral-500">{proj.category_en}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-bold font-mono text-neutral-400">
                                            {proj.year || '2025'}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [{ title: 'Dashboard', href: '/admin/dashboard' }],
};
