<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;
use App\Http\Controllers\Admin\ProjectBillingController;
use Illuminate\Support\Facades\Schedule;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

Artisan::command('billing:send-reminders', function (ProjectBillingController $billing) {
    $sent = $billing->sendDueReminders();
    $this->info("Sent {$sent} project billing reminder(s).");
})->purpose('Send scheduled project invoice reminders');

Schedule::command('billing:send-reminders')->everyMinute()->withoutOverlapping();
