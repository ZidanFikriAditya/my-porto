<?php

use Laravel\Fortify\Features;

test('registration is disabled and returns 404', function () {
    $response = $this->get('/register');

    $response->assertNotFound();
});

describe('when registration feature is enabled', function () {
    beforeEach(function () {
        $this->skipUnlessFortifyHas(Features::registration());
    });

    test('registration screen can be rendered', function () {
        $response = $this->get(route('register'));

        $response->assertOk();
    });

    test('new users can register', function () {
        $response = $this->post(route('register.store'), [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => 'password',
            'password_confirmation' => 'password',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect(route('dashboard', absolute: false));
    });
});
