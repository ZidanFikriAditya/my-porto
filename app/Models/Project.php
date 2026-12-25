<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Project extends Model
{
    use HasFactory;

    protected $guarded = ['id'];

    protected $casts = [
        'technologies' => 'array',
        'featured' => 'boolean',
        'order' => 'integer',
        'billing_emails' => 'array',
        'billing_items' => 'array',
        'billing_payment_methods' => 'array',
        'billing_reminders' => 'array',
        'billing_amount' => 'decimal:2',
        'billing_due_date' => 'date',
        'billing_paid_at' => 'datetime',
        'billing_overdue_interval' => 'integer',
    ];
}
