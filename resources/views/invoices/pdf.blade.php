<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <style>
        @page { margin: 42px 48px; }
        body { font-family: DejaVu Sans, sans-serif; color: #172033; font-size: 12px; line-height: 1.55; }
        .top { border-bottom: 2px solid #172033; padding-bottom: 20px; }
        .logo { max-width: 145px; max-height: 58px; }
        .brand { font-size: 16px; font-weight: bold; letter-spacing: 1px; }
        .muted { color: #687386; }
        .title { margin-top: 34px; font-size: 30px; font-weight: bold; letter-spacing: 2px; }
        .meta { width: 100%; margin: 22px 0 30px; }
        .meta td { width: 50%; vertical-align: top; }
        .label { text-transform: uppercase; color: #687386; font-size: 9px; letter-spacing: 1px; }
        .section { margin-top: 20px; }
        table.items { width: 100%; border-collapse: collapse; margin-top: 12px; }
        .items th { background: #172033; color: white; text-align: left; padding: 12px; }
        .items td { padding: 12px; border-bottom: 1px solid #e5e9ef; }
        .right { text-align: right !important; }
        .total { text-align: right; margin-top: 20px; font-size: 18px; font-weight: bold; }
        .payment-box { margin-top: 30px; padding: 16px 18px; background: #f4f7fb; border: 1px solid #e1e7ef; border-radius: 8px; page-break-inside: avoid; }
        .payment-title { font-size: 13px; font-weight: bold; margin-bottom: 3px; }
        .payment-intro { color: #687386; margin-bottom: 12px; font-size: 10px; }
        .payment-methods { width: 100%; border-collapse: collapse; }
        .payment-methods td { padding: 5px 0; vertical-align: top; }
        .payment-methods td:first-child { width: 125px; color: #687386; }
        .payment-card { border-top: 1px solid #dce3ec; padding-top: 9px; }
        .payment-label { font-weight: bold; color: #172033; margin: 12px 0 4px; }
        .paid { display: inline-block; border: 2px solid #12805c; color: #12805c; padding: 5px 12px; font-weight: bold; letter-spacing: 2px; transform: rotate(-4deg); }
        .signature { margin-top: 70px; width: 240px; border-top: 1px solid #aab2bf; padding-top: 8px; }
        .signature-image { max-width: 180px; max-height: 65px; margin-bottom: 4px; }
        .sign-name { font-family: DejaVu Sans, sans-serif; font-style: italic; font-size: 16px; }
        .footer { position: fixed; bottom: -20px; color: #8791a1; font-size: 9px; }
    </style>
</head>
<body>
    <div class="top">
        @if ($logoData)
            <img class="logo" src="{{ $logoData }}" alt="Logo">
        @else
            <div class="brand">{{ $profile->brand_title ?: $profile->name }}</div>
        @endif
        <div class="muted">{{ $profile->email }}@if($profile->phone) &nbsp;·&nbsp; {{ $profile->phone }}@endif</div>
    </div>

    <div class="title">{{ $kind === 'receipt' ? 'RECEIPT' : 'INVOICE' }}</div>
    @if ($kind === 'receipt') <p><span class="paid">PAID</span></p> @endif
    <table class="meta"><tr>
        <td><div class="label">Bill to</div><strong>{{ $project->billing_client_name }}</strong><br>{{ implode(', ', $project->billing_emails ?? []) }}</td>
        <td class="right"><div class="label">{{ $kind === 'receipt' ? 'Receipt' : 'Invoice' }} number</div><strong>{{ $project->invoice_number }}</strong><br>
            Issued {{ ($project->billing_paid_at ?? now())->format('F j, Y') }}<br>
            @if($kind === 'receipt') Paid {{ $project->billing_paid_at ? \Illuminate\Support\Carbon::parse($project->billing_paid_at)->format('F j, Y') : '—' }} @else Due {{ \Illuminate\Support\Carbon::parse($project->billing_due_date)->format('F j, Y') }} @endif
        </td>
    </tr></table>

    <div class="label">Project</div><strong>{{ $project->title_en }}</strong>
    <table class="items"><thead><tr><th>Description</th><th class="right">Qty</th><th class="right">Unit price</th><th class="right">Amount</th></tr></thead>
        <tbody>
            @foreach ($project->billing_items ?? [] as $item)
                <tr>
                    <td>{{ $item['description'] }}</td>
                    <td class="right">{{ number_format((float) $item['quantity'], 2) }}</td>
                    <td class="right">{{ $project->billing_currency }} {{ number_format((float) $item['unit_price'], 2) }}</td>
                    <td class="right">{{ $project->billing_currency }} {{ number_format((float) $item['quantity'] * (float) $item['unit_price'], 2) }}</td>
                </tr>
            @endforeach
        </tbody>
    </table>
    <div class="total">Total &nbsp; {{ $project->billing_currency }} {{ number_format((float) $project->billing_amount, 2) }}</div>

    @if (count($project->billing_payment_methods ?? []))
        <div class="payment-box">
            <div class="payment-title">Bank Transfer</div>
            <div class="payment-intro">Please transfer the invoice total to one of the following accounts:</div>
            @foreach ($project->billing_payment_methods as $index => $method)
                <div class="payment-card">
                    @if (!empty($method['label']))<div class="payment-label">{{ $method['label'] }}</div>@endif
                    <table class="payment-methods">
                        <tr><td>Nama Bank</td><td><strong>{{ $method['bank_name'] }}</strong></td></tr>
                        <tr><td>No. Rekening</td><td><strong>{{ $method['account_number'] }}</strong></td></tr>
                        <tr><td>Nama Rekening</td><td>{{ $method['account_name'] }}</td></tr>
                    </table>
                </div>
            @endforeach
            <div class="payment-label">Nominal Transfer</div>
            <strong>{{ $project->billing_currency }} {{ number_format((float) $project->billing_amount, 2) }} <span class="muted">(sesuai total invoice)</span></strong>
        </div>
    @endif

    @if ($kind === 'receipt')
        <div class="section muted">Payment received with thanks. This document confirms the payment above has been paid in full.</div>
    @endif
    <div class="signature">
        @if ($signatureData)<img class="signature-image" src="{{ $signatureData }}" alt="Signature">@else<div class="sign-name">{{ $project->billing_signature_name ?: $profile->name }}</div>@endif
        <div class="muted">{{ $project->billing_signature_name ?: $profile->name }} · Authorized signature</div>
    </div>
    <div class="footer">{{ $profile->brand_title ?: $profile->name }} · {{ $project->invoice_number }}</div>
</body>
</html>
