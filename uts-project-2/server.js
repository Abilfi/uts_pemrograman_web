// Project 2 - CRUD API (Node.js murni, tanpa dependency)
// Resource: /api/informasi  (data dummy sama dengan Project 1)
const http = require("http");
const dataAwal = require("../project1/js/data.js");

let data = dataAwal.map(function (x) { return Object.assign({}, x); });
let nextId = data.length + 1;
const PORT = process.env.PORT || 3000;

function kirim(res, status, body) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(body));
}

function bacaBody(req) {
  return new Promise(function (resolve, reject) {
    let raw = "";
    req.on("data", function (c) { raw += c; });
    req.on("end", function () {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); }
    });
  });
}

const server = http.createServer(async function (req, res) {
  const url = new URL(req.url, "http://localhost");
  const bagian = url.pathname.split("/").filter(Boolean); // ["api","informasi",":id"]

  if (bagian[0] !== "api" || bagian[1] !== "informasi") {
    return kirim(res, 404, { pesan: "Endpoint tidak ditemukan. Gunakan /api/informasi" });
  }
  const id = bagian[2] ? parseInt(bagian[2]) : null;

  try {
    // READ (semua)
    if (req.method === "GET" && id === null) return kirim(res, 200, data);

    // READ (satu)
    if (req.method === "GET") {
      const item = data.find(function (x) { return x.id === id; });
      return item ? kirim(res, 200, item) : kirim(res, 404, { pesan: "Data tidak ditemukan" });
    }

    // CREATE
    if (req.method === "POST" && id === null) {
      const b = await bacaBody(req);
      if (!b.judul || !b.deskripsi) return kirim(res, 400, { pesan: "judul dan deskripsi wajib diisi" });
      const baru = { id: nextId++, judul: b.judul, ringkasan: b.ringkasan || "", deskripsi: b.deskripsi, icon: b.icon || "bi-info-circle" };
      data.push(baru);
      return kirim(res, 201, baru);
    }

    // UPDATE
    if (req.method === "PUT" && id !== null) {
      const idx = data.findIndex(function (x) { return x.id === id; });
      if (idx === -1) return kirim(res, 404, { pesan: "Data tidak ditemukan" });
      const b = await bacaBody(req);
      data[idx] = Object.assign({}, data[idx], b, { id: id });
      return kirim(res, 200, data[idx]);
    }

    // DELETE
    if (req.method === "DELETE" && id !== null) {
      const idx = data.findIndex(function (x) { return x.id === id; });
      if (idx === -1) return kirim(res, 404, { pesan: "Data tidak ditemukan" });
      const hapus = data.splice(idx, 1)[0];
      return kirim(res, 200, { pesan: "Data berhasil dihapus", data: hapus });
    }

    return kirim(res, 405, { pesan: "Method tidak diizinkan" });
  } catch (e) {
    return kirim(res, 400, { pesan: "Body JSON tidak valid" });
  }
});

server.listen(PORT, function () {
  console.log("API berjalan di http://localhost:" + PORT + "/api/informasi");
});
