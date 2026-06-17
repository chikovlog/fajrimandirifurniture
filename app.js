// ==========================================
// PUSAT DATA & VARIABEL GLOBAL
// ==========================================
let namaAplikasi = "Project Baru King";
let versi = "1.0.0";

// ==========================================
// INISIALISASI (Dijalankan saat halaman pertama kali dibuka)
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log(`${namaAplikasi} v${versi} Siap Mengudara! 🚀`);
    
    // Taruh fungsi yang ingin otomatis jalan di sini
    // contoh: loadDataDariDatabase();
});

// ==========================================
// FUNGSI-FUNGSI LOGIKA APLIKASI
// ==========================================

// Fungsi test untuk memastikan JS tersambung ke HTML
function sapaKing() {
    // Memanggil pop-up cantik dari SweetAlert
    Swal.fire({
        title: 'WOYAAAHHH!',
        text: 'Mesin JavaScript berhasil menyala, King!',
        icon: 'success',
        confirmButtonText: 'Gaspol',
        confirmButtonColor: '#2563eb' // Warna biru tailwind
    });
}