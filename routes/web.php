<?php

use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EducationController;
use App\Http\Controllers\Admin\ExperienceController;
use App\Http\Controllers\Admin\InquiryController;
use App\Http\Controllers\Admin\ProfileSettingController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\ProjectBillingController;
use App\Http\Controllers\Admin\PaymentMethodController;
use App\Http\Controllers\Admin\SeoSettingController;
use App\Http\Controllers\Admin\SkillController;
use App\Http\Controllers\PortfolioController;
use Illuminate\Support\Facades\Route;

// Public Portfolio
Route::get('/', [PortfolioController::class, 'index'])->name('home');
Route::post('/inquiries', [PortfolioController::class, 'storeInquiry'])->name('inquiries.store');

// Admin Panel (Protected)
Route::middleware(['auth', 'verified'])->prefix('admin')->name('admin.')->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    // Profile & Hero Settings
    Route::get('/profile', [ProfileSettingController::class, 'edit'])->name('profile.edit');
    Route::post('/profile', [ProfileSettingController::class, 'update'])->name('profile.update');

    // SEO & Social Share Settings
    Route::get('/seo', [SeoSettingController::class, 'edit'])->name('seo.edit');
    Route::post('/seo', [SeoSettingController::class, 'update'])->name('seo.update');

    // Projects CRUD
    Route::get('/projects', [ProjectController::class, 'index'])->name('projects.index');
    Route::post('/projects', [ProjectController::class, 'store'])->name('projects.store');
    Route::post('/projects/{project}', [ProjectController::class, 'update'])->name('projects.update');
    Route::delete('/projects/{project}', [ProjectController::class, 'destroy'])->name('projects.destroy');
    Route::get('/projects/{project}/billing', [ProjectBillingController::class, 'edit'])->name('projects.billing.edit');
    Route::put('/projects/{project}/billing', [ProjectBillingController::class, 'update'])->name('projects.billing.update');
    Route::get('/projects/{project}/billing/pdf', [ProjectBillingController::class, 'download'])->name('projects.billing.pdf');
    Route::get('/projects/{project}/billing/history/{history}/pdf', [ProjectBillingController::class, 'downloadHistory'])->name('projects.billing.history.pdf');
    Route::post('/projects/{project}/billing/send', [ProjectBillingController::class, 'send'])->name('projects.billing.send');
    Route::post('/projects/{project}/billing/paid', [ProjectBillingController::class, 'markPaid'])->name('projects.billing.paid');
    Route::get('/payment-methods', [PaymentMethodController::class, 'index'])->name('payment-methods.index');
    Route::post('/payment-methods', [PaymentMethodController::class, 'store'])->name('payment-methods.store');
    Route::put('/payment-methods/{paymentMethod}', [PaymentMethodController::class, 'update'])->name('payment-methods.update');
    Route::delete('/payment-methods/{paymentMethod}', [PaymentMethodController::class, 'destroy'])->name('payment-methods.destroy');

    // Experiences CRUD
    Route::get('/experiences', [ExperienceController::class, 'index'])->name('experiences.index');
    Route::post('/experiences', [ExperienceController::class, 'store'])->name('experiences.store');
    Route::put('/experiences/{experience}', [ExperienceController::class, 'update'])->name('experiences.update');
    Route::delete('/experiences/{experience}', [ExperienceController::class, 'destroy'])->name('experiences.destroy');

    // Educations CRUD
    Route::get('/educations', [EducationController::class, 'index'])->name('educations.index');
    Route::post('/educations', [EducationController::class, 'store'])->name('educations.store');
    Route::put('/educations/{education}', [EducationController::class, 'update'])->name('educations.update');
    Route::delete('/educations/{education}', [EducationController::class, 'destroy'])->name('educations.destroy');

    // Skills CRUD
    Route::get('/skills', [SkillController::class, 'index'])->name('skills.index');
    Route::post('/skills', [SkillController::class, 'store'])->name('skills.store');
    Route::put('/skills/{skill}', [SkillController::class, 'update'])->name('skills.update');
    Route::delete('/skills/{skill}', [SkillController::class, 'destroy'])->name('skills.destroy');

    // Inquiries
    Route::get('/inquiries', [InquiryController::class, 'index'])->name('inquiries.index');
    Route::post('/inquiries/{inquiry}/read', [InquiryController::class, 'markAsRead'])->name('inquiries.read');
    Route::delete('/inquiries/{inquiry}', [InquiryController::class, 'destroy'])->name('inquiries.destroy');
});

// Alias /dashboard for standard Fortify redirection
Route::middleware(['auth', 'verified'])->get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

require __DIR__.'/settings.php';
