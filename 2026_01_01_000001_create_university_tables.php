<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Users Table
        Schema::create('users', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->string('password');
            $table->enum('role', ['student', 'teacher', 'admin'])->default('student');
            $table->string('reg_number')->nullable();
            $table->decimal('cgpa', 3, 2)->nullable();
            $table->timestamps();
        });

        // Courses Table
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('code')->unique();
            $table->string('title');
            $table->string('faculty');
            $table->string('degree');
            $table->string('duration');
            $table->string('fee');
            $table->text('eligibility');
            $table->boolean('featured')->default(false);
            $table->json('subjects')->nullable();
            $table->json('semester_plan')->nullable();
            $table->timestamps();
        });

        // Admissions Table
        Schema::create('admissions', function (Blueprint $table) {
            $table->id();
            $table->string('applicant_name');
            $table->string('email');
            $table->string('phone');
            $table->string('degree_applied');
            $table->string('qualification');
            $table->string('status')->default('Pending Review');
            $table->timestamps();
        });

        // Events Table
        Schema::create('events', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->string('category');
            $table->string('event_date');
            $table->string('venue');
            $table->text('description');
            $table->integer('registered_count')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('events');
        Schema::dropIfExists('admissions');
        Schema::dropIfExists('courses');
        Schema::dropIfExists('users');
    }
};
