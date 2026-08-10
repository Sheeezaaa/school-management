<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Course;
use App\Models\Event;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Seed Users
        User::create([
            'name' => 'Muhammad Ali',
            'email' => 'student@apex.edu',
            'password' => Hash::make('password123'),
            'role' => 'student',
            'reg_number' => 'ST-2024-8921',
            'cgpa' => 3.82
        ]);

        User::create([
            'name' => 'Dr. Marcus Brody',
            'email' => 'teacher@apex.edu',
            'password' => Hash::make('password123'),
            'role' => 'teacher',
            'reg_number' => 'EMP-102'
        ]);

        User::create([
            'name' => 'Super Administrator',
            'email' => 'admin@apex.edu',
            'password' => Hash::make('password123'),
            'role' => 'admin',
            'reg_number' => 'ADM-001'
        ]);

        // Seed Courses
        Course::create([
            'code' => 'SE-301',
            'title' => 'BS Software Engineering',
            'faculty' => 'Computing',
            'degree' => 'Undergraduate',
            'duration' => '4 Years (8 Semesters)',
            'fee' => 'PKR 125,000 / Semester',
            'eligibility' => 'Minimum 50% in FSc Pre-Engineering / ICS / A-Levels.',
            'featured' => true,
            'subjects' => ['Software Architecture', 'DevOps & Cloud', 'Web Engineering'],
            'semester_plan' => ['Sem 1-4: Core SE', 'Sem 5-8: Capstone Project']
        ]);

        // Seed Events
        Event::create([
            'title' => 'Annual Sports Week 2026',
            'category' => 'Sports Week',
            'event_date' => 'Aug 20 - Aug 25, 2026',
            'venue' => 'Olympic Sports Grounds & Arena',
            'description' => 'Inter-departmental Cricket, Football, and Swimming tournaments.',
            'registered_count' => 340
        ]);
    }
}
