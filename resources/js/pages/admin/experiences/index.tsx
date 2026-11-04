import { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { Briefcase, Plus, Pencil, Trash2, X, Save, Calendar } from 'lucide-react';
import type { Experience } from '@/types/portfolio';

interface ExperiencesIndexProps {
    experiences: Experience[];
}

export default function ExperiencesIndex({ experiences = [] }: ExperiencesIndexProps) {
    const breadcrumbs = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Work Experience', href: '/admin/experiences' },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExp, setEditingExp] = useState<Experience | null>(null);

    const { data, setData, post, put, processing, reset } = useForm({
        company: '',
        role_en: '',
        role_id: '',
        employment_type_en: 'Full-time',
        employment_type_id: '',
        location: '',
        start_date: '2023',
        end_date: 'Present',
        is_current: false,
        description_en: '',
        description_id: '',
        technologies_text: '',
        order: 0,
    });

    const openCreateModal = () => {
        setEditingExp(null);
        reset();
        setData({
            company: '',
            role_en: '',
            role_id: '',
            employment_type_en: 'Full-time',
            employment_type_id: '',
            location: '',
            start_date: '2023',
            end_date: 'Present',
            is_current: false,
            description_en: '',
            description_id: '',
            technologies_text: 'React, Laravel, TypeScript',
            order: experiences.length + 1,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (exp: Experience) => {
        setEditingExp(exp);
        setData({
            company: exp.company || '',
            role_en: exp.role_en || '',
            role_id: exp.role_id || '',
            employment_type_en: exp.employment_type_en || 'Full-time',
            employment_type_id: exp.employment_type_id || '',
            location: exp.location || '',
            start_date: exp.start_date || '',
            end_date: exp.end_date || '',
            is_current: exp.is_current || false,
            description_en: exp.description_en || '',
            description_id: exp.description_id || '',
            technologies_text: exp.technologies ? exp.technologies.join(', ') : '',
            order: exp.order || 0,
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

        if (editingExp) {
            router.put(`/admin/experiences/${editingExp.id}`, payload, {
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/experiences', payload, {
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this experience record?')) {
            router.delete(`/admin/experiences/${id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Work Experience" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-5xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Briefcase className="w-5 h-5 text-emerald-500" />
                            <span>Work Experience Management</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Manage your career trajectory, company milestones, and accomplishments.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm self-start sm:self-auto"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Experience</span>
                    </button>
                </div>

                {/* Experience List */}
                <div className="space-y-4">
                    {experiences.map((exp) => (
                        <div
                            key={exp.id}
                            className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 shadow-xs"
                        >
                            <div className="space-y-2 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="font-bold text-lg text-neutral-900 dark:text-white">
                                        {exp.role_en}
                                    </h3>
                                    {exp.is_current && (
                                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold uppercase tracking-wider">
                                            Current
                                        </span>
                                    )}
                                </div>
                                <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    {exp.company} • {exp.location || 'Remote'}
                                </p>
                                {exp.role_id && (
                                    <p className="text-xs text-neutral-400 italic">
                                        ID Role: {exp.role_id}
                                    </p>
                                )}
                                <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                                    {exp.description_en}
                                </p>
                                {exp.technologies && (
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {exp.technologies.map((t) => (
                                            <span
                                                key={t}
                                                className="px-2 py-0.5 rounded-md bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 text-[10px] font-medium"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-3 shrink-0 self-end sm:self-start">
                                <span className="text-xs text-neutral-400 font-mono">
                                    {exp.start_date} – {exp.is_current ? 'Present' : exp.end_date}
                                </span>
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => openEditModal(exp)}
                                        className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                    >
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(exp.id)}
                                        className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal Form */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
                        <div className="relative w-full max-w-xl bg-white dark:bg-neutral-900 rounded-3xl border border-sidebar-border p-6 sm:p-8 space-y-6 my-8 max-h-[90vh] overflow-y-auto shadow-2xl">
                            <div className="flex items-center justify-between pb-3 border-b border-sidebar-border">
                                <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                                    {editingExp ? 'Edit Experience' : 'Add Experience'}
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
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Company Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={data.company}
                                        onChange={(e) => setData('company', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Job Title / Role (English) *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.role_en}
                                            onChange={(e) => setData('role_en', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Role (Bahasa Indonesia - Optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.role_id}
                                            onChange={(e) => setData('role_id', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Location (City, Country)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.location}
                                            onChange={(e) => setData('location', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Employment Type
                                        </label>
                                        <input
                                            type="text"
                                            value={data.employment_type_en}
                                            onChange={(e) => setData('employment_type_en', e.target.value)}
                                            placeholder="Full-time, Contract, Freelance"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Start Date / Year *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                            placeholder="2022"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            End Date / Year *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            disabled={data.is_current}
                                            value={data.is_current ? 'Present' : data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm disabled:opacity-50"
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 pt-1">
                                    <input
                                        type="checkbox"
                                        id="is_current"
                                        checked={data.is_current}
                                        onChange={(e) => {
                                            setData('is_current', e.target.checked);
                                            if (e.target.checked) setData('end_date', 'Present');
                                        }}
                                        className="h-4 w-4 rounded-md border-neutral-300"
                                    />
                                    <label htmlFor="is_current" className="text-xs font-bold uppercase">
                                        Currently working here
                                    </label>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Description (English) *
                                    </label>
                                    <textarea
                                        rows={3}
                                        required
                                        value={data.description_en}
                                        onChange={(e) => setData('description_en', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Description (Bahasa Indonesia - Optional)
                                    </label>
                                    <textarea
                                        rows={3}
                                        value={data.description_id}
                                        onChange={(e) => setData('description_id', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Key Technologies (comma separated)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.technologies_text}
                                        onChange={(e) => setData('technologies_text', e.target.value)}
                                        placeholder="Laravel, React, GSAP, Tailwind CSS"
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-sidebar-border">
                                    <div className="flex items-center gap-2">
                                        <label className="text-xs font-bold uppercase">Order:</label>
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
                                            <span>Save Record</span>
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

ExperiencesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Work Experience', href: '/admin/experiences' },
    ],
};
