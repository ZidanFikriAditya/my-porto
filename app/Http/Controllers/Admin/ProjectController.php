<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(): Response
    {
        $projects = Project::orderBy('order')->orderBy('id', 'desc')->get();

        return Inertia::render('admin/projects/index', [
            'projects' => $projects,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_id' => 'nullable|string|max:255',
            'slug' => 'nullable|string|max:255|unique:projects,slug',
            'category_en' => 'required|string|max:255',
            'category_id' => 'nullable|string|max:255',
            'summary_en' => 'required|string|max:1000',
            'summary_id' => 'nullable|string|max:1000',
            'description_en' => 'nullable|string|max:10000',
            'description_id' => 'nullable|string|max:10000',
            'client' => 'nullable|string|max:255',
            'year' => 'nullable|string|max:50',
            'technologies' => 'nullable|array',
            'image_url' => 'nullable|string|max:1000',
            'live_url' => 'nullable|string|max:1000',
            'github_url' => 'nullable|string|max:1000',
            'featured' => 'boolean',
            'order' => 'integer',
        ]);

        if (empty($validated['slug'])) {
            $validated['slug'] = Str::slug($validated['title_en']).'-'.rand(100, 999);
        }

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('projects', 'public');
            $validated['image_url'] = '/storage/'.$path;
        }

        Project::create($validated);

        return back()->with('success', 'Project created successfully.');
    }

    public function update(Request $request, Project $project)
    {
        $validated = $request->validate([
            'title_en' => 'required|string|max:255',
            'title_id' => 'nullable|string|max:255',
            'slug' => 'nullable|string|max:255|unique:projects,slug,'.$project->id,
            'category_en' => 'required|string|max:255',
            'category_id' => 'nullable|string|max:255',
            'summary_en' => 'required|string|max:1000',
            'summary_id' => 'nullable|string|max:1000',
            'description_en' => 'nullable|string|max:10000',
            'description_id' => 'nullable|string|max:10000',
            'client' => 'nullable|string|max:255',
            'year' => 'nullable|string|max:50',
            'technologies' => 'nullable|array',
            'image_url' => 'nullable|string|max:1000',
            'live_url' => 'nullable|string|max:1000',
            'github_url' => 'nullable|string|max:1000',
            'featured' => 'boolean',
            'order' => 'integer',
        ]);

        if ($request->hasFile('image_file')) {
            $path = $request->file('image_file')->store('projects', 'public');
            $validated['image_url'] = '/storage/'.$path;
        }

        $project->update($validated);

        return back()->with('success', 'Project updated successfully.');
    }

    public function destroy(Project $project)
    {
        $project->delete();

        return back()->with('success', 'Project deleted successfully.');
    }
}
