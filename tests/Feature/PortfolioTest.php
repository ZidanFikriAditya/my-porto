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
        'stats' => [
            ['value' => '8+', 'label_en' => 'Years Experience', 'label_id' => 'Tahun Pengalaman'],
            ['value' => '50+', 'label_en' => 'Completed Projects', 'label_id' => 'Proyek Selesai'],
        ],
    ]);

    $response->assertSessionHasNoErrors();
    $this->assertDatabaseHas('profile_settings', [
        'hero_big_text' => 'ZIDEV',
        'brand_title' => 'ZIDEV',
    ]);
    $profile = \App\Models\ProfileSetting::first();
    expect($profile->stats[0]['value'])->toBe('8+');
    expect($profile->stats[0]['label_en'])->toBe('Years Experience');
});

test('admin can access seo settings page', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->get('/admin/seo');

    $response->assertStatus(200);
});

test('admin can update seo and social settings', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/admin/seo', [
        'meta_title' => 'ZIDEV | Custom Web Dev',
        'meta_description' => 'Custom Web Dev by Zidan',
        'meta_keywords' => 'laravel, react, gsap',
        'author' => 'ZIDEV',
        'robots' => 'index, follow',
        'twitter_card' => 'summary_large_image',
    ]);

    $response->assertSessionHasNoErrors();
    $this->assertDatabaseHas('seo_settings', [
        'meta_title' => 'ZIDEV | Custom Web Dev',
        'author' => 'ZIDEV',
    ]);
});
