import { Head, router } from '@inertiajs/react';
import { Mail, Check, Trash2, Calendar, DollarSign, Briefcase } from 'lucide-react';
import type { Inquiry } from '@/types/portfolio';

interface InquiriesIndexProps {
    inquiries: Inquiry[];
}

export default function InquiriesIndex({ inquiries = [] }: InquiriesIndexProps) {
    const breadcrumbs = [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Client Inquiries', href: '/admin/inquiries' },
    ];

    const markAsRead = (id: number) => {
        router.post(`/admin/inquiries/${id}/read`, {}, { preserveScroll: true });
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this inquiry message?')) {
            router.delete(`/admin/inquiries/${id}`, { preserveScroll: true });
        }
    };

    return (
        <>
            <Head title="Client Inquiries" />

            <div className="flex h-full flex-1 flex-col gap-6 p-6 max-w-5xl">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-sidebar-border">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-white flex items-center gap-2">
                            <Mail className="w-5 h-5 text-rose-500" />
                            <span>Client Inquiries & Hire Requests</span>
                        </h1>
                        <p className="text-sm text-neutral-500">
                            Messages and project proposals submitted via the HIRE ME portfolio form.
                        </p>
                    </div>
                </div>

                {/* Inquiries List */}
                {inquiries.length === 0 ? (
                    <div className="text-center py-16 border-2 border-dashed border-sidebar-border rounded-2xl">
                        <Mail className="w-10 h-10 text-neutral-400 mx-auto mb-2" />
                        <p className="text-neutral-500 font-medium">No inquiries received yet.</p>
                        <p className="text-xs text-neutral-400 mt-1">
                            When potential clients submit the Contact form, their message will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {inquiries.map((inquiry) => (
                            <div
                                key={inquiry.id}
                                className={`rounded-2xl border p-6 transition-all space-y-4 shadow-xs ${
                                    inquiry.is_read
                                        ? 'border-sidebar-border/80 bg-white dark:bg-neutral-900 opacity-90'
                                        : 'border-rose-300 dark:border-rose-900/60 bg-rose-50/20 dark:bg-rose-950/10'
                                }`}
                            >
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-sidebar-border/60">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-bold text-base text-neutral-900 dark:text-white">
                                            {inquiry.name}
                                        </h3>
                                        {!inquiry.is_read && (
                                            <span className="px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider">
                                                New
                                            </span>
                                        )}
                                        <span className="text-xs text-neutral-500">•</span>
                                        <a
                                            href={`mailto:${inquiry.email}`}
                                            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline"
                                        >
                                            {inquiry.email}
                                        </a>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-neutral-400 font-mono">
                                            {new Date(inquiry.created_at).toLocaleString()}
                                        </span>
                                        {!inquiry.is_read && (
                                            <button
                                                type="button"
                                                onClick={() => markAsRead(inquiry.id)}
                                                className="p-1.5 rounded-lg hover:bg-emerald-50 text-emerald-600 transition-colors"
                                                title="Mark as Read"
                                            >
                                                <Check className="w-4 h-4" />
                                            </button>
                                        )}
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(inquiry.id)}
                                            className="p-1.5 rounded-lg hover:bg-rose-50 text-rose-500 transition-colors"
                                            title="Delete Message"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Tags row */}
                                <div className="flex flex-wrap items-center gap-2 text-xs">
                                    {inquiry.service && (
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-medium">
                                            <Briefcase className="w-3.5 h-3.5" />
                                            <span>{inquiry.service}</span>
                                        </span>
                                    )}
                                    {inquiry.budget && (
                                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-400 font-semibold border border-emerald-200 dark:border-emerald-800/40">
                                            <DollarSign className="w-3 h-3" />
                                            <span>Budget: {inquiry.budget}</span>
                                        </span>
                                    )}
                                </div>

                                {/* Message body */}
                                <p className="text-sm text-neutral-700 dark:text-neutral-300 font-light leading-relaxed whitespace-pre-line bg-neutral-50/70 dark:bg-neutral-800/40 p-4 rounded-xl border border-sidebar-border/40">
                                    {inquiry.message}
                                </p>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

InquiriesIndex.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: '/admin/dashboard' },
        { title: 'Client Inquiries', href: '/admin/inquiries' },
    ],
};
