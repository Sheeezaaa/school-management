<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Admission extends Model
{
    use HasFactory;

    protected $fillable = [
        'applicant_name',
        'email',
        'phone',
        'degree_applied',
        'qualification',
        'status' // 'Pending Review', 'Approved', 'Rejected'
    ];
}
