function kirimWA() {
    // Ambil data dari input
    const nama = document.getElementById('nama').value;
    const kendaraan = document.getElementById('kendaraan').value;
    const plat = document.getElementById('plat').value;
    const keluhan = document.getElementById('keluhan').value;

    // Validasi sederhana
    if (nama === "" || kendaraan === "" || plat === "" || keluhan === "") {
        alert("Mohon lengkapi semua kolom!");
        return;
    }

    // Nomor WA (gunakan format internasional tanpa tanda + atau spasi)
    const nomorWA = "6283891897856";

    // Format pesan
    const pesan = `Halo Bengkel Pro, saya ingin order perbaikan:%0A%0A` +
                  `*Nama:* ${nama}%0A` +
                  `*Kendaraan:* ${kendaraan}%0A` +
                  `*Plat Nomor:* ${plat}%0A` +
                  `*Keluhan:* ${keluhan}`;

    // Link WhatsApp API
    const url = `https://wa.me/${085332026276}?text=${pesan}`;

    // Buka di tab baru
    window.open(url, '_blank');
}

function kirimWA() {
    // 1. Ambil data dari input
    const nama = document.getElementById('nama').value;
    const kendaraan = document.getElementById('kendaraan').value;
    const plat = document.getElementById('plat').value;
    const keluhan = document.getElementById('keluhan').value;
    const tanggal = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

    // 2. Validasi
    if (nama === "" || kendaraan === "" || plat === "" || keluhan === "") {
        alert("Mohon lengkapi semua kolom!");
        return;
    }

    // 3. LOGIKA LOCALSTORAGE (Simpan Data)
    const orderBaru = {
        nama: nama,
        kendaraan: kendaraan,
        plat: plat,
        keluhan: keluhan,
        tanggal: tanggal,
        biaya: "Menunggu pengecekan" // Default biaya awal
    };

    // Ambil data lama dari localStorage (jika ada), atau buat array kosong jika belum ada
    let daftarRiwayat = JSON.parse(localStorage.getItem('riwayatOrder')) || [];
    
    // Tambahkan order baru ke dalam daftar
    daftarRiwayat.push(orderBaru);
    
    // Simpan kembali ke localStorage
    localStorage.setItem('riwayatOrder', JSON.stringify(daftarRiwayat));

    // 4. Proses Kirim WA (seperti sebelumnya)
    const nomorWA = "6283891897856";
    const pesan = `Halo Bengkel Pro, saya ingin order perbaikan:%0A%0A` +
                  `*Nama:* ${nama}%0A` +
                  `*Kendaraan:* ${kendaraan}%0A` +
                  `*Plat Nomor:* ${plat}%0A` +
                  `*Keluhan:* ${keluhan}`;

    const url = `https://wa.me/${nomorWA}?text=${pesan}`;
    window.open(url, '_blank');
}

// Fungsi untuk memuat data di halaman riwayat.html
function muatRiwayat() {
    const historyList = document.querySelector('.history-list');
    const emptyMessage = document.getElementById('emptyMessage');
    
    // Jika bukan di halaman riwayat, hentikan fungsi
    if (!historyList) return;

    // Ambil data dari localStorage
    let daftarRiwayat = JSON.parse(localStorage.getItem('riwayatOrder')) || [];

    if (daftarRiwayat.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }

    // Bersihkan konten lama (jika ada)
    historyList.innerHTML = "";

    // Tampilkan setiap data dari array (Urutan terbaru di atas)
    daftarRiwayat.reverse().forEach(order => {
        const card = `
            <div class="card history-card">
                <div class="history-date">${order.tanggal}</div>
                <div class="history-details">
                    <h3>${order.kendaraan}</h3>
                    <p class="status selesai">Diproses</p>
                    <hr>
                    <p><strong>Plat:</strong> ${order.plat}</p>
                    <p><strong>Keluhan:</strong> ${order.keluhan}</p>
                    <p><strong>Estimasi Biaya:</strong> ${order.biaya}</p>
                </div>
            </div>
        `;
        historyList.innerHTML += card;
    });
}

// Jalankan fungsi saat halaman selesai dimuat
window.onload = muatRiwayat;

// Cek jika kita berada di halaman daftar.html
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah reload halaman

        const fullname = document.getElementById('fullname').value;
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        // Ambil data user yang sudah ada atau buat array kosong
        let users = JSON.parse(localStorage.getItem('users')) || [];

        // Cek apakah username sudah terpakai
        const userExists = users.find(user => user.username === username);
        if (userExists) {
            alert("Username sudah terdaftar! Gunakan username lain.");
            return;
        }

        // Simpan user baru
        users.push({ fullname, username, password });
        localStorage.setItem('users', JSON.stringify(users));

        alert("Pendaftaran berhasil! Silakan login.");
        window.location.href = 'index.html'; // Pindah ke halaman login
    });
}

