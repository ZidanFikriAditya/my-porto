<?php

use Inertia\Testing\AssertableInertia as Assert;

test('visiting an unknown route renders custom 404 inertia error page', function () {
    $response = $this->get('/non-existent-page-url');

    $response->assertStatus(404);
    $response->assertInertia(fn (Assert $page) => $page
        ->component('error')
        ->where('status', 404)
    );
});
