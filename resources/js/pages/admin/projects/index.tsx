import { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import {
    FolderKanban,
    Plus,
    Pencil,
    Trash2,
    ExternalLink,
    X,
    Save,
    Image as ImageIcon,
    ReceiptText,
} from 'lucide-react';
import { Link } from '@inertiajs/react';
import type { Project } from '@/types/portfolio';

interface ProjectsIndexProps {
    projects: Project[];
}

export default function ProjectsIndex({ projects = [] }: ProjectsIndexProps) {
    const breadcrumbs = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Projects', href: '/admin/projects' },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);

    const { data, setData, post, processing, errors, reset } = useForm({
        title_en: '',
        title_id: '',
        category_en: 'Web Application',
        category_id: '',
        summary_en: '',
        summary_id: '',
        description_en: '',
        description_id: '',
        client: '',
        year: '2025',
        technologies_text: 'Laravel, React, Tailwind CSS, GSAP',
        image_url: '',
        image_file: null as File | null,
        live_url: '',
        github_url: '',
        featured: false,
        order: 0,
    });

    const openCreateModal = () => {
        setEditingProject(null);
        reset();
        setData({
            title_en: '',
            title_id: '',
            category_en: 'Web Application',
            category_id: '',
            summary_en: '',
            summary_id: '',
            description_en: '',
            description_id: '',
            client: '',
            year: '2025',
            technologies_text: 'Laravel, React, Tailwind CSS, GSAP',
            image_url: '',
            image_file: null,
            live_url: '',
            github_url: '',
            featured: false,
            order: projects.length + 1,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (proj: Project) => {
        setEditingProject(proj);
        setData({
            title_en: proj.title_en || '',
            title_id: proj.title_id || '',
            category_en: proj.category_en || 'Web Application',
            category_id: proj.category_id || '',
            summary_en: proj.summary_en || '',
            summary_id: proj.summary_id || '',
            description_en: proj.description_en || '',
            description_id: proj.description_id || '',
            client: proj.client || '',
            year: proj.year || '2025',
            technologies_text: proj.technologies ? proj.technologies.join(', ') : '',
            image_url: proj.image_url || '',
            image_file: null,
            live_url: proj.live_url || '',
            github_url: proj.github_url || '',
            featured: proj.featured || false,
            order: proj.order || 0,
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const techs = data.technologies_text
            .split(',')
            .map((t) => t.trim())
            .filter(Boolean);

        const payload = {
            ...data,
            technologies: techs,
        };

        if (editingProject) {
            router.post(`/admin/projects/${editingProject.id}`, payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/projects', payload, {
                forceFormData: true,
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this project?')) {
            router.delete(`/admin/projects/${id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Manage Projects" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-6xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <FolderKanban className="w-5 h-5 text-indigo-500" />
                            <span>Projects Management</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Add, edit, and organize portfolio projects. Supports optional Indonesian translations!
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm self-start sm:self-auto"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add New Project</span>
                    </button>
                </div>

                {/* Projects Grid / List */}
                {projects.length === 0 ? (
                    <div className="text-center py-16 border-2 border-dashed border-sidebar-border rounded-2xl">
                        <FolderKanban className="w-10 h-10 text-neutral-400 mx-auto mb-2" />
                        <p className="text-neutral-500 font-medium">No projects added yet.</p>
                        <button
                            type="button"
                            onClick={openCreateModal}
                            className="mt-4 px-4 py-2 rounded-xl bg-black text-white text-xs font-bold uppercase tracking-wider"
                        >
                            Create First Project
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {projects.map((proj) => (
                            <div
                                key={proj.id}
                                className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 overflow-hidden shadow-xs flex flex-col justify-between"
                            >
                                <div>
                                    <div className="relative aspect-16/9 bg-neutral-100 overflow-hidden">
                                        <img
                                            src={proj.image_url || 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'}
                                            alt={proj.title_en}
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute top-3 left-3">
                                            <span className="px-2.5 py-1 rounded-full bg-white/90 text-black text-[11px] font-bold uppercase tracking-wider shadow-xs">
                                                {proj.category_en}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-5 space-y-2">
                                        <h3 className="font-bold text-base text-neutral-900 dark:text-white line-clamp-1">
                                            {proj.title_en}
                                        </h3>
                                        {proj.title_id && (
                                            <p className="text-xs text-neutral-400 italic line-clamp-1">
                                                ID: {proj.title_id}
                                            </p>
                                        )}
                                        <p className="text-xs text-neutral-500 line-clamp-2">
                                            {proj.summary_en}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-5 pt-0 border-t border-sidebar-border/60 flex items-center justify-between text-xs font-medium">
                                    <span className="text-neutral-400">Order: #{proj.order}</span>
                                    <div className="flex items-center gap-2">
                                        <Link
                                            href={`/admin/projects/${proj.id}/billing`}
                                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 px-2.5 py-1.5 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300"
                                            title="Invoice & payment reminders"
                                        >
                                            <ReceiptText className="h-4 w-4" />
                                            <span>Billing</span>
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() => openEditModal(proj)}
                                            className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-700 dark:text-neutral-300"
                                            title="Edit Project"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(proj.id)}
                                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"
                                            title="Delete Project"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Modal Form */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
                        <div className="relative w-full max-w-2xl bg-white dark:bg-neutral-900 rounded-3xl border border-sidebar-border p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto shadow-2xl">
                            <div className="flex items-center justify-between pb-3 border-b border-sidebar-border">
                                <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                                    {editingProject ? 'Edit Project' : 'Create New Project'}
                                </h2>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="p-1.5 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Title (English) *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.title_en}
                                            onChange={(e) => setData('title_en', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Title (Bahasa Indonesia - Optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.title_id}
                                            onChange={(e) => setData('title_id', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Category (English) *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.category_en}
                                            onChange={(e) => setData('category_en', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Category (Bahasa Indonesia - Optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.category_id}
                                            onChange={(e) => setData('category_id', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Client Name
                                        </label>
                                        <input
                                            type="text"
                                            value={data.client}
                                            onChange={(e) => setData('client', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Year
                                        </label>
                                        <input
                                            type="text"
                                            value={data.year}
                                            onChange={(e) => setData('year', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Summary (English) *
                                    </label>
                                    <textarea
                                        rows={2}
                                        required
                                        value={data.summary_en}
                                        onChange={(e) => setData('summary_en', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Summary (Bahasa Indonesia - Optional)
                                    </label>
                                    <textarea
                                        rows={2}
                                        value={data.summary_id}
                                        onChange={(e) => setData('summary_id', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Full Details / Case Study (English)
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={data.description_en}
                                        onChange={(e) => setData('description_en', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Technologies (comma separated)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.technologies_text}
                                        onChange={(e) => setData('technologies_text', e.target.value)}
                                        placeholder="Laravel, React, GSAP, Tailwind CSS"
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Cover Image URL
                                        </label>
                                        <input
                                            type="text"
                                            value={data.image_url}
                                            onChange={(e) => setData('image_url', e.target.value)}
                                            placeholder="https://... or /images/..."
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Or Upload Image File
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setData('image_file', e.target.files?.[0] || null)}
                                            className="w-full text-xs text-neutral-500 file:mr-2 file:py-2 file:px-3 file:rounded-xl file:border file:border-neutral-300 file:text-xs"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Live Demo URL
                                        </label>
                                        <input
                                            type="text"
                                            value={data.live_url}
                                            onChange={(e) => setData('live_url', e.target.value)}
                                            placeholder="https://example.com"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            GitHub URL
                                        </label>
                                        <input
                                            type="text"
                                            value={data.github_url}
                                            onChange={(e) => setData('github_url', e.target.value)}
                                            placeholder="https://github.com/..."
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-sidebar-border">
                                    <div className="flex items-center gap-2">
                                        <label className="text-xs font-bold uppercase">Display Order:</label>
                                        <input
                                            type="number"
                                            value={data.order}
                                            onChange={(e) => setData('order', parseInt(e.target.value) || 0)}
                                            className="w-20 px-2 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-transparent text-xs text-center"
                                        />
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setIsModalOpen(false)}
                                            className="px-4 py-2 rounded-xl text-xs font-semibold text-neutral-500 hover:text-black dark:hover:text-white"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity"
                                        >
                                            <Save className="w-4 h-4" />
                                            <span>Save Project</span>
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

ProjectsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Projects', href: '/admin/projects' },
    ],
};
