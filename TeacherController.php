<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function myClasses()
    {
        return response()->json([
            ['code' => 'SE304', 'name' => 'Software Architecture', 'section' => 'Sec A', 'students' => 45],
            ['code' => 'CS501', 'name' => 'Distributed Systems', 'section' => 'Sec B', 'students' => 50]
        ]);
    }

    public function uploadAttendance(Request $request)
    {
        $request->validate([
            'course' => 'required',
            'date' => 'required',
            'records' => 'required|array'
        ]);

        return response()->json(['message' => 'Attendance recorded successfully.']);
    }

    public function uploadAssignment(Request $request)
    {
        $request->validate([
            'course' => 'required',
            'title' => 'required',
            'link' => 'required'
        ]);

        return response()->json(['message' => 'Assignment published to student portal.']);
    }

    public function uploadResult(Request $request)
    {
        $request->validate([
            'student_name' => 'required',
            'course_code' => 'required',
            'marks' => 'required|numeric'
        ]);

        return response()->json(['message' => 'Result published successfully.']);
    }
}
