import { Head, router, useForm } from '@inertiajs/react';
import { ArrowLeft, CheckCircle2, Download, Mail, ReceiptText, Save } from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import type { Project } from '@/types/portfolio';

interface ReminderLog {
    id: number;
    reminder_key: string;
    sent_at: string;
}

interface HistoryRecord {
    id: number;
    action: string;
    invoice_number: string | null;
    amount: string | number | null;
    project_id: number;
    snapshot: {
        client_name?: string;
        currency?: string;
        items?: Array<{ description: string; quantity: number; unit_price: number }>;
        payment_methods?: PaymentMethod[];
        status?: string;
        emails?: string[];
    };
    created_at: string;
}

interface PaymentMethod {
    id: number;
    label: string | null;
    bank_name: string;
    account_number: string;
    account_name: string;
}

interface BillingProps {
    project: Project;
    reminderLogs: ReminderLog[] | unknown;
    invoiceHistory: HistoryRecord[] | unknown;
    paymentMethods: PaymentMethod[] | unknown;
    timezone: string;
}

const fieldClass = 'mt-1 w-full rounded-xl border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none focus:border-indigo-500 dark:border-neutral-700 dark:bg-neutral-950 dark:text-white';
const labelClass = 'text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300';

function parseArrayValue(value: unknown): unknown[] {
    if (Array.isArray(value)) return value;
    if (typeof value !== 'string' || value.trim() === '') return [];

    try {
        const decoded: unknown = JSON.parse(value);
        return Array.isArray(decoded) ? decoded : [];
    } catch {
        return [];
    }
}

function normalizeBillingEmails(value: Project['billing_emails']): string[] {
    if (Array.isArray(value)) {
        return value.filter((email): email is string => typeof email === 'string');
    }

    if (typeof value !== 'string' || value.trim() === '') {
        return [];
    }

    try {
        const decoded: unknown = JSON.parse(value);
        if (Array.isArray(decoded)) {
            return decoded.filter((email): email is string => typeof email === 'string');
        }
    } catch {
        // Older/manual records may contain a comma-separated address string.
    }

    return value.split(/[\s,;]+/).map((email) => email.trim()).filter(Boolean);
}

function normalizeInvoiceItems(value: unknown): Array<{ description: string; quantity: number; unit_price: number }> {
    return parseArrayValue(value).flatMap((item) => {
        if (!item || typeof item !== 'object') return [];
        const row = item as Record<string, unknown>;
        const description = typeof row.description === 'string' ? row.description : '';
        if (!description) return [];
        const quantity = Number(row.quantity ?? 1);
        const unitPrice = Number(row.unit_price ?? row.price ?? 0);
        return [{
            description,
            quantity: Number.isFinite(quantity) && quantity > 0 ? quantity : 1,
            unit_price: Number.isFinite(unitPrice) && unitPrice >= 0 ? unitPrice : 0,
        }];
    });
}

function normalizeReminderDays(value: Project['billing_reminders']): number[] {
    return parseArrayValue(value)
        .map(Number)
        .filter((day) => Number.isInteger(day) && [-30, -14, -7, -4, -3, -2, -1, 0].includes(day));
}

function normalizeSelectedMethods(value: Project['billing_payment_methods']): PaymentMethod[] {
    return parseArrayValue(value).flatMap((item) => {
        if (!item || typeof item !== 'object') return [];
        const method = item as Record<string, unknown>;
        if (typeof method.bank_name !== 'string' || typeof method.account_number !== 'string' || typeof method.account_name !== 'string') return [];
        return [{ id: Number(method.id ?? 0), label: typeof method.label === 'string' ? method.label : null, bank_name: method.bank_name, account_number: method.account_number, account_name: method.account_name }];
    });
}

