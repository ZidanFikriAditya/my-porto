import { Head, router, useForm } from '@inertiajs/react';
import { Building2, CreditCard, Pencil, Plus, Save, ToggleLeft, Trash2, X } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface PaymentMethod {
    id: number;
    label: string | null;
    bank_name: string;
    account_number: string;
    account_name: string;
    is_active: boolean;
}

const inputClass = 'w-full rounded-xl border border-neutral-300 bg-transparent px-3 py-2.5 text-sm dark:border-neutral-700';

export default function PaymentMethodsIndex({ paymentMethods = [] }: { paymentMethods: PaymentMethod[] }) {
    const [editing, setEditing] = useState<PaymentMethod | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const { data, setData, post, processing, reset } = useForm({ label: '', bank_name: '', account_number: '', account_name: '', is_active: true });

    const openCreate = () => {
        setEditing(null);
        reset();
        setData({ label: '', bank_name: '', account_number: '', account_name: '', is_active: true });
        setModalOpen(true);
    };

    const openEdit = (method: PaymentMethod) => {
        setEditing(method);
        setData({ label: method.label ?? '', bank_name: method.bank_name, account_number: method.account_number, account_name: method.account_name, is_active: method.is_active });
        setModalOpen(true);
    };

    const submit = (event: FormEvent) => {
        event.preventDefault();
        const url = editing ? `/admin/payment-methods/${editing.id}` : '/admin/payment-methods';
        router.post(url, { ...data, _method: editing ? 'put' : 'post' }, { preserveScroll: true, onSuccess: () => setModalOpen(false) });
    };

    return <>
        <Head title="Payment Methods" />
        <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-6">
            <header className="flex flex-col justify-between gap-4 border-b border-sidebar-border pb-5 sm:flex-row sm:items-center">
                <div><div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400"><CreditCard className="h-5 w-5" /><span className="text-xs font-bold uppercase tracking-widest">Invoice settings</span></div><h1 className="mt-2 text-2xl font-bold text-neutral-900 dark:text-white">Payment Methods</h1><p className="mt-1 text-sm text-neutral-500">Manage reusable bank transfer accounts for private project invoices.</p></div>
                <button onClick={openCreate} className="inline-flex items-center gap-2 self-start rounded-xl bg-neutral-900 px-4 py-2.5 text-sm font-bold text-white dark:bg-white dark:text-neutral-900"><Plus className="h-4 w-4" /> Add bank account</button>
            </header>

            {paymentMethods.length === 0 ? <div className="rounded-2xl border-2 border-dashed border-sidebar-border py-14 text-center"><Building2 className="mx-auto h-9 w-9 text-neutral-400" /><p className="mt-3 text-sm text-neutral-500">No payment methods added yet.</p><button onClick={openCreate} className="mt-4 rounded-xl border border-sidebar-border px-4 py-2 text-sm font-semibold">Add your first account</button></div> : <div className="grid gap-4 md:grid-cols-2">{paymentMethods.map((method) => <article key={method.id} className={`rounded-2xl border bg-white p-5 shadow-xs dark:bg-neutral-900 ${method.is_active ? 'border-sidebar-border' : 'border-dashed border-neutral-300 opacity-60 dark:border-neutral-700'}`}><div className="flex items-start justify-between gap-3"><div className="flex items-center gap-3"><div className="rounded-xl bg-indigo-50 p-3 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300"><Building2 className="h-5 w-5" /></div><div><h2 className="font-bold text-neutral-900 dark:text-white">{method.label || method.bank_name}</h2><span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${method.is_active ? 'bg-emerald-100 text-emerald-700' : 'bg-neutral-100 text-neutral-500'}`}>{method.is_active ? 'Active' : 'Inactive'}</span></div></div><div className="flex gap-1"><button title="Edit payment method" onClick={() => openEdit(method)} className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"><Pencil className="h-4 w-4" /></button>{method.is_active && <button title="Deactivate payment method" onClick={() => { if (confirm('Deactivate this method? Existing invoices remain unchanged.')) router.delete(`/admin/payment-methods/${method.id}`, { preserveScroll: true }); }} className="rounded-lg p-2 text-neutral-500 hover:bg-rose-50 hover:text-rose-600"><Trash2 className="h-4 w-4" /></button>}</div></div><dl className="mt-5 space-y-3 border-t border-sidebar-border pt-4 text-sm"><div className="flex justify-between gap-4"><dt className="text-neutral-500">Bank</dt><dd className="text-right font-semibold text-neutral-900 dark:text-white">{method.bank_name}</dd></div><div className="flex justify-between gap-4"><dt className="text-neutral-500">Account number</dt><dd className="text-right font-mono font-semibold text-neutral-900 dark:text-white">{method.account_number}</dd></div><div className="flex justify-between gap-4"><dt className="text-neutral-500">Account name</dt><dd className="text-right font-semibold text-neutral-900 dark:text-white">{method.account_name}</dd></div></dl></article>)}</div>}
        </main>

        {modalOpen && <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"><section className="my-8 w-full max-w-xl rounded-3xl border border-sidebar-border bg-white p-6 shadow-2xl dark:bg-neutral-900"><header className="mb-5 flex items-center justify-between border-b border-sidebar-border pb-4"><div><h2 className="font-bold text-neutral-900 dark:text-white">{editing ? 'Edit payment method' : 'Add payment method'}</h2><p className="mt-1 text-xs text-neutral-500">Account information appears only on invoices where selected.</p></div><button onClick={() => setModalOpen(false)} className="rounded-full p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800"><X className="h-4 w-4" /></button></header><form onSubmit={submit} className="space-y-4"><label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Display label (optional)<input className={inputClass} value={data.label} onChange={(event) => setData('label', event.target.value)} placeholder="Primary account" /></label><label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Bank name<input required className={inputClass} value={data.bank_name} onChange={(event) => setData('bank_name', event.target.value)} placeholder="BCA" /></label><label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Account number<input required className={inputClass} value={data.account_number} onChange={(event) => setData('account_number', event.target.value)} placeholder="510…" /></label><label className="block space-y-1 text-xs font-semibold uppercase tracking-wide text-neutral-600 dark:text-neutral-300">Account holder name<input required className={inputClass} value={data.account_name} onChange={(event) => setData('account_name', event.target.value)} placeholder="Account holder name" /></label><label className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300"><input type="checkbox" checked={data.is_active} onChange={(event) => setData('is_active', event.target.checked)} /><ToggleLeft className="h-4 w-4" /> Available for new invoices</label><footer className="flex justify-end gap-2 border-t border-sidebar-border pt-4"><button type="button" onClick={() => setModalOpen(false)} className="rounded-xl px-4 py-2 text-sm text-neutral-500">Cancel</button><button disabled={processing} className="inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-4 py-2 text-sm font-bold text-white disabled:opacity-50 dark:bg-white dark:text-neutral-900"><Save className="h-4 w-4" /> Save method</button></footer></form></section></div>}
    </>;
}
