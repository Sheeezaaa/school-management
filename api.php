<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\AdmissionController;
use App\Http\Controllers\StudentController;
use App\Http\Controllers\TeacherController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\EventController;
use App\Http\Controllers\GalleryController;

/*
|--------------------------------------------------------------------------
| API Routes - Apex Horizon University Backend
|--------------------------------------------------------------------------
*/

// Public API Routes
Route::post('/login', [AuthController::class, 'login']);
Route::get('/courses', [CourseController::class, 'index']);
Route::get('/courses/{id}', [CourseController::class, 'show']);
Route::get('/events', [EventController::class, 'index']);
Route::get('/gallery', [GalleryController::class, 'index']);
Route::post('/admissions/apply', [AdmissionController::class, 'store']);

// Protected Role Routes (Requires Sanctum Token)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user-profile', [AuthController::class, 'profile']);

    // Student Routes
    Route::prefix('student')->group(function () {
        Route::get('/dashboard', [StudentController::class, 'dashboard']);
        Route::get('/courses', [StudentController::class, 'myCourses']);
        Route::get('/attendance', [StudentController::class, 'attendance']);
        Route::get('/results', [StudentController::class, 'results']);
        Route::post('/assignments/submit', [StudentController::class, 'submitAssignment']);
    });

    // Teacher Routes
    Route::prefix('teacher')->group(function () {
        Route::get('/classes', [TeacherController::class, 'myClasses']);
        Route::post('/attendance', [TeacherController::class, 'uploadAttendance']);
        Route::post('/assignments', [TeacherController::class, 'uploadAssignment']);
        Route::post('/results', [TeacherController::class, 'uploadResult']);
        Route::post('/events', [EventController::class, 'store']);
    });

    // Admin Routes
    Route::prefix('admin')->group(function () {
        Route::get('/stats', [AdminController::class, 'stats']);
        Route::get('/admissions', [AdmissionController::class, 'index']);
        Route::post('/admissions/{id}/approve', [AdmissionController::class, 'approve']);
        Route::apiResource('/courses', CourseController::class)->except(['index', 'show']);
    });
});
