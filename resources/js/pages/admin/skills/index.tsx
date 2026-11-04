import { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { Sparkles, Plus, Pencil, Trash2, X, Save } from 'lucide-react';
import type { Skill } from '@/types/portfolio';

interface SkillsIndexProps {
    skills: Skill[];
}

export default function SkillsIndex({ skills = [] }: SkillsIndexProps) {
    const breadcrumbs = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Skills', href: '/admin/skills' },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null);

    const { data, setData, post, put, processing, reset } = useForm({
        name: '',
        category_en: 'Frontend',
        category_id: '',
        proficiency: 90,
        featured: true,
        order: 0,
    });

    const openCreateModal = () => {
        setEditingSkill(null);
        reset();
        setData({
            name: '',
            category_en: 'Frontend',
            category_id: '',
            proficiency: 90,
            featured: true,
            order: skills.length + 1,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (skill: Skill) => {
        setEditingSkill(skill);
        setData({
            name: skill.name || '',
            category_en: skill.category_en || 'Frontend',
            category_id: skill.category_id || '',
            proficiency: skill.proficiency || 90,
            featured: skill.featured ?? true,
            order: skill.order || 0,
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingSkill) {
            router.put(`/admin/skills/${editingSkill.id}`, data, {
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/skills', data, {
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this skill?')) {
            router.delete(`/admin/skills/${id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Manage Skills" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-5xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Sparkles className="w-5 h-5 text-amber-500" />
                            <span>Skills & Tech Stack</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Add, order, and adjust proficiency percentages for your interactive skills bento grid.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm self-start sm:self-auto"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Skill</span>
                    </button>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {skills.map((skill) => (
                        <div
                            key={skill.id}
                            className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-5 flex items-center justify-between gap-4 shadow-xs"
                        >
                            <div className="space-y-1">
                                <h3 className="font-bold text-base text-neutral-900 dark:text-white">
                                    {skill.name}
                                </h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs text-neutral-400">
                                        {skill.category_en}
                                    </span>
                                    <span className="text-xs font-mono font-bold text-indigo-500">
                                        {skill.proficiency}%
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={() => openEditModal(skill)}
                                    className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                                >
                                    <Pencil className="w-4 h-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleDelete(skill.id)}
                                    className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Modal Form */}
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
                        <div className="relative w-full max-w-md bg-white dark:bg-neutral-900 rounded-3xl border border-sidebar-border p-6 sm:p-8 space-y-6 my-8 shadow-2xl">
                            <div className="flex items-center justify-between pb-3 border-b border-sidebar-border">
                                <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                                    {editingSkill ? 'Edit Skill' : 'Add New Skill'}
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
                                        Skill Name *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        placeholder="React, GSAP, Laravel, Figma..."
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Category (English) *
                                    </label>
                                    <select
                                        value={data.category_en}
                                        onChange={(e) => setData('category_en', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    >
                                        <option value="Frontend">Frontend</option>
                                        <option value="Backend">Backend</option>
                                        <option value="Design & Creative">Design & Creative</option>
                                        <option value="DevOps & Tools">DevOps & Tools</option>
                                    </select>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Category (Bahasa Indonesia - Optional)
                                    </label>
                                    <input
                                        type="text"
                                        value={data.category_id}
                                        onChange={(e) => setData('category_id', e.target.value)}
                                        placeholder="Frontend, Backend, Desain & Kreatif..."
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Proficiency Level
                                        </label>
                                        <span className="text-xs font-mono font-bold">{data.proficiency}%</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="1"
                                        max="100"
                                        value={data.proficiency}
                                        onChange={(e) => setData('proficiency', parseInt(e.target.value))}
                                        className="w-full accent-black dark:accent-white"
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
                                            <span>Save Skill</span>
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

SkillsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Skills', href: '/admin/skills' },
    ],
};
