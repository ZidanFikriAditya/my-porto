<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Education;
use App\Models\Experience;
use App\Models\Inquiry;
use App\Models\Project;
use App\Models\Skill;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $stats = [
            'projects_count' => Project::count(),
            'experiences_count' => Experience::count(),
            'educations_count' => Education::count(),
            'skills_count' => Skill::count(),
            'unread_inquiries' => Inquiry::where('is_read', false)->count(),
            'total_inquiries' => Inquiry::count(),
        ];

        $recentInquiries = Inquiry::latest()->take(5)->get();
        $recentProjects = Project::orderBy('order')->take(5)->get();

        return Inertia::render('dashboard', [
            'stats' => $stats,
            'recentInquiries' => $recentInquiries,
            'recentProjects' => $recentProjects,
        ]);
    }
}
