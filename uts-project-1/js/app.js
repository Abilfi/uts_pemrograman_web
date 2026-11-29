// ===== Footer di semua halaman =====
const FOOTER_TEXT = "@Copyright by 24552011148_AbilFidaIsmail_TIFRP24ECNS";
document.querySelectorAll(".footer-text").forEach(function (el) {
  el.textContent = FOOTER_TEXT;
});

// ===== Halaman Utama: tampilkan daftar informasi =====
const daftar = document.getElementById("daftarInformasi");
if (daftar && typeof dataInformasi !== "undefined") {
  dataInformasi.forEach(function (item) {
    daftar.insertAdjacentHTML("beforeend",
      '<div class="col-md-6 col-lg-3">' +
      '<div class="card h-100 shadow-sm text-center">' +
      '<div class="card-body">' +
      '<i class="bi ' + item.icon + ' display-4 text-primary"></i>' +
      '<h5 class="card-title mt-3">' + item.judul + '</h5>' +
      '<p class="card-text">' + item.ringkasan + '</p>' +
      '<a href="detail.html?id=' + item.id + '" class="btn btn-primary">Lihat Detail</a>' +
      '</div></div></div>');
  });
}

// ===== Halaman Detail: tampil sesuai id yang dipilih =====
const detailBox = document.getElementById("detailInformasi");
if (detailBox && typeof dataInformasi !== "undefined") {
  const id = parseInt(new URLSearchParams(window.location.search).get("id"));
  const item = dataInformasi.find(function (x) { return x.id === id; });
  if (item) {
    detailBox.innerHTML =
      '<h2><i class="bi ' + item.icon + ' text-primary"></i> ' + item.judul + '</h2>' +
      '<hr><p class="lead">' + item.deskripsi + '</p>' +
      '<a href="index.html" class="btn btn-secondary">&laquo; Kembali</a>';
  } else {
    detailBox.innerHTML = '<div class="alert alert-warning">Informasi tidak ditemukan.</div>' +
      '<a href="index.html" class="btn btn-secondary">&laquo; Kembali</a>';
  }
}

// ===== Registrasi: simpan user ke localStorage =====
const formRegister = document.getElementById("formRegister");
if (formRegister) {
  formRegister.addEventListener("submit", function (e) {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const konfirmasi = document.getElementById("konfirmasi").value;
    const pesan = document.getElementById("pesan");

    if (nama === "" || username === "" || password === "") {
      pesan.innerHTML = '<div class="alert alert-danger">Semua field wajib diisi!</div>';
    } else if (password.length < 6) {
      pesan.innerHTML = '<div class="alert alert-danger">Password minimal 6 karakter!</div>';
    } else if (password !== konfirmasi) {
      pesan.innerHTML = '<div class="alert alert-danger">Konfirmasi password tidak sama!</div>';
    } else {
      localStorage.setItem("user", JSON.stringify({ nama: nama, username: username, password: password }));
      pesan.innerHTML = '<div class="alert alert-success">Registrasi berhasil! Mengalihkan ke halaman login...</div>';
      setTimeout(function () { window.location.href = "login.html"; }, 1500);
    }
  });
}

// ===== Login: validasi menggunakan struktur percabangan IF =====
const formLogin = document.getElementById("formLogin");
if (formLogin) {
  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value;
    const pesan = document.getElementById("pesan");

    // Akun default + akun hasil registrasi
    const tersimpan = JSON.parse(localStorage.getItem("user") || "null");
    const userBenar = tersimpan ? tersimpan.username : "admin";
    const passBenar = tersimpan ? tersimpan.password : "admin123";

    if (username === "" || password === "") {
      pesan.innerHTML = '<div class="alert alert-danger">Username dan password wajib diisi!</div>';
    } else if (username === userBenar && password === passBenar) {
      sessionStorage.setItem("login", "true");
      sessionStorage.setItem("nama", tersimpan ? tersimpan.nama : "Administrator");
      window.location.href = "menu.html"; // Login sesuai -> Halaman Menu Utama
    } else {
      pesan.innerHTML = '<div class="alert alert-danger">Username atau password salah!</div>';
    }
  });
}

// ===== Halaman Menu Utama: hanya bisa diakses setelah login =====
const halamanMenu = document.getElementById("halamanMenu");
if (halamanMenu) {
  if (sessionStorage.getItem("login") !== "true") {
    window.location.href = "login.html";
  } else {
    document.getElementById("namaUser").textContent = sessionStorage.getItem("nama");
  }
  document.getElementById("btnLogout").addEventListener("click", function () {
    sessionStorage.clear();
    window.location.href = "login.html";
  });
}
