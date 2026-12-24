<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('projects', function (Blueprint $table) {
            $table->string('invoice_number')->nullable()->unique();
            $table->string('billing_client_name')->nullable();
            $table->json('billing_emails')->nullable();
            $table->decimal('billing_amount', 14, 2)->nullable();
            $table->string('billing_currency', 3)->default('IDR');
            $table->date('billing_due_date')->nullable();
            $table->text('billing_description')->nullable();
            $table->string('billing_status')->default('draft');
            $table->json('billing_reminders')->nullable();
            $table->unsignedSmallInteger('billing_overdue_interval')->nullable();
            $table->time('billing_reminder_time')->default('09:00:00');
            $table->timestamp('billing_paid_at')->nullable();
            $table->string('billing_signature_name')->nullable();
            $table->string('billing_signature_url')->nullable();
        });

        Schema::create('invoice_reminder_logs', function (Blueprint $table) {
            $table->id();
            $table->foreignId('project_id')->constrained()->cascadeOnDelete();
            $table->date('due_date');
            $table->string('reminder_key');
            $table->timestamp('sent_at');
            $table->unique(['project_id', 'due_date', 'reminder_key']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('invoice_reminder_logs');

        Schema::table('projects', function (Blueprint $table) {
            $table->dropUnique(['invoice_number']);
            $table->dropColumn([
                'invoice_number', 'billing_client_name', 'billing_emails', 'billing_amount',
                'billing_currency', 'billing_due_date', 'billing_description', 'billing_status',
                'billing_reminders', 'billing_overdue_interval', 'billing_reminder_time',
                'billing_paid_at', 'billing_signature_name', 'billing_signature_url',
            ]);
        });
    }
};
