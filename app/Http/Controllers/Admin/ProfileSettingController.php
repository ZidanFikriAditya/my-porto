<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ProfileSetting;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileSettingController extends Controller
{
    public function edit(): Response
    {
        $profile = ProfileSetting::first() ?? ProfileSetting::create(['name' => 'Matthew Edwards']);

        return Inertia::render('admin/profile/edit', [
            'profile' => $profile,
        ]);
    }

    public function update(Request $request)
    {
        $profile = ProfileSetting::first() ?? new ProfileSetting;

        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'hero_big_text' => 'required|string|max:255',
            'hero_tagline_en' => 'required|string|max:255',
            'hero_tagline_id' => 'nullable|string|max:255',
            'badge_text' => 'nullable|string|max:50',
            'brand_title' => 'required|string|max:255',
            'logo_url' => 'nullable|string|max:500',
            'avatar_url' => 'nullable|string|max:500',
            'about_heading_en' => 'nullable|string|max:500',
            'about_heading_id' => 'nullable|string|max:500',
            'about_bio_en' => 'nullable|string|max:5000',
            'about_bio_id' => 'nullable|string|max:5000',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:50',
            'location' => 'nullable|string|max:255',
            'status_badge_en' => 'nullable|string|max:255',
            'status_badge_id' => 'nullable|string|max:255',
            'resume_url' => 'nullable|string|max:500',
            'github_url' => 'nullable|string|max:500',
            'linkedin_url' => 'nullable|string|max:500',
            'dribbble_url' => 'nullable|string|max:500',
            'twitter_url' => 'nullable|string|max:500',
            'stats' => 'nullable|array',
            'stats.*.value' => 'nullable|string|max:50',
            'stats.*.label_en' => 'nullable|string|max:255',
            'stats.*.label_id' => 'nullable|string|max:255',
        ]);

        if (isset($validated['stats']) && is_array($validated['stats'])) {
            $validated['stats'] = array_values(array_filter($validated['stats'], function ($stat) {
                return !empty($stat['value']) || !empty($stat['label_en']);
            }));
        }

        if ($request->hasFile('logo_file')) {
            $path = $request->file('logo_file')->store('logos', 'public');
            $validated['logo_url'] = '/storage/'.$path;
        }

        if ($request->hasFile('avatar_file')) {
            $path = $request->file('avatar_file')->store('avatars', 'public');
            $validated['avatar_url'] = '/storage/'.$path;
        }

        $profile->fill($validated);
        $profile->save();

        return back()->with('success', 'Profile and hero settings updated successfully.');
    }
}
