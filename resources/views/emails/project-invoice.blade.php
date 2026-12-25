<p>Hello {{ $project->billing_client_name ?: 'there' }},</p>

@if ($kind === 'receipt')
    <p>Thank you. Payment for <strong>{{ $project->title_en }}</strong> has been recorded as paid. Your receipt is attached.</p>
@elseif ($reminder)
    <p>This is a friendly payment reminder for <strong>{{ $project->title_en }}</strong>. Invoice {{ $project->invoice_number }} is due {{ \Illuminate\Support\Carbon::parse($project->billing_due_date)->format('F j, Y') }}.</p>
@else
    <p>Please find the invoice for <strong>{{ $project->title_en }}</strong> attached. Payment is due {{ \Illuminate\Support\Carbon::parse($project->billing_due_date)->format('F j, Y') }}.</p>
@endif

<p>Amount: <strong>{{ $project->billing_currency }} {{ number_format((float) $project->billing_amount, 2) }}</strong></p>
<ul>
    @foreach ($project->billing_items ?? [] as $item)
        <li>{{ $item['description'] }} — {{ number_format((float) $item['quantity'], 2) }} × {{ $project->billing_currency }} {{ number_format((float) $item['unit_price'], 2) }}</li>
    @endforeach
</ul>
@if (!empty($project->billing_payment_methods))
    <p><strong>Bank Transfer</strong><br>Transfer the invoice total ({{ $project->billing_currency }} {{ number_format((float) $project->billing_amount, 2) }}) to one of these accounts:</p>
    @foreach ($project->billing_payment_methods as $method)
        <p>@if(!empty($method['label']))<strong>{{ $method['label'] }}</strong><br>@endif
            Nama Bank: {{ $method['bank_name'] }}<br>
            No. Rekening: {{ $method['account_number'] }}<br>
            Nama Rekening: {{ $method['account_name'] }}</p>
    @endforeach
@endif
<p>Thank you,<br>{{ $project->billing_signature_name ?: config('app.name') }}</p>
