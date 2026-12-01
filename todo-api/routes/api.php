<?php

use App\Http\Controllers\Api\TaskController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/tasks', [TaskController::class, 'index']); // Route ambil semua task (GET)
Route::post('/tasks', [TaskController::class, 'store']); // Route tambah task baru (POST)
Route::patch('/tasks/{task}/toggle', [TaskController::class, 'toggle']); // Route ubah status selesai ({task} = id task)
Route::delete('/tasks/{task}', [TaskController::class, 'destroy']); // Route hapus task berdasarkan id