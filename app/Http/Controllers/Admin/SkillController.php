<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SkillController extends Controller
{
    public function index(): Response
    {
        $skills = Skill::orderBy('order')->orderBy('id', 'asc')->get();

        return Inertia::render('admin/skills/index', [
            'skills' => $skills,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category_en' => 'required|string|max:255',
            'category_id' => 'nullable|string|max:255',
            'proficiency' => 'required|integer|min:1|max:100',
            'icon' => 'nullable|string|max:100',
            'featured' => 'boolean',
            'order' => 'integer',
        ]);

        Skill::create($validated);

        return back()->with('success', 'Skill created successfully.');
    }

    public function update(Request $request, Skill $skill)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'category_en' => 'required|string|max:255',
            'category_id' => 'nullable|string|max:255',
            'proficiency' => 'required|integer|min:1|max:100',
            'icon' => 'nullable|string|max:100',
            'featured' => 'boolean',
            'order' => 'integer',
        ]);

        $skill->update($validated);

        return back()->with('success', 'Skill updated successfully.');
    }

    public function destroy(Skill $skill)
    {
        $skill->delete();

        return back()->with('success', 'Skill deleted successfully.');
    }
}
