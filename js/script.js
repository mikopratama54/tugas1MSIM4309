// === CEK OTENTIKASI (Berjalan di setiap halaman) ===
function checkAuth() {
  const userStr = sessionStorage.getItem("currentUser");
  const isLoginPage =
    window.location.pathname.endsWith("index.html") ||
    window.location.pathname === "/" ||
    window.location.pathname === "";

  if (!userStr && !isLoginPage) {
    window.location.href = "index.html"; // Lempar ke login jika belum login
  } else if (userStr) {
    const user = JSON.parse(userStr);
    // Isi data user di elemen yang ada di halaman saat ini
    if (document.getElementById("header-username"))
      document.getElementById("header-username").innerText = user.nama;
    if (document.getElementById("user-info-display"))
      document.getElementById("user-info-display").innerText =
        user.lokasi + " | " + user.role;
    if (document.getElementById("greeting-name"))
      document.getElementById("greeting-name").innerText = user.nama;
  }
}

// === FUNGSI LOGIN & LOGOUT ===
function handleLogin(event) {
  event.preventDefault();
  const emailInput = document.getElementById("email").value;
  const passInput = document.getElementById("password").value;
  const alertBox = document.getElementById("login-alert");

  const dataPengguna = JSON.parse(localStorage.getItem("dataPengguna"));
  const user = dataPengguna.find(
    (u) => u.email === emailInput && u.password === passInput,
  );

  if (user) {
    sessionStorage.setItem("currentUser", JSON.stringify(user)); // Simpan Sesi
    window.location.href = "dashboard.html"; // Pindah halaman
  } else {
    alertBox.classList.remove("hidden");
  }
}

