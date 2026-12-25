<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Mail\ProjectInvoiceMail;
use App\Models\InvoiceReminderLog;
use App\Models\InvoiceHistory;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\PaymentMethod;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Illuminate\Support\Carbon;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class ProjectBillingController extends Controller
{
    public function edit(Project $project): Response
    {
        return Inertia::render('admin/projects/billing', [
            'project' => $project,
            'reminderLogs' => InvoiceReminderLog::where('project_id', $project->id)->latest('sent_at')->limit(10)->get(),
            'invoiceHistory' => InvoiceHistory::where('project_id', $project->id)->latest()->limit(30)->get(),
            'paymentMethods' => PaymentMethod::query()
                ->where('is_active', true)
                ->orWhereIn('id', collect($project->billing_payment_methods ?? [])->pluck('id')->filter())
                ->orderBy('bank_name')->get(),
            'timezone' => config('app.timezone'),
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $validated = $request->validate([
            'invoice_number' => 'nullable|string|max:80|unique:projects,invoice_number,'.$project->id,
            'billing_client_name' => 'required|string|max:255',
            'billing_emails' => 'required|array|min:1',
            'billing_emails.*' => 'required|email:rfc|max:255|distinct',
            'billing_amount' => 'required|numeric|min:0.01|max:999999999999.99',
            'billing_currency' => 'required|string|size:3',
            'billing_due_date' => 'required|date',
            'billing_description' => 'nullable|string|max:2000',
            'billing_items' => 'required|array|min:1|max:100',
            'billing_items.*.description' => 'required|string|max:500',
            'billing_items.*.quantity' => 'required|numeric|min:0.01|max:1000000',
            'billing_items.*.unit_price' => 'required|numeric|min:0|max:999999999999.99',
            'payment_method_ids' => 'nullable|array',
            'payment_method_ids.*' => 'integer|distinct|exists:payment_methods,id',
            'billing_reminders' => 'nullable|array',
            'billing_reminders.*' => 'integer|in:-30,-14,-7,-4,-3,-2,-1,0',
            'billing_overdue_interval' => 'required|integer|in:1,2,3,7',
            'billing_reminder_time' => 'required|date_format:H:i',
            'billing_signature_name' => 'nullable|string|max:255',
            'billing_signature_file' => 'nullable|image|max:2048',
        ]);

        unset($validated['billing_signature_file']);

        $validated['invoice_number'] = $validated['invoice_number'] ?: $project->invoice_number ?: 'INV-'.now()->format('Ymd').'-'.$project->id.'-'.Str::upper(Str::random(4));
        $validated['billing_currency'] = Str::upper($validated['billing_currency']);
        $validated['billing_reminders'] = array_values(array_unique($validated['billing_reminders'] ?? []));
        $validated['billing_items'] = array_map(function (array $item) {
            return [
                'description' => trim($item['description']),
                'quantity' => round((float) $item['quantity'], 2),
                'unit_price' => round((float) $item['unit_price'], 2),
            ];
        }, $validated['billing_items']);
        $methodIds = $validated['payment_method_ids'] ?? [];
        unset($validated['payment_method_ids']);
        $validated['billing_payment_methods'] = PaymentMethod::whereIn('id', $methodIds)
            ->orderBy('bank_name')
            ->get(['id', 'label', 'bank_name', 'account_number', 'account_name'])
            ->toArray();
        $validated['billing_amount'] = round(array_sum(array_map(
            fn (array $item) => $item['quantity'] * $item['unit_price'],
            $validated['billing_items'],
        )), 2);
        if ($validated['billing_amount'] <= 0) {
            throw ValidationException::withMessages(['billing_items' => 'Invoice items must have a total greater than zero.']);
        }
        $validated['billing_status'] = $project->billing_status === 'paid' ? 'paid' : 'draft';
        if ($request->hasFile('billing_signature_file')) {
            $validated['billing_signature_url'] = '/storage/'.$request->file('billing_signature_file')->store('signatures', 'public');
        }
        $project->update($validated);
        $this->recordHistory($project->fresh(), 'updated');

        return back()->with('success', 'Billing settings saved.');
    }

    public function download(Project $project)
    {
        abort_unless($project->invoice_number && $project->billing_amount && $project->billing_items, 404);

        return $this->pdf($project, $project->billing_status === 'paid' ? 'receipt' : 'invoice')
            ->download(($project->billing_status === 'paid' ? 'receipt-' : 'invoice-').$project->invoice_number.'.pdf');
    }

    public function downloadHistory(Project $project, InvoiceHistory $history)
    {
        abort_unless($history->project_id === $project->id, 404);
        $snapshot = $history->snapshot;
        $project->forceFill([
            'invoice_number' => $snapshot['invoice_number'] ?? $history->invoice_number,
            'billing_client_name' => $snapshot['client_name'] ?? null,
            'billing_emails' => $snapshot['emails'] ?? [],
            'billing_currency' => $snapshot['currency'] ?? 'IDR',
            'billing_items' => $snapshot['items'] ?? [],
            'billing_payment_methods' => $snapshot['payment_methods'] ?? [],
            'billing_amount' => $snapshot['amount'] ?? $history->amount,
            'billing_due_date' => $snapshot['due_date'] ?? null,
            'billing_description' => $snapshot['description'] ?? null,
            'billing_status' => $snapshot['status'] ?? 'draft',
            'billing_paid_at' => $snapshot['paid_at'] ?? null,
        ]);
        $kind = str_contains($history->action, 'receipt') || ($snapshot['status'] ?? null) === 'paid' ? 'receipt' : 'invoice';

        return $this->pdf($project, $kind)->download('history-'.$history->invoice_number.'-'.$history->id.'.pdf');
    }

    public function send(Project $project): RedirectResponse
    {
        abort_unless($project->billing_status !== 'paid' && $project->invoice_number && $project->billing_emails && $project->billing_items, 422);
        $this->sendToProjectRecipients($project, 'invoice', false);
        $project->update(['billing_status' => 'sent']);
        $this->recordHistory($project->fresh(), 'invoice_sent');

        return back()->with('success', 'Invoice emailed to the project recipients.');
    }

    public function markPaid(Project $project): RedirectResponse
    {
        abort_unless($project->invoice_number && $project->billing_emails && $project->billing_items, 422);
        if ($project->billing_status !== 'paid') {
            $project->update(['billing_status' => 'paid', 'billing_paid_at' => now()]);
        }
        $this->sendToProjectRecipients($project->fresh(), 'receipt', false);
        $this->recordHistory($project->fresh(), 'receipt_sent');

        return back()->with('success', 'Receipt emailed to the project recipients.');
    }

    public function sendDueReminders(): int
    {
        $sent = 0;
        Project::query()->whereIn('billing_status', ['draft', 'sent'])->whereNotNull('billing_due_date')
            ->whereNotNull('invoice_number')->whereNotNull('billing_emails')->whereNotNull('billing_items')->chunkById(100, function ($projects) use (&$sent) {
                foreach ($projects as $project) {
                    if (now()->format('H:i') < substr($project->billing_reminder_time ?: '09:00', 0, 5)) {
                        continue;
                    }

                    $daysUntilDue = (int) now()->startOfDay()->diffInDays(Carbon::parse($project->billing_due_date)->startOfDay(), false);
                    $key = null;
                    if ($daysUntilDue < 0) {
                        $overdueDays = abs($daysUntilDue);
                        if (($overdueDays - 1) % max(1, (int) $project->billing_overdue_interval) === 0) {
                            $key = 'overdue-'.$overdueDays;
                        }
                    } elseif (in_array(-$daysUntilDue, $project->billing_reminders ?? [-4, -1, 0], true)) {
                        $key = 'due-'.$daysUntilDue;
                    }

                    if (! $key || InvoiceReminderLog::where('project_id', $project->id)->whereDate('due_date', $project->billing_due_date)->where('reminder_key', $key)->exists()) {
                        continue;
                    }

                    $this->sendToProjectRecipients($project, 'invoice', true);
                    InvoiceReminderLog::create([
                        'project_id' => $project->id,
                        'due_date' => $project->billing_due_date,
                        'reminder_key' => $key,
                        'sent_at' => now(),
                    ]);
                    $project->update(['billing_status' => 'sent']);
                    $this->recordHistory($project->fresh(), 'reminder_sent:'.$key);
                    $sent++;
                }
            });

        return $sent;
    }

    private function sendToProjectRecipients(Project $project, string $kind, bool $reminder): void
    {
        $pdf = $this->pdf($project, $kind)->output();
        foreach ($project->billing_emails ?? [] as $email) {
            Mail::to($email)->send(new ProjectInvoiceMail($project, $pdf, $kind, $reminder));
        }
    }

    private function recordHistory(Project $project, string $action): void
    {
        InvoiceHistory::create([
            'project_id' => $project->id,
            'action' => $action,
            'invoice_number' => $project->invoice_number,
            'amount' => $project->billing_amount,
            'snapshot' => [
                'invoice_number' => $project->invoice_number,
                'client_name' => $project->billing_client_name,
                'emails' => $project->billing_emails,
                'currency' => $project->billing_currency,
                'items' => $project->billing_items,
                'payment_methods' => $project->billing_payment_methods,
                'amount' => $project->billing_amount,
                'due_date' => $project->billing_due_date ? Carbon::parse($project->billing_due_date)->toDateString() : null,
                'description' => $project->billing_description,
                'status' => $project->billing_status,
                'paid_at' => $project->billing_paid_at ? Carbon::parse($project->billing_paid_at)->toIso8601String() : null,
            ],
        ]);
    }

    private function pdf(Project $project, string $kind)
    {
        $profile = ProfileSetting::first() ?? new ProfileSetting;
        $logoData = null;
        $logoPath = $profile->logo_url ? public_path(ltrim(Str::after($profile->logo_url, '/'), '/')) : null;
        if ($logoPath && is_file($logoPath)) {
            $mime = mime_content_type($logoPath) ?: 'image/png';
            $logoData = 'data:'.$mime.';base64,'.base64_encode(file_get_contents($logoPath));
        }
        $signatureData = null;
        $signaturePath = $project->billing_signature_url ? public_path(ltrim(Str::after($project->billing_signature_url, '/'), '/')) : null;
        if ($signaturePath && is_file($signaturePath)) {
            $mime = mime_content_type($signaturePath) ?: 'image/png';
            $signatureData = 'data:'.$mime.';base64,'.base64_encode(file_get_contents($signaturePath));
        }

        return app('dompdf.wrapper')
            ->loadView('invoices.pdf', compact('project', 'profile', 'kind', 'logoData', 'signatureData'))
            ->setPaper('a4');
    }
}
