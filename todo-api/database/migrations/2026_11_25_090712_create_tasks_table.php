<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration // Mendefinisikan class migrasi anonim yang mewarisi Migration
{
    public function up(): void // Method yang dijalankan saat migrasi dieksekusi (membuat tabel)
    {
        Schema::create('tasks', function (Blueprint $table) { // Membuat tabel bernama 'tasks'
            $table->id(); // Membuat kolom 'id' auto-increment (primary key) sebagai identitas unik tiap data
            $table->string('title'); // Membuat kolom teks pendek bernama 'title' untuk judul tugas
            $table->boolean('is_done')->default(false); // Membuat kolom boolean 'is_done', nilai awalnya false (belum selesai)
            $table->timestamps(); // Membuat kolom 'created_at' dan 'updated_at' otomatis untuk mencatat waktu
        });
    }

    public function down(): void // Method yang dijalankan jika migrasi di-rollback (membatalkan perubahan)
    {
        Schema::dropIfExists('tasks'); // Menghapus tabel 'tasks' jika ada
    }
};