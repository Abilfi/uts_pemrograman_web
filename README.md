# UTS Pemrograman Web

**Nama**: Abil Fida Ismail

**NIM**: 24552011148

**Kelas**: TIF-RP-24-E-CNS

Repository ini berisi Project 1 dan Project 2.

## Project 1 - Website Perusahaan (Bootstrap 5)

Folder: `project1/`. Buka `project1/index.html` di browser.

| Halaman | File |
|---|---|
| Halaman Utama (kumpulan informasi) | `index.html` |
| Halaman Detail Informasi (muncul saat salah satu informasi dipilih) | `detail.html?id=..` |
| Halaman Login (validasi JavaScript dengan struktur `if`) | `login.html` |
| Halaman Registrasi | `register.html` |
| Halaman Menu Utama (setelah login) | `menu.html` |

Akun default: `admin` / `admin123` (atau akun yang dibuat lewat Registrasi).
Footer di semua halaman: `@Copyright by NPM_NAMA MAHASISWA_KELAS`.

### Screenshot

> Ambil screenshot tiap halaman, simpan di folder `screenshots/`, lalu tampilkan di sini:

![Halaman Utama](screenshots/index.png)
![Halaman Detail](screenshots/detail.png)
![Halaman Login](screenshots/login.png)
![Halaman Registrasi](screenshots/register.png)
![Halaman Menu Utama](screenshots/menu.png)

## Project 2 - CRUD API

Folder: `project2/`. Menggunakan Node.js (tanpa library tambahan), data dummy sama dengan Project 1.

```bash
cd project2
node server.js      # berjalan di http://localhost:3000
```

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/informasi` | Ambil semua data |
| GET | `/api/informasi/:id` | Ambil satu data |
| POST | `/api/informasi` | Tambah data (`judul`, `deskripsi`, opsional `ringkasan`, `icon`) |
| PUT | `/api/informasi/:id` | Ubah data |
| DELETE | `/api/informasi/:id` | Hapus data |

### Hasil Uji (Postman / Bruno)

> Screenshot hasil uji setiap endpoint:

![GET all](screenshots/api-get-all.png)
![GET by id](screenshots/api-get-one.png)
![POST](screenshots/api-post.png)
![PUT](screenshots/api-put.png)
![DELETE](screenshots/api-delete.png)
