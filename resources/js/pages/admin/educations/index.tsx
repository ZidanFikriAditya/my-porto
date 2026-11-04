import { useState } from 'react';
import { Head, useForm, router } from '@inertiajs/react';
import { GraduationCap, Plus, Pencil, Trash2, X, Save, Award } from 'lucide-react';
import type { Education } from '@/types/portfolio';

interface EducationsIndexProps {
    educations: Education[];
}

export default function EducationsIndex({ educations = [] }: EducationsIndexProps) {
    const breadcrumbs = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Education', href: '/admin/educations' },
    ];

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingEdu, setEditingEdu] = useState<Education | null>(null);

    const { data, setData, post, put, processing, reset } = useForm({
        institution: '',
        degree_en: '',
        degree_id: '',
        field_of_study_en: '',
        field_of_study_id: '',
        start_year: '2016',
        end_year: '2020',
        grade: '',
        description_en: '',
        description_id: '',
        order: 0,
    });

    const openCreateModal = () => {
        setEditingEdu(null);
        reset();
        setData({
            institution: '',
            degree_en: '',
            degree_id: '',
            field_of_study_en: '',
            field_of_study_id: '',
            start_year: '2018',
            end_year: '2022',
            grade: 'GPA 3.8 / Honors',
            description_en: '',
            description_id: '',
            order: educations.length + 1,
        });
        setIsModalOpen(true);
    };

    const openEditModal = (edu: Education) => {
        setEditingEdu(edu);
        setData({
            institution: edu.institution || '',
            degree_en: edu.degree_en || '',
            degree_id: edu.degree_id || '',
            field_of_study_en: edu.field_of_study_en || '',
            field_of_study_id: edu.field_of_study_id || '',
            start_year: edu.start_year || '',
            end_year: edu.end_year || '',
            grade: edu.grade || '',
            description_en: edu.description_en || '',
            description_id: edu.description_id || '',
            order: edu.order || 0,
        });
        setIsModalOpen(true);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (editingEdu) {
            router.put(`/admin/educations/${editingEdu.id}`, data, {
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        } else {
            router.post('/admin/educations', data, {
                preserveScroll: true,
                onSuccess: () => setIsModalOpen(false),
            });
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this education record?')) {
            router.delete(`/admin/educations/${id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Education & Honors" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-5xl">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-indigo-500" />
                            <span>Education & Degrees</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Academic history, degrees, certificates, and specialized training programs.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openCreateModal}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-950 text-white dark:bg-white dark:text-black font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-opacity shadow-sm self-start sm:self-auto"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Add Education</span>
                    </button>
                </div>

                {/* Education List */}
                <div className="space-y-4">
                    {educations.map((edu) => (
                        <div
                            key={edu.id}
                            className="rounded-2xl border border-sidebar-border/80 bg-white dark:bg-neutral-900 p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 shadow-xs"
                        >
                            <div className="space-y-2 flex-1">
                                <h3 className="font-bold text-lg text-neutral-900 dark:text-white">
                                    {edu.degree_en}
                                </h3>
                                <p className="text-sm font-semibold text-neutral-700 dark:text-neutral-300">
                                    {edu.field_of_study_en} • {edu.institution}
                                </p>
                                {edu.degree_id && (
                                    <p className="text-xs text-neutral-400 italic">
                                        ID Degree: {edu.degree_id}
                                    </p>
                                )}
                                {edu.description_en && (
                                    <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2">
                                        {edu.description_en}
                                    </p>
                                )}
                                {edu.grade && (
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
                                        <Award className="w-3.5 h-3.5 text-amber-600" />
                                        <span>{edu.grade}</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center gap-3 shrink-0 self-end sm:self-start">
                                <span className="text-xs text-neutral-400 font-mono">
                                    {edu.start_year} – {edu.end_year}
                                </span>
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => openEditModal(edu)}
                                        className="p-1.5 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800"
                                    >
                                        <Pencil className="w-4 h-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(edu.id)}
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
                                    {editingEdu ? 'Edit Education' : 'Add Education'}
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
                                        Institution / University *
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={data.institution}
                                        onChange={(e) => setData('institution', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Degree Title (English) *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.degree_en}
                                            onChange={(e) => setData('degree_en', e.target.value)}
                                            placeholder="Bachelor of Science"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Degree (Bahasa Indonesia - Optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.degree_id}
                                            onChange={(e) => setData('degree_id', e.target.value)}
                                            placeholder="Sarjana Komputer"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Major / Field of Study (English) *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.field_of_study_en}
                                            onChange={(e) => setData('field_of_study_en', e.target.value)}
                                            placeholder="Computer Science"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Field (Bahasa Indonesia - Optional)
                                        </label>
                                        <input
                                            type="text"
                                            value={data.field_of_study_id}
                                            onChange={(e) => setData('field_of_study_id', e.target.value)}
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Start Year *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.start_year}
                                            onChange={(e) => setData('start_year', e.target.value)}
                                            placeholder="2016"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold uppercase tracking-wider">
                                            Graduation Year *
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            value={data.end_year}
                                            onChange={(e) => setData('end_year', e.target.value)}
                                            placeholder="2020"
                                            className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Grade / Honors / Distinction
                                    </label>
                                    <input
                                        type="text"
                                        value={data.grade}
                                        onChange={(e) => setData('grade', e.target.value)}
                                        placeholder="GPA 3.89 / Cum Laude"
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm"
                                    />
                                </div>

                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase tracking-wider">
                                        Description (English)
                                    </label>
                                    <textarea
                                        rows={2}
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
                                        rows={2}
                                        value={data.description_id}
                                        onChange={(e) => setData('description_id', e.target.value)}
                                        className="w-full px-3 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-transparent text-sm resize-none"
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

EducationsIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Education', href: '/admin/educations' },
    ],
};
