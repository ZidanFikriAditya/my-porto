<?php

namespace App\Mail;

use App\Models\Project;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ProjectInvoiceMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(
        public Project $project,
        public string $pdf,
        public string $kind = 'invoice',
        public bool $reminder = false,
    ) {}

    public function envelope(): Envelope
    {
        $title = $this->kind === 'receipt' ? 'Paid receipt' : ($this->reminder ? 'Payment reminder' : 'Invoice');

        return new Envelope(subject: $title.' '.$this->project->invoice_number.' — '.$this->project->title_en);
    }

    public function content(): Content
    {
        return new Content(view: 'emails.project-invoice', with: [
            'project' => $this->project,
            'kind' => $this->kind,
            'reminder' => $this->reminder,
        ]);
    }

    public function attachments(): array
    {
        $filename = ($this->kind === 'receipt' ? 'receipt-' : 'invoice-').$this->project->invoice_number.'.pdf';

        return [Attachment::fromData(fn () => $this->pdf, $filename)->withMime('application/pdf')];
    }
}
