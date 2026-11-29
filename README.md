# UTS Pemrograman Web

**Nama**: Abil Fida Ismail

**NIM**: 24552011148

**Kelas**: TIF-RP-24-E-CNS

Repository ini berisi hasil pengerjaan Ujian Tengah Semester (UTS) Pemrograman Web yang terdiri dari Project 1 dan Project 2.

## Project 1 - Website Perusahaan (Bootstrap 5)

Folder project: `project1/`

Untuk menjalankan website, buka file `project1/index.html` menggunakan browser.

### Daftar Halaman

| Halaman | File | Keterangan |
|---|---|---|
| Halaman Utama | `index.html` | Menampilkan kumpulan informasi |
| Halaman Detail Informasi | `detail.html?id=1` | Menampilkan detail informasi berdasarkan ID |
| Halaman Login | `login.html` | Validasi login menggunakan JavaScript dengan struktur `if` |
| Halaman Registrasi | `register.html` | Form pendaftaran akun |
| Halaman Menu Utama | `menu.html` | Halaman utama setelah login |

### Akun Pengujian

- **Username:** `admin`
- **Password:** `admin123`

Pengguna juga dapat menggunakan akun yang dibuat melalui halaman Registrasi.

### Footer

Footer pada setiap halaman menggunakan format:

`@Copyright by NPM_NAMA MAHASISWA_KELAS`

### Screenshot Project 1

#### Halaman Utama
![Halaman Utama](screenshots/index.png)

#### Halaman Detail
![Halaman Detail](screenshots/detail.png)

#### Halaman Login
![Halaman Login](screenshots/login.png)

#### Halaman Registrasi
![Halaman Registrasi](screenshots/register.png)

#### Halaman Menu Utama
![Halaman Menu Utama](screenshots/menu.png)

---

## Project 2 - CRUD API

Folder project: `project2/`

Project 2 menggunakan Node.js tanpa library tambahan, dengan data dummy yang sama seperti Project 1.

### Cara Menjalankan Server

Pastikan Node.js sudah terinstal, kemudian jalankan perintah berikut melalui terminal:

```bash
cd project2
node server.js
```
![BASH](screenshots/run-nodeJS.png)

Server berjalan pada:

`http://localhost:3000`

### Daftar Endpoint API

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/informasi` | Mengambil semua data informasi |
| GET | `/api/informasi/:id` | Mengambil data informasi berdasarkan ID |
| POST | `/api/informasi` | Menambahkan data baru (`judul`, `deskripsi`, opsional `ringkasan`, `icon`) |
| PUT | `/api/informasi/:id` | Mengubah data informasi berdasarkan ID |
| DELETE | `/api/informasi/:id` | Menghapus data informasi berdasarkan ID |

### Hasil Pengujian API

Pengujian endpoint dilakukan menggunakan Postman atau Bruno.

#### GET - Semua Data
![GET All](screenshots/api-get-all-1.png)

#### GET - Data Berdasarkan ID
![GET by ID](screenshots/api-get-one.png)

#### POST - Tambah Data
![POST](screenshots/api-post-1.png)

#### PUT - Ubah Data
![PUT](screenshots/api-put.png)

#### DELETE - Hapus Data
![DELETE](screenshots/api-delete.png)

---

## Penutup

Dokumentasi ini dibuat untuk menjelaskan struktur project, cara menjalankan aplikasi, daftar endpoint API, serta hasil pengujian dari Project 1 dan Project 2.