function PaymentMethodsPicker({ methods, selectedIds, onChange }: { methods: PaymentMethod[]; selectedIds: number[]; onChange: (ids: number[]) => void }) {
    const [search, setSearch] = useState('');
    const visibleMethods = methods.filter((method) => `${method.label ?? ''} ${method.bank_name} ${method.account_number} ${method.account_name}`.toLowerCase().includes(search.toLowerCase()));

    return (
        <section className="space-y-3 sm:col-span-2">
            <div>
                <h3 className="text-sm font-bold text-neutral-900 dark:text-white">Bank transfer details</h3>
                <p className="mt-1 text-xs text-neutral-500">Choose one or more accounts from <a href="/admin/payment-methods" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-400">Payment Methods</a>. Selected details are saved in the invoice history snapshot.</p>
            </div>
            {methods.length > 0 ? <>
                <input aria-label="Search payment methods" className={fieldClass} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search bank, account number, or account name…" />
                <div className="grid gap-2 sm:grid-cols-2">
                    {visibleMethods.map((method) => {
                        const checked = selectedIds.includes(method.id);
                        return <label key={method.id} className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 transition-colors ${checked ? 'border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/30' : 'border-sidebar-border hover:border-neutral-400'}`}>
                            <input type="checkbox" checked={checked} onChange={() => onChange(checked ? selectedIds.filter((id) => id !== method.id) : [...selectedIds, method.id])} className="mt-1 accent-indigo-600" />
                            <span className="min-w-0 text-xs"><span className="block font-bold text-neutral-900 dark:text-white">{method.label || method.bank_name}</span><span className="mt-1 block text-neutral-500">{method.bank_name} · {method.account_number}</span><span className="block text-neutral-500">{method.account_name}</span></span>
                        </label>;
                    })}
                </div>
                {visibleMethods.length === 0 && <p className="rounded-xl border border-dashed border-sidebar-border p-4 text-sm text-neutral-500">No matching bank account found.</p>}
            </> : <p className="rounded-xl border border-dashed border-sidebar-border p-4 text-sm text-neutral-500">No active payment methods yet. Add a bank account in Payment Methods to include transfer instructions in this invoice.</p>}
        </section>
    );
}

export default function ProjectBilling({ project, reminderLogs, invoiceHistory, paymentMethods, timezone }: BillingProps) {
    const [emailText, setEmailText] = useState(normalizeBillingEmails(project.billing_emails).join(', '));
    const initialItems = normalizeInvoiceItems(project.billing_items);
    const safeReminderLogs = (Array.isArray(reminderLogs) ? reminderLogs : []) as ReminderLog[];
    const safeInvoiceHistory = (Array.isArray(invoiceHistory) ? invoiceHistory : []) as HistoryRecord[];
    const safePaymentMethods = (Array.isArray(paymentMethods) ? paymentMethods : []) as PaymentMethod[];
    const selectedMethods = normalizeSelectedMethods(project.billing_payment_methods);
    const form = useForm({
        invoice_number: project.invoice_number ?? '',
        billing_client_name: project.billing_client_name ?? project.client ?? '',
        billing_currency: project.billing_currency ?? 'IDR',
        billing_due_date: project.billing_due_date?.slice(0, 10) ?? '',
        billing_description: project.billing_description ?? '',
        billing_reminders: normalizeReminderDays(project.billing_reminders).length ? normalizeReminderDays(project.billing_reminders) : [-4, -1, 0],
        billing_overdue_interval: project.billing_overdue_interval ?? 1,
        billing_reminder_time: project.billing_reminder_time?.slice(0, 5) ?? '09:00',
        billing_signature_name: project.billing_signature_name ?? '',
        billing_signature_file: null as File | null,
        billing_items: initialItems.length
            ? initialItems
            : [{ description: project.billing_description ?? `Professional services — ${project.title_en}`, quantity: 1, unit_price: Number(project.billing_amount ?? 0) }],
        payment_method_ids: selectedMethods.map((method) => method.id).filter((id) => id > 0),
    });
    const isPaid = project.billing_status === 'paid';
    const recipients = useMemo(
        () => emailText.split(/[\s,;]+/).map((email) => email.trim()).filter(Boolean),
        [emailText],
    );
    const total = useMemo(
        () => form.data.billing_items.reduce((sum, item) => sum + Number(item.quantity || 0) * Number(item.unit_price || 0), 0),
        [form.data.billing_items],
    );

    const submit = (event: FormEvent) => {
        event.preventDefault();
        form.transform((data) => ({ ...data, billing_emails: recipients, billing_amount: total.toFixed(2), _method: 'put' }));
        form.post(`/admin/projects/${project.id}/billing`, { forceFormData: true, preserveScroll: true });
    };

    const updateItem = (index: number, key: 'description' | 'quantity' | 'unit_price', value: string) => {
        form.setData('billing_items', form.data.billing_items.map((item, itemIndex) => itemIndex === index
            ? { ...item, [key]: key === 'description' ? value : Number(value) }
            : item));
    };

    const toggleReminder = (day: number) => {
        const selected = form.data.billing_reminders;
        form.setData('billing_reminders', selected.includes(day) ? selected.filter((value) => value !== day) : [...selected, day].sort((a, b) => b - a));
    };

    return (
        <>
            <Head title={`Billing · ${project.title_en}`} />
            <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-6">
                <a href="/admin/projects" className="inline-flex w-fit items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:hover:text-white">
                    <ArrowLeft className="h-4 w-4" /> Back to projects
                </a>

                <header className="flex flex-col justify-between gap-4 border-b border-sidebar-border pb-5 sm:flex-row sm:items-center">
                    <div>
                        <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400"><ReceiptText className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-widest">Private billing</span></div>
                        <h1 className="mt-2 text-2xl font-bold text-neutral-900 dark:text-white">{project.title_en}</h1>
                        <p className="mt-1 text-sm text-neutral-500">Invoice, recipients, and reminders for this project only.</p>
                    </div>
                    <span className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold uppercase tracking-wide ${isPaid ? 'bg-emerald-100 text-emerald-700' : project.billing_status === 'sent' ? 'bg-blue-100 text-blue-700' : 'bg-neutral-100 text-neutral-600'}`}>
                        {project.billing_status ?? 'draft'}
                    </span>
                </header>

                <section className="grid gap-3 sm:grid-cols-3">
                    <a aria-disabled={!project.invoice_number || !project.billing_amount || !initialItems.length} href={project.invoice_number && project.billing_amount && initialItems.length ? `/admin/projects/${project.id}/billing/pdf` : undefined} className="inline-flex items-center justify-center gap-2 rounded-xl border border-sidebar-border bg-white px-4 py-3 text-sm font-semibold hover:bg-neutral-50 aria-disabled:pointer-events-none aria-disabled:opacity-40 dark:bg-neutral-900 dark:hover:bg-neutral-800">
                        <Download className="h-4 w-4" /> Download {isPaid ? 'receipt' : 'invoice'} PDF
                    </a>
                    <button type="button" disabled={isPaid || !project.invoice_number} onClick={() => router.post(`/admin/projects/${project.id}/billing/send`, {}, { preserveScroll: true })} className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-neutral-900">
                        <Mail className="h-4 w-4" /> Send invoice now
                    </button>
                    <button type="button" disabled={!project.invoice_number} onClick={() => { if ((isPaid || confirm('Mark this project invoice as paid and email a receipt to its recipients?'))) router.post(`/admin/projects/${project.id}/billing/paid`, {}, { preserveScroll: true }); }} className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">
                        <CheckCircle2 className="h-4 w-4" /> {isPaid ? 'Resend paid receipt' : 'Mark as paid & send receipt'}
                    </button>
                </section>

                <form onSubmit={submit} className="space-y-6 rounded-2xl border border-sidebar-border bg-white p-5 shadow-xs dark:bg-neutral-900 sm:p-7">
                    <div>
                        <h2 className="font-bold text-neutral-900 dark:text-white">Invoice details</h2>
                        <p className="mt-1 text-xs text-neutral-500">The sender name, logo, email, and signature come from your Profile settings.</p>
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                        <label className={labelClass}>Invoice number<input className={fieldClass} value={form.data.invoice_number} onChange={(e) => form.setData('invoice_number', e.target.value)} placeholder="Generated automatically if blank" /></label>
                        <label className={labelClass}>Client / billing name<input required className={fieldClass} value={form.data.billing_client_name} onChange={(e) => form.setData('billing_client_name', e.target.value)} /></label>
                        <label className={`${labelClass} sm:col-span-2`}>Recipients for this project (comma-separated)<textarea required rows={2} className={fieldClass} value={emailText} onChange={(e) => setEmailText(e.target.value)} placeholder="client-a@example.com, finance@example.com" /><span className="mt-1 block normal-case tracking-normal text-neutral-400">Each recipient receives only this project's invoice or receipt.</span></label>
                        <label className={labelClass}>Currency<input required maxLength={3} className={fieldClass} value={form.data.billing_currency} onChange={(e) => form.setData('billing_currency', e.target.value.toUpperCase())} placeholder="IDR" /></label>
                        <label className={labelClass}>Due date<input required type="date" className={fieldClass} value={form.data.billing_due_date} onChange={(e) => form.setData('billing_due_date', e.target.value)} /></label>
                        <label className={labelClass}>Reminder send time<input required type="time" className={fieldClass} value={form.data.billing_reminder_time} onChange={(e) => form.setData('billing_reminder_time', e.target.value)} /><span className="mt-1 block normal-case tracking-normal text-neutral-400">Application timezone: {timezone}</span></label>
                        <div className="space-y-3 sm:col-span-2">
                            <div className="flex items-center justify-between gap-3"><div><h3 className="text-sm font-bold text-neutral-900 dark:text-white">Invoice items</h3><p className="mt-1 text-xs text-neutral-500">Add setup, feature updates, hosting, or other charges.</p></div><button type="button" onClick={() => form.setData('billing_items', [...form.data.billing_items, { description: '', quantity: 1, unit_price: 0 }])} className="rounded-lg border border-sidebar-border px-3 py-2 text-xs font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-800">+ Add item</button></div>
                            {form.data.billing_items.map((item, index) => <div key={index} className="grid gap-3 rounded-xl border border-sidebar-border p-3 sm:grid-cols-[minmax(0,1fr)_100px_160px_auto] sm:items-end"><label className={labelClass}>Item description<input required className={fieldClass} value={item.description} onChange={(e) => updateItem(index, 'description', e.target.value)} placeholder="Server setup" /></label><label className={labelClass}>Qty<input required min="0.01" step="0.01" type="number" className={fieldClass} value={item.quantity} onChange={(e) => updateItem(index, 'quantity', e.target.value)} /></label><label className={labelClass}>Unit price<input required min="0" step="0.01" type="number" className={fieldClass} value={item.unit_price} onChange={(e) => updateItem(index, 'unit_price', e.target.value)} /></label><button type="button" disabled={form.data.billing_items.length === 1} onClick={() => form.setData('billing_items', form.data.billing_items.filter((_, itemIndex) => itemIndex !== index))} className="rounded-lg px-3 py-2 text-xs font-semibold text-rose-600 disabled:opacity-30">Remove</button></div>)}
                            <div className="flex justify-end border-t border-sidebar-border pt-3 text-right"><div><div className="text-xs uppercase tracking-wide text-neutral-500">Invoice total</div><div className="text-xl font-bold text-neutral-900 dark:text-white">{form.data.billing_currency} {total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div></div></div>
                        </div>
                        <PaymentMethodsPicker methods={safePaymentMethods} selectedIds={form.data.payment_method_ids} onChange={(ids) => form.setData('payment_method_ids', ids)} />
                        <label className={`${labelClass} sm:col-span-2`}>Signature name (printed on PDF)<input className={fieldClass} value={form.data.billing_signature_name} onChange={(e) => form.setData('billing_signature_name', e.target.value)} placeholder="Your name" /></label>
                        <label className={`${labelClass} sm:col-span-2`}>Signature image (optional)<input type="file" accept="image/png,image/jpeg" className={fieldClass} onChange={(e) => form.setData('billing_signature_file', e.target.files?.[0] ?? null)} /><span className="mt-1 block normal-case tracking-normal text-neutral-400">PNG/JPG, up to 2 MB. If omitted, the signature name is shown in script style.</span></label>
                    </div>

                    <div className="border-t border-sidebar-border pt-5">
                        <h3 className="text-sm font-bold text-neutral-900 dark:text-white">Reminder schedule</h3>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {[-30, -14, -7, -4, -3, -2, -1, 0].map((day) => {
                                const checked = form.data.billing_reminders.includes(day);
                                const title = day === 0 ? 'Due date' : `H-${Math.abs(day)}`;
                                return <button key={day} type="button" onClick={() => toggleReminder(day)} className={`rounded-full border px-3 py-1.5 text-xs font-semibold ${checked ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-sidebar-border text-neutral-500 hover:border-indigo-400'}`}>{title}</button>;
                            })}
                        </div>
                        <label className={`${labelClass} mt-4 block max-w-xs`}>Repeat overdue reminder every<select className={fieldClass} value={form.data.billing_overdue_interval} onChange={(e) => form.setData('billing_overdue_interval', Number(e.target.value))}><option value={1}>Every day</option><option value={2}>Every 2 days</option><option value={3}>Every 3 days</option><option value={7}>Every week</option></select></label>
                        <p className="mt-2 text-xs text-neutral-400">Overdue reminders continue at the chosen interval until the project is marked paid. Scheduled task: <code>php artisan schedule:work</code> or configure Laravel Scheduler.</p>
                    </div>

                    {!isPaid && <div className="flex justify-end border-t border-sidebar-border pt-5"><button type="submit" disabled={form.processing} className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-sm font-bold text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"><Save className="h-4 w-4" /> Save billing settings</button></div>}
                </form>

                {safeReminderLogs.length > 0 && <section className="rounded-2xl border border-sidebar-border bg-white p-5 dark:bg-neutral-900"><h2 className="font-bold text-neutral-900 dark:text-white">Recent reminders</h2><ul className="mt-3 divide-y divide-sidebar-border">{safeReminderLogs.map((log) => <li key={log.id} className="flex justify-between gap-4 py-3 text-sm"><span className="text-neutral-600 dark:text-neutral-300">{String(log.reminder_key ?? '').replace('due-', 'Due date − ').replace('overdue-', 'Overdue day ')}</span><time className="text-neutral-400">{new Date(log.sent_at).toLocaleString()}</time></li>)}</ul></section>}
                {safeInvoiceHistory.length > 0 && <section className="rounded-2xl border border-sidebar-border bg-white p-5 dark:bg-neutral-900"><h2 className="font-bold text-neutral-900 dark:text-white">Invoice history</h2><p className="mt-1 text-xs text-neutral-500">A snapshot is kept for every edit, invoice email, reminder, and receipt.</p><ol className="mt-4 space-y-3">{safeInvoiceHistory.map((entry) => { const snapshot = typeof entry.snapshot === 'string' ? (() => { try { return JSON.parse(entry.snapshot); } catch { return {}; } })() : entry.snapshot; const snapshotItems = normalizeInvoiceItems(snapshot?.items); return <li key={entry.id} className="rounded-xl border border-sidebar-border p-4"><div className="flex flex-wrap items-center justify-between gap-2"><div className="font-semibold text-neutral-900 dark:text-white">{String(entry.action ?? '').replaceAll('_', ' ')}</div><time className="text-xs text-neutral-400">{new Date(entry.created_at).toLocaleString()}</time></div><div className="mt-1 text-xs text-neutral-500">{entry.invoice_number} · {snapshot?.status} · {snapshot?.currency} {Number(entry.amount ?? 0).toLocaleString()}</div>{snapshotItems.length > 0 && <ul className="mt-2 space-y-1 text-xs text-neutral-600 dark:text-neutral-300">{snapshotItems.map((item, index) => <li key={index}>{item.description} — {item.quantity} × {Number(item.unit_price).toLocaleString()}</li>)}</ul>}<a className="mt-3 inline-flex text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-400" href={`/admin/projects/${entry.project_id}/billing/history/${entry.id}/pdf`}>Download this invoice snapshot</a></li>; })}</ol></section>}
            </main>
        </>
    );
}
