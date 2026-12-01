<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Task;
use Illuminate\Http\Request;

class TaskController extends Controller // Mendefinisikan class TaskController
{
    // Endpoint GET /api/tasks -> mengambil seluruh daftar task
    public function index()
    {
        $tasks = Task::latest()->get(); // Mengambil semua baris data dari tabel tasks, diurutkan dari yang terbaru

        return response()->json([ // Mengembalikan respon berbentuk JSON ke peminta API (React)
            'status' => 'success', // Penanda bahwa request berhasil
            'data' => $tasks, // Memasukkan array/koleksi data tasks ke dalam key 'data'
        ], 200); // HTTP status code 200 artinya OK (berhasil)
    }

    // Endpoint POST /api/tasks -> menyimpan task baru ke database
    public function store(Request $request)
    {
        // Memvalidasi data masuk: 'title' wajib ada, bertipe string, dan maksimal 255 karakter
        $validated = $request->validate([
            'title' => 'required|string|max:255',
        ]);

        // Menyimpan data baru ke database menggunakan data yang sudah lolos validasi
        $task = Task::create([
            'title' => $validated['title'], // Mengisi kolom title dari input user
            'is_done' => false, // Set status awal selalu false (belum selesai)
        ]);

        return response()->json([ // Mengirim respon JSON bahwa data baru berhasil dibuat
            'status' => 'success', // Status respon berhasil
            'message' => 'Task berhasil ditambahkan', // Pesan informasi tambahan
            'data' => $task, // Mengembalikan data task yang baru saja tersimpan
        ], 201); // HTTP status code 201 artinya Created (data baru berhasil dibuat)
    }
    // Endpoint PATCH /api/tasks/{id}/toggle -> mengubah status selesai/belum selesai
    public function toggle(Task $task) // Route Model Binding: Laravel otomatis cari Task berdasarkan {id} di URL (404 jika tidak ada)
    {
        $task->update([ // Memperbarui kolom pada baris task yang ditemukan
            'is_done' => ! $task->is_done, // Tanda '!' membalik nilai boolean: true jadi false, false jadi true
        ]);

        return response()->json([ // Mengirim balasan JSON terbaru
            'status' => 'success', // Menandakan update berhasil
            'message' => 'Status task berhasil diubah', // Pesan status
            'data' => $task->fresh(), // Mengambil data terbaru dari database setelah di-update
        ], 200); // Status 200 = OK
    }

    // Endpoint DELETE /api/tasks/{id} -> menghapus task dari database
    public function destroy(Task $task) // Laravel otomatis mencari Task dengan id sesuai URL
    {
        $task->delete(); // Menghapus baris data task tersebut secara permanen dari database

        return response()->json([ // Mengirim balasan JSON konfirmasi hapus
            'status' => 'success', // Menandakan penghapusan berhasil
            'message' => 'Task berhasil dihapus', // Pesan status
        ], 200); // Status 200 = OK
    }
}