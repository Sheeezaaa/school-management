<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = [
        'code',
        'title',
        'faculty',
        'degree',
        'duration',
        'fee',
        'eligibility',
        'featured',
        'subjects',
        'semester_plan'
    ];

    protected $casts = [
        'subjects' => 'array',
        'semester_plan' => 'array',
        'featured' => 'boolean'
    ];
}
