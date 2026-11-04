<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SeoSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SeoSettingController extends Controller
{
    public function edit(): Response
    {
        $seo = SeoSetting::first() ?? SeoSetting::create([
            'meta_title' => 'ZIDEV | Website Development',
            'meta_description' => 'Official portfolio of Zulfan (ZIDEV).',
            'author' => 'Zulfan | ZIDEV',
        ]);

        return Inertia::render('admin/seo/index', [
            'seo' => $seo,
        ]);
    }

    public function update(Request $request)
    {
        $seo = SeoSetting::first() ?? new SeoSetting;

        $validated = $request->validate([
            'meta_title' => 'required|string|max:255',
            'meta_description' => 'nullable|string|max:1000',
            'meta_keywords' => 'nullable|string|max:1000',
            'author' => 'nullable|string|max:255',
            'canonical_url' => 'nullable|string|max:500',
            'robots' => 'nullable|string|max:100',
            'og_title' => 'nullable|string|max:255',
            'og_description' => 'nullable|string|max:1000',
            'og_image_url' => 'nullable|string|max:500',
            'favicon_url' => 'nullable|string|max:500',
            'twitter_card' => 'nullable|string|max:100',
            'twitter_handle' => 'nullable|string|max:100',
            'google_site_verification' => 'nullable|string|max:255',
            'google_analytics_id' => 'nullable|string|max:100',
        ]);

        // Upload custom Open Graph share image
        if ($request->hasFile('og_image_file')) {
            $path = $request->file('og_image_file')->store('seo', 'public');
            $validated['og_image_url'] = '/storage/'.$path;
        }

        // Upload custom Favicon
        if ($request->hasFile('favicon_file')) {
            $path = $request->file('favicon_file')->store('seo', 'public');
            $validated['favicon_url'] = '/storage/'.$path;

            // Also copy to public/favicon.ico so native browser requests see it
            $storedFile = storage_path('app/public/'.$path);
            if (file_exists($storedFile)) {
                @copy($storedFile, public_path('favicon.ico'));
                @copy($storedFile, public_path('favicon.png'));
            }
        }

        $seo->fill($validated);
        $seo->save();

        return back()->with('success', 'SEO and Open Graph settings updated successfully.');
    }
}
