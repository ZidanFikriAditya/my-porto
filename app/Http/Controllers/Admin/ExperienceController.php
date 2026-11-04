<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ExperienceController extends Controller
{
    public function index(): Response
    {
        $experiences = Experience::orderBy('order')->orderBy('id', 'desc')->get();

        return Inertia::render('admin/experiences/index', [
            'experiences' => $experiences,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'role_en' => 'required|string|max:255',
            'role_id' => 'nullable|string|max:255',
            'employment_type_en' => 'required|string|max:100',
            'employment_type_id' => 'nullable|string|max:100',
            'location' => 'nullable|string|max:255',
            'start_date' => 'required|string|max:50',
            'end_date' => 'required|string|max:50',
            'is_current' => 'boolean',
            'description_en' => 'required|string|max:5000',
            'description_id' => 'nullable|string|max:5000',
            'technologies' => 'nullable|array',
            'order' => 'integer',
        ]);

        Experience::create($validated);

        return back()->with('success', 'Work experience created successfully.');
    }

    public function update(Request $request, Experience $experience)
    {
        $validated = $request->validate([
            'company' => 'required|string|max:255',
            'role_en' => 'required|string|max:255',
            'role_id' => 'nullable|string|max:255',
            'employment_type_en' => 'required|string|max:100',
            'employment_type_id' => 'nullable|string|max:100',
            'location' => 'nullable|string|max:255',
            'start_date' => 'required|string|max:50',
            'end_date' => 'required|string|max:50',
            'is_current' => 'boolean',
            'description_en' => 'required|string|max:5000',
            'description_id' => 'nullable|string|max:5000',
            'technologies' => 'nullable|array',
            'order' => 'integer',
        ]);

        $experience->update($validated);

        return back()->with('success', 'Work experience updated successfully.');
    }

    public function destroy(Experience $experience)
    {
        $experience->delete();

        return back()->with('success', 'Work experience deleted successfully.');
    }
}
