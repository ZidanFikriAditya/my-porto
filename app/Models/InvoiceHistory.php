<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InvoiceHistory extends Model
{
    protected $fillable = ['project_id', 'action', 'invoice_number', 'amount', 'snapshot'];

    protected function casts(): array
    {
        return ['snapshot' => 'array', 'amount' => 'decimal:2'];
    }
}
