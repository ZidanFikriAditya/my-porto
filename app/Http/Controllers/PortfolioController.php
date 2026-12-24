<?php

namespace App\Http\Controllers;

use App\Models\Education;
use App\Models\Experience;
use App\Models\Inquiry;
use App\Models\ProfileSetting;
use App\Models\Project;
use App\Models\SeoSetting;
use App\Models\Skill;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PortfolioController extends Controller
{
    /**
     * Display the main interactive portfolio.
     */
    public function index(): Response
    {
        $profile = ProfileSetting::first() ?? new ProfileSetting;
        $seo = SeoSetting::first() ?? new SeoSetting;
        $projects = Project::query()
            ->select(['id', 'title_en', 'title_id', 'slug', 'category_en', 'category_id', 'summary_en', 'summary_id', 'description_en', 'description_id', 'client', 'year', 'technologies', 'image_url', 'live_url', 'github_url', 'featured', 'order', 'created_at', 'updated_at'])
            ->orderBy('order')->orderBy('id', 'desc')->get();
        $experiences = Experience::orderBy('order')->orderBy('id', 'desc')->get();
        $educations = Education::orderBy('order')->orderBy('id', 'desc')->get();
        $skills = Skill::orderBy('order')->orderBy('id', 'asc')->get();

        return Inertia::render('welcome', [
            'profile' => $profile,
            'seo' => $seo,
            'projects' => $projects,
            'experiences' => $experiences,
            'educations' => $educations,
            'skills' => $skills,
        ]);
    }

    /**
     * Submit an inquiry / contact message.
     */
    public function storeInquiry(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'subject' => 'nullable|string|max:255',
            'service' => 'nullable|string|max:255',
            'budget' => 'nullable|string|max:255',
            'message' => 'required|string|max:5000',
        ]);

        Inquiry::create($validated);

        return back()->with('success', 'Your message has been sent successfully! Matthew will get back to you shortly.');
    }
}
