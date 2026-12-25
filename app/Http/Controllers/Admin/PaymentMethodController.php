<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\PaymentMethod;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PaymentMethodController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/payment-methods/index', [
            'paymentMethods' => PaymentMethod::orderByDesc('is_active')->orderBy('bank_name')->get(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        PaymentMethod::create($this->validated($request));

        return back()->with('success', 'Payment method added.');
    }

    public function update(Request $request, PaymentMethod $paymentMethod): RedirectResponse
    {
        $paymentMethod->update($this->validated($request, $paymentMethod));

        return back()->with('success', 'Payment method updated.');
    }

    public function destroy(PaymentMethod $paymentMethod): RedirectResponse
    {
        $paymentMethod->update(['is_active' => false]);

        return back()->with('success', 'Payment method deactivated. Existing invoice snapshots are unchanged.');
    }

    private function validated(Request $request, ?PaymentMethod $paymentMethod = null): array
    {
        return $request->validate([
            'label' => 'nullable|string|max:100',
            'bank_name' => 'required|string|max:100',
            'account_number' => 'required|string|max:100',
            'account_name' => 'required|string|max:150',
            'is_active' => 'sometimes|boolean',
        ]) + ['is_active' => $request->boolean('is_active', $paymentMethod?->is_active ?? true)];
    }
}
