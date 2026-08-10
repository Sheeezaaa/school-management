<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class StudentController extends Controller
{
    public function dashboard(Request $request)
    {
        return response()->json([
            'cgpa' => '3.82',
            'attendance_percentage' => '92.4%',
            'pending_assignments' => 2,
            'fee_status' => 'Paid'
        ]);
    }

    public function attendance(Request $request)
    {
        return response()->json([
            ['subject' => 'SE304 Software Architecture', 'conducted' => 24, 'attended' => 23, 'percentage' => '95.8%'],
            ['subject' => 'CS501 Distributed Systems', 'conducted' => 22, 'attended' => 20, 'percentage' => '90.9%']
        ]);
    }

    public function results(Request $request)
    {
        return response()->json([
            ['code' => 'SE304', 'name' => 'Software Architecture', 'credits' => 3, 'marks' => 92, 'grade' => 'A', 'gpa' => 4.0],
            ['code' => 'CS501', 'name' => 'Distributed Systems', 'credits' => 3, 'marks' => 86, 'grade' => 'A-', 'gpa' => 3.67]
        ]);
    }

    public function submitAssignment(Request $request)
    {
        $request->validate([
            'course' => 'required',
            'title' => 'required',
            'file_link' => 'required'
        ]);

        return response()->json(['message' => 'Assignment submitted successfully to portal.']);
    }
}