// Cek jika kita berada di halaman index.html (Login)
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const usernameInput = document.getElementById('username').value;
        const passwordInput = document.getElementById('password').value;

        // Ambil data users dari localStorage
        const users = JSON.parse(localStorage.getItem('users')) || [];

        // Cari user yang cocok
        const validUser = users.find(user => 
            user.username === usernameInput && user.password === passwordInput
        );

        if (validUser) {
            // Simpan status login sementara agar tahu siapa yang masuk
            localStorage.setItem('currentUser', JSON.stringify(validUser));
            
            alert("Login Berhasil! Selamat datang, " + validUser.fullname);
            window.location.href = 'home.html';
        } else {
            alert("Username atau Password salah!");
        }
    });
}

// Fungsi logout untuk navigasi
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Fungsi untuk memuat data di halaman riwayat.html
function muatRiwayat() {
    const historyContainer = document.getElementById('historyList');
    const emptyMessage = document.getElementById('emptyMessage');
    const welcomeText = document.getElementById('welcomeRiwayat');
    
    if (!historyContainer) return;

    // 1. Cek siapa yang sedang login
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert("Silakan login terlebih dahulu!");
        window.location.href = 'index.html';
        return;
    }

    welcomeText.innerText = `Riwayat ${currentUser.fullname}`;

    // 2. Ambil semua riwayat dari localStorage
    let semuaRiwayat = JSON.parse(localStorage.getItem('riwayatOrder')) || [];

    // 3. Filter riwayat: Hanya ambil milik user yang sedang login
    let riwayatUser = semuaRiwayat.filter(item => item.username === currentUser.username);

    if (riwayatUser.length === 0) {
        emptyMessage.style.display = 'block';
        historyContainer.innerHTML = "";
        return;
    }

    // 4. Tampilkan data (Urutan terbaru di atas)
    emptyMessage.style.display = 'none';
    historyContainer.innerHTML = "";

    riwayatUser.reverse().forEach((order, index) => {
        const card = `
            <div class="card history-card">
                <div class="history-date">${order.tanggal}</div>
                <div class="history-details">
                    <h3>${order.kendaraan}</h3>
                    <p class="status selesai">Diproses</p>
                    <hr>
                    <p><strong>Plat:</strong> ${order.plat}</p>
                    <p><strong>Keluhan:</strong> ${order.keluhan}</p>
                    <p><strong>Estimasi Biaya:</strong> ${order.biaya}</p>
                    <button onclick="hapusRiwayat(${index})" style="background:none; border:none; color:red; cursor:pointer; font-size:12px; margin-top:10px;">[ Hapus Riwayat ]</button>
                </div>
            </div>
        `;
        historyContainer.innerHTML += card;
    });
}

// Fungsi untuk menghapus riwayat tertentu
function hapusRiwayat(index) {
    if (confirm("Apakah Anda yakin ingin menghapus riwayat ini?")) {
        let semuaRiwayat = JSON.parse(localStorage.getItem('riwayatOrder')) || [];
        
        // Hapus berdasarkan posisi (perlu hati-hati karena ada filter sebelumnya)
        // Cara paling aman adalah menggunakan ID unik, tapi untuk skala kecil ini cukup:
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        let riwayatTerfilter = semuaRiwayat.filter(item => item.username === currentUser.username).reverse();
        
        const itemYangDihapus = riwayatTerfilter[index];
        
        // Cari index asli di semuaRiwayat dan hapus
        const originalIndex = semuaRiwayat.indexOf(itemYangDihapus);
        semuaRiwayat.splice(originalIndex, 1);
        
        localStorage.setItem('riwayatOrder', JSON.stringify(semuaRiwayat));
        muatRiwayat(); // Refresh tampilan
    }
}

// Pastikan fungsi dipanggil saat halaman riwayat dibuka
if (window.location.pathname.includes('riwayat.html')) {
    window.onload = muatRiwayat;
}

// Di dalam fungsi kirimWA() pada script.js
const currentUser = JSON.parse(localStorage.getItem('currentUser'));

const orderBaru = {
    username: currentUser.username, // <--- TAMBAHKAN INI agar riwayat tersambung ke akun
    nama: nama,
    kendaraan: kendaraan,
    plat: plat,
    keluhan: keluhan,
    tanggal: tanggal,
    biaya: "Menunggu pengecekan"
};