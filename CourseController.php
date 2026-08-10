<?php

namespace App\Http\Controllers;

use App\Models\Course;
use Illuminate\Http\Request;

class CourseController extends Controller
{
    public function index(Request $request)
    {
        $query = Course::query();
        if ($request->has('faculty') && $request->faculty !== 'all') {
            $query->where('faculty', $request->faculty);
        }
        if ($request->has('search')) {
            $query->where('title', 'like', '%' . $request->search . '%');
        }
        return response()->json($query->get());
    }

    public function show($id)
    {
        $course = Course::findOrFail($id);
        return response()->json($course);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'code' => 'required|unique:courses',
            'title' => 'required',
            'faculty' => 'required',
            'degree' => 'required',
            'duration' => 'required',
            'fee' => 'required',
            'eligibility' => 'required'
        ]);

        $course = Course::create($validated);
        return response()->json($course, 201);
    }
}
