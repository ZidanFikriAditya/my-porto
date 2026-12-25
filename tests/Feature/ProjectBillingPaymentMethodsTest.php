<?php

use App\Models\PaymentMethod;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\User;

function billingProject(): Project
{
    return Project::create([
        'title_en' => 'Billing Test Project',
        'slug' => 'billing-test-project',
        'category_en' => 'Web Application',
        'summary_en' => 'Private billing test project',
        'year' => '2026',
    ]);
}

test('payment methods are managed as masters without requiring invoice selection state', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/admin/payment-methods', [
        'label' => 'Primary account',
        'bank_name' => 'BCA',
        'account_number' => '1234567890',
        'account_name' => 'ZIDEV',
    ]);

    $response->assertSessionHasNoErrors();
    $this->assertDatabaseHas('payment_methods', [
        'bank_name' => 'BCA',
        'account_number' => '1234567890',
        'is_active' => 1,
    ]);
});

test('billing selection is saved per project and drives invoice payment details', function () {
    $user = User::factory()->create();
    $project = billingProject();
    $chosen = PaymentMethod::create([
        'label' => 'Main',
        'bank_name' => 'BCA',
        'account_number' => '111222333',
        'account_name' => 'ZIDEV',
        'is_active' => true,
    ]);
    $notChosen = PaymentMethod::create([
        'label' => 'Other',
        'bank_name' => 'Mandiri',
        'account_number' => '999888777',
        'account_name' => 'ZIDEV',
        'is_active' => true,
    ]);

    $response = $this->actingAs($user)->put("/admin/projects/{$project->id}/billing", [
        'invoice_number' => 'INV-BILLING-TEST',
        'billing_client_name' => 'Example Client',
        'billing_emails' => ['client@example.com'],
        'billing_amount' => 200,
        'billing_currency' => 'IDR',
        'billing_due_date' => '2026-12-31',
        'billing_items' => [['description' => 'Service', 'quantity' => 2, 'unit_price' => 100]],
        'payment_method_ids' => [$chosen->id],
        'billing_reminders' => [],
        'billing_overdue_interval' => 1,
        'billing_reminder_time' => '09:00',
    ]);

    $response->assertSessionHasNoErrors();
    $project->refresh();
    expect($project->billing_payment_methods)->toHaveCount(1);
    expect($project->billing_payment_methods[0]['bank_name'])->toBe('BCA');

    $html = view('invoices.pdf', [
        'project' => $project,
        'profile' => new ProfileSetting,
        'kind' => 'invoice',
        'logoData' => null,
        'signatureData' => null,
    ])->render();

    expect($html)->toContain('BCA')
        ->toContain('111222333')
        ->not->toContain('Mandiri')
        ->not->toContain('999888777');

    expect($notChosen->exists)->toBeTrue();
});
