<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Education;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class EducationController extends Controller
{
    public function index(): Response
    {
        $educations = Education::orderBy('order')->orderBy('id', 'desc')->get();

        return Inertia::render('admin/educations/index', [
            'educations' => $educations,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'institution' => 'required|string|max:255',
            'degree_en' => 'required|string|max:255',
            'degree_id' => 'nullable|string|max:255',
            'field_of_study_en' => 'required|string|max:255',
            'field_of_study_id' => 'nullable|string|max:255',
            'start_year' => 'required|string|max:50',
            'end_year' => 'required|string|max:50',
            'grade' => 'nullable|string|max:100',
            'description_en' => 'nullable|string|max:5000',
            'description_id' => 'nullable|string|max:5000',
            'order' => 'integer',
        ]);

        Education::create($validated);

        return back()->with('success', 'Education record created successfully.');
    }

    public function update(Request $request, Education $education)
    {
        $validated = $request->validate([
            'institution' => 'required|string|max:255',
            'degree_en' => 'required|string|max:255',
            'degree_id' => 'nullable|string|max:255',
            'field_of_study_en' => 'required|string|max:255',
            'field_of_study_id' => 'nullable|string|max:255',
            'start_year' => 'required|string|max:50',
            'end_year' => 'required|string|max:50',
            'grade' => 'nullable|string|max:100',
            'description_en' => 'nullable|string|max:5000',
            'description_id' => 'nullable|string|max:5000',
            'order' => 'integer',
        ]);

        $education->update($validated);

        return back()->with('success', 'Education record updated successfully.');
    }

    public function destroy(Education $education)
    {
        $education->delete();

        return back()->with('success', 'Education record deleted successfully.');
    }
}
