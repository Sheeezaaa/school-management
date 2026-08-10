<?php

namespace App\Http\Controllers;

use App\Models\Admission;
use Illuminate\Http\Request;

class AdmissionController extends Controller
{
    public function index()
    {
        return response()->json(Admission::latest()->get());
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'applicant_name' => 'required',
            'email' => 'required|email',
            'phone' => 'required',
            'degree_applied' => 'required',
            'qualification' => 'required'
        ]);

        $admission = Admission::create(array_merge($validated, ['status' => 'Pending Review']));
        return response()->json([
            'message' => 'Online application submitted successfully.',
            'application' => $admission
        ], 201);
    }

    public function approve($id)
    {
        $admission = Admission::findOrFail($id);
        $admission->update(['status' => 'Approved']);

        return response()->json([
            'message' => 'Admission application approved successfully.',
            'application' => $admission
        ]);
    }
}
