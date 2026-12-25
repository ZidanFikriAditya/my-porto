# Invoice, receipt, and payment reminders

Billing details are stored on each project but are deliberately excluded from the public portfolio project query. Manage them from **Admin → Projects → Billing**.

## Per-project billing

- Save a billing name, one or more project-specific recipient addresses, amount, currency, due date, and line-item description.
- Add any number of invoice lines (for example server setup, feature updates, maintenance, or add-ons), with quantity and unit price. The server calculates the total from those saved lines.
- Every save, invoice email, reminder, and receipt writes an immutable invoice snapshot in the project's history. Historical snapshots can be downloaded again as PDFs after later edits.
- Manage reusable bank accounts under **Admin → Payment Methods**. Choose one or multiple accounts on each project's Billing page; only selected accounts are included in the invoice PDF/email. Bank details are copied into each history snapshot and are not changed if a master account is later edited.
- Each recipient is mailed individually with only that project's invoice/receipt PDF attached.
- Download a draft/sent invoice from the billing page. Use **Mark as paid & send receipt** to stop reminders and email the paid receipt. A paid receipt can be downloaded or resent.
- The PDF uses the brand logo from Profile settings, and supports an optional uploaded signature image or printed signature name.
- Choose reminder offsets and an application-local send time. Overdue reminders repeat daily, every 2/3 days, or weekly until the project is marked paid. Duplicate sends are guarded by per-project, per-due-date reminder logs.

## Mail setup

Configure the existing Laravel mail settings in `.env`:

```dotenv
APP_TIMEZONE=Asia/Jakarta
MAIL_MAILER=smtp
MAIL_SCHEME=tls
MAIL_HOST=smtp.example.com
MAIL_PORT=587
MAIL_USERNAME=your-smtp-username
MAIL_PASSWORD=your-smtp-password
MAIL_FROM_ADDRESS=billing@example.com
MAIL_FROM_NAME="Your Studio"
```

Never commit real credentials. After changing production environment values, run `php artisan config:clear` (or rebuild the config cache).

## Run scheduled reminders

The app schedules `billing:send-reminders` every minute. In development run:

```bash
php artisan schedule:work
```

In production, configure the system scheduler to run Laravel's scheduler once a minute:

```cron
* * * * * cd /path/to/app && php artisan schedule:run >> /dev/null 2>&1
```

You can also test it manually with `php artisan billing:send-reminders`. The selected reminder time uses `APP_TIMEZONE`.

## Apply schema

Run `php artisan migrate` to add invoice and reminder-log columns/tables. The PDF generator dependency is `barryvdh/laravel-dompdf`.
