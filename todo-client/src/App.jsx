import { useEffect, useState } from "react"; // Mengimpor hook useEffect (efek samping/fetch data) & useState (penyimpan state/data tampilan)

const API_URL = "http://127.0.0.1:8000/api/tasks"; // Menyimpan alamat endpoint REST API Laravel dalam satu konstanta

function App() {
  const [tasks, setTasks] = useState([]); // State untuk menyimpan daftar task dari API (awalnya array kosong [])
  const [title, setTitle] = useState(""); // State untuk menyimpan ketikan user di kolom input (awalnya string kosong "")
  const [loading, setLoading] = useState(true); // State penanda apakah data sedang dimuat (awalnya true)

  // Fungsi asynchronous untuk mengambil data task dari Laravel (GET)
  const fetchTasks = async () => {
    try {
      setLoading(true); // Menyalakan indikator loading sebelum request dimulai
      const response = await fetch(API_URL); // Mengirim HTTP GET request ke API Laravel dan menunggu hasilnya
      const result = await response.json(); // Mengubah respon mentah menjadi objek JavaScript dari format JSON
      setTasks(result.data || []); // Menyimpan isi array result.data ke state tasks (fallback [] jika kosong)
    } catch (error) {
      console.error("Gagal mengambil data:", error); // Menampilkan error di console browser jika request gagal
    } finally {
      setLoading(false); // Mematikan indikator loading baik request berhasil maupun gagal
    }
  };

  // useEffect dengan array kosong [] akan menjalankan fetchTasks() sekali saat komponen pertama kali muncul
  useEffect(() => {
    fetchTasks(); // Memanggil fungsi pengambil data saat halaman dibuka
  }, []);

  // Fungsi yang dijalankan saat form disubmit untuk menambah task baru (POST)
  const handleAddTask = async (e) => {
    e.preventDefault(); // Mencegah browser me-refresh halaman secara otomatis saat form disubmit

    if (!title.trim()) return; // Jika input kosong atau hanya spasi, hentikan fungsi lebih awal

    try {
      const response = await fetch(API_URL, { // Mengirim HTTP POST request ke API Laravel
        method: "POST", // Menentukan metode HTTP adalah POST (untuk mengirim/membuat data baru)
        headers: {
          "Content-Type": "application/json", // Memberi tahu Laravel bahwa body yang dikirim berbentuk JSON
          Accept: "application/json", // Meminta Laravel membalas dengan format JSON (penting agar error validasi jadi JSON)
        },
        body: JSON.stringify({ title }), // Mengubah objek { title: ... } menjadi teks JSON untuk dikirim ke server
      });

      if (response.ok) { // Mengecek apakah status respon berada di rentang sukses (seperti 200 atau 201)
        setTitle(""); // Mengosongkan kembali kolom input setelah berhasil disimpan
        fetchTasks(); // Mengambil ulang daftar task terbaru agar item baru langsung muncul di layar
      }
    } catch (error) {
      console.error("Gagal menambah task:", error); // Mencatat error di console jika proses POST gagal
    }
  };
// Mengubah status selesai/belum selesai task (PATCH /api/tasks/{id}/toggle)
  const handleToggleTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}/toggle`, { // Template literal memasukkan id ke URL
        method: "PATCH", // Metode HTTP untuk memperbarui sebagian data (status is_done)
        headers: {
          Accept: "application/json", // Meminta balasan JSON
        },
      });

      if (response.ok) { // Jika update di database berhasil
        fetchTasks(); // Segarkan daftar task agar tampilan centang/coret ikut berubah
      }
    } catch (error) {
      console.error("Gagal mengubah status task:", error); // Log error jika gagal PATCH
    }
  };

  // Menghapus task dari database (DELETE /api/tasks/{id})
  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, { // Mengarah ke /api/tasks/{id}
        method: "DELETE", // Metode HTTP untuk menghapus data
        headers: {
          Accept: "application/json", // Meminta balasan JSON
        },
      });

      if (response.ok) { // Jika data berhasil dihapus dari database
        fetchTasks(); // Segarkan daftar task agar item terhapus dari layar
      }
    } catch (error) {
      console.error("Gagal menghapus task:", error); // Log error jika gagal DELETE
    }
  };

  return (
    <div style={{ maxWidth: "480px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>Simple Task API + React</h1>

      {/* Form tambah task */}
      <form onSubmit={handleAddTask} style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Tulis tugas baru..."
          value={title} // Nilai input dikontrol oleh state 'title'
          onChange={(e) => setTitle(e.target.value)} // Update state 'title' setiap ada ketikan
          style={{ flex: 1, padding: "8px" }}
        />
        <button type="submit" style={{ padding: "8px 14px" }}>
          Tambah
        </button>
      </form>

      {/* Daftar task */}
      {loading ? (
        <p>Memuat data...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
          {tasks.map((task) => (
            <li
              key={task.id} // Key unik wajib ada pada elemen hasil .map() di React
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "10px",
              }}
            >
              {/* Bungkus checkbox dan judul di dalam label agar teks juga bisa diklik */}
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={Boolean(task.is_done)} // Mengubah 0/1 dari database/JSON menjadi boolean true/false
                  onChange={() => handleToggleTask(task.id)} // Panggil fungsi toggle saat checkbox dicentang/lepas
                />
                {/* Jika task.is_done bernilai true, beri garis coret (line-through) */}
                <span style={{ textDecoration: task.is_done ? "line-through" : "none" }}>
                  {task.title}
                </span>
              </label>

              {/* Tombol hapus task */}
              <button
                type="button" // type="button" agar tidak dianggap sebagai tombol submit form
                onClick={() => handleDeleteTask(task.id)} // Panggil fungsi hapus dengan membawa task.id
                style={{ padding: "4px 10px" }}
              >
                Hapus
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
//   return ( // Bagian JSX yang menentukan tampilan (UI) di browser
//     <div style={{ maxWidth: "480px", margin: "40px auto", fontFamily: "sans-serif" }}>
//       <h1>Simple Task API + React</h1>

//       {/* Form untuk menambah task baru */}
//       <form onSubmit={handleAddTask} style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
//         <input
//           type="text" // Jenis input berupa teks biasa
//           placeholder="Tulis tugas baru..." // Teks bantuan saat input masih kosong
//           value={title} // Nilai input terikat dengan state 'title' (controlled component)
//           onChange={(e) => setTitle(e.target.value)} // Setiap kali mengetik, state 'title' ikut diperbarui
//           style={{ flex: 1, padding: "8px" }}
//         />
//         <button type="submit" style={{ padding: "8px 14px" }}>
//           Tambah
//         </button>
//       </form>

//       {/* Menampilkan pesan 'Memuat...' saat loading true, atau daftar task jika sudah selesai */}
//       {loading ? (
//         <p>Memuat data...</p>
//       ) : (
//         <ul>
//           {/* Melakukan looping (map) setiap item di array 'tasks' menjadi elemen <li> */}
//           {tasks.map((task) => (
//             <li key={task.id}> {/* 'key' unik wajib ada di React saat me-render daftar (list) */}
//               {task.title}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }


export default App; // Mengekspor komponen App agar bisa dipakai di main.jsx