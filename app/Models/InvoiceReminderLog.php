<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InvoiceReminderLog extends Model
{
    public $timestamps = false;

    protected $fillable = ['project_id', 'due_date', 'reminder_key', 'sent_at'];

    protected function casts(): array
    {
        return ['due_date' => 'date', 'sent_at' => 'datetime'];
    }
}