function handleLogout() {
  sessionStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

// === FUNGSI UTILITY UI ===
function toggleDropdown(menuId) {
  const menu = document.getElementById(menuId);
  const icon = document.getElementById("icon-" + menuId);
  if (menu.classList.contains("hidden")) {
    menu.classList.remove("hidden");
    menu.classList.add("flex");
    icon.style.transform = "rotate(180deg)";
  } else {
    menu.classList.add("hidden");
    menu.classList.remove("flex");
    icon.style.transform = "rotate(0deg)";
  }
}

function setGreetingTime() {
  const hour = new Date().getHours();
  let greeting = "Malam";
  if (hour >= 5 && hour < 11) greeting = "Pagi";
  else if (hour >= 11 && hour < 15) greeting = "Siang";
  else if (hour >= 15 && hour < 18) greeting = "Sore";
  const el = document.getElementById("greeting-time");
  if (el) el.innerText = greeting;
}

function openModal(modalId) {
  document.getElementById(modalId).classList.remove("hidden");
  document.getElementById(modalId).classList.add("flex");
}

function closeModal(modalId) {
  document.getElementById(modalId).classList.add("hidden");
  document.getElementById(modalId).classList.remove("flex");
}

function showAlertBox(message, colorClass = "bg-green-500") {
  const alertBox = document.getElementById("custom-alert");
  if (!alertBox) {
    alert(message); // Fallback jika tidak ada elemen
    return;
  }
  document.getElementById("custom-alert-msg").innerText = message;
  alertBox.className = `fixed top-5 left-1/2 transform -translate-x-1/2 ${colorClass} text-white px-6 py-3 rounded shadow-lg z-50 flex items-center space-x-2 transition-all page-enter`;
  alertBox.classList.remove("hidden");
  setTimeout(() => {
    alertBox.classList.add("hidden");
  }, 3000);
}

// === FUNGSI TRACKING ===
function cariResi() {
  const resi = document.getElementById("input-resi").value.trim();
  const resultBox = document.getElementById("tracking-result");
  const errorBox = document.getElementById("tracking-error");
  const timelineBox = document.getElementById("timeline-box");

  const dataTracking = JSON.parse(localStorage.getItem("dataTracking"));

  if (dataTracking[resi]) {
    const data = dataTracking[resi];
    document.getElementById("track-nama").innerText = data.nama;
    document.getElementById("track-do").innerText = "No DO: " + data.nomorDO;
    document.getElementById("track-status").innerText = data.status;
    document.getElementById("track-ekspedisi").innerText = data.ekspedisi;
    document.getElementById("track-tanggal").innerText = data.tanggalKirim;
    document.getElementById("track-total").innerText = data.total;

    let timelineHTML = "";
    data.perjalanan.forEach((item) => {
      timelineHTML += `
                <div class="timeline-item">
                    <div class="timeline-icon"></div>
                    <p class="text-sm font-medium text-gray-800">${item.keterangan}</p>
                    <p class="text-xs text-gray-500 mt-1"><i class="far fa-clock"></i> ${item.waktu}</p>
                </div>
            `;
    });
    timelineBox.innerHTML = timelineHTML;
    errorBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
  } else {
    errorBox.classList.remove("hidden");
    resultBox.classList.add("hidden");
  }
}

// === FUNGSI STOK ===
function renderStokBahanAjar() {
  const container = document.getElementById("stok-container");
  if (!container) return;

  const dataBahanAjar = JSON.parse(localStorage.getItem("dataBahanAjar"));
  let html = "";

  dataBahanAjar.forEach((item) => {
    html += `
        <div class="bg-white rounded-xl shadow border border-gray-100 overflow-hidden hover:shadow-lg transition">
            <div class="h-40 bg-gray-200 relative overflow-hidden flex items-center justify-center">
                <img src="${item.cover}" onerror="this.src='[https://via.placeholder.com/300x150?text=No+Cover+Available](https://via.placeholder.com/300x150?text=No+Cover+Available)'" class="w-full h-full object-cover" alt="${item.namaBarang}">
                <div class="absolute top-2 right-2 bg-yellow-400 text-blue-900 text-xs font-bold px-2 py-1 rounded">
                    Stok: ${item.stok}
                </div>
            </div>
            <div class="p-4">
                <div class="text-xs text-gray-500 mb-1 font-mono"> | ${item.kodeBarang}</div>
                <h3 class="font-bold text-lg leading-tight mb-2 text-gray-800">${item.namaBarang}</h3>
                <div class="flex justify-between items-center text-sm border-t pt-2 mt-2 text-gray-600">
                    <span><i class="fas fa-tag"></i> ${item.jenisBarang}</span>
                    <span>Edisi: ${item.edisi}</span>
                </div>
            </div>
        </div>
        `;
  });
  container.innerHTML = html;
}

function handleTambahStok(event) {
  event.preventDefault();
  const fileInput = document.getElementById("new-cover");
  let coverUrl =
    "[https://via.placeholder.com/300x150?text=Sampul+Baru](https://via.placeholder.com/300x150?text=Sampul+Baru)";

  if (fileInput.files && fileInput.files[0]) {
    // File Reader untuk menyandikan gambar agar bisa disimpan di localStorage antar halaman
    const reader = new FileReader();
    reader.onload = function (e) {
      simpanDataStok(e.target.result);
    };
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    simpanDataStok(coverUrl);
  }
}

function simpanDataStok(coverUrl) {
  const newItem = {
    kodeLokasi: document.getElementById("new-lokasi").value.toUpperCase(),
    kodeBarang: document.getElementById("new-kode").value.toUpperCase(),
    namaBarang: document.getElementById("new-nama").value,
    jenisBarang: document.getElementById("new-jenis").value,
    edisi: document.getElementById("new-edisi").value,
    stok: parseInt(document.getElementById("new-stok").value),
    cover: coverUrl,
  };

  let dataBahanAjar = JSON.parse(localStorage.getItem("dataBahanAjar"));
  dataBahanAjar.unshift(newItem);
  localStorage.setItem("dataBahanAjar", JSON.stringify(dataBahanAjar));

  closeModal("modal-tambah-stok");
  renderStokBahanAjar();
  document.getElementById("form-tambah-stok").reset();
  showAlertBox("Bahan Ajar berhasil ditambahkan!", "bg-green-500");
}

// === INITIALIZER (Dijalankan otomatis saat file diload) ===
document.addEventListener("DOMContentLoaded", () => {
  checkAuth();
  setGreetingTime();
  renderStokBahanAjar();
});
