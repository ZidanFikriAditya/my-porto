<?php

use App\Models\User;

test('portfolio landing page can be rendered', function () {
    $response = $this->get('/');

    $response->assertStatus(200);
});

test('visitors can submit an inquiry', function () {
    $response = $this->post('/inquiries', [
        'name' => 'John Client',
        'email' => 'client@company.com',
        'service' => 'Full-Stack Web Development',
        'budget' => '$3,000 - $7,000',
        'message' => 'We need an interactive animated portfolio built with Laravel and Inertia.',
    ]);

    $response->assertSessionHasNoErrors();
    $this->assertDatabaseHas('inquiries', [
        'email' => 'client@company.com',
    ]);
});

test('admin can access portfolio dashboard', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get('/admin/dashboard');

    $response->assertStatus(200);
});

test('admin can update profile and hero settings', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/admin/profile', [
        'name' => 'Zidan | ZIDEV',
        'hero_big_text' => 'ZIDEV',
        'hero_tagline_en' => 'Full-Stack Developer',
        'hero_tagline_id' => 'Pengembang Full-Stack',
        'badge_text' => 'ZI',
        'brand_title' => 'ZIDEV',
        'email' => 'contact@zidev.dev',
    ]);

    $response->assertSessionHasNoErrors();
    $this->assertDatabaseHas('profile_settings', [
        'hero_big_text' => 'ZIDEV',
        'brand_title' => 'ZIDEV',
    ]);
});
