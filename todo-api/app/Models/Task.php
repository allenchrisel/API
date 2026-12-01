<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Task extends Model // Class Task merepresentasikan tabel 'tasks' di database
{
    // $fillable menentukan kolom mana saja yang boleh diisi secara massal (mass assignment) lewat create()/update()
    protected $fillable = ['title', 'is_done'];
}