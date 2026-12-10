// Pengganti server: tampilan memanggil api(...) seperti memanggil endpoint,
// tetapi semuanya dikerjakan langsung di browser (tanpa backend).
//   api("state")        -> keadaan seluruh aplikasi
//   api("tambah", {...}) -> menjalankan aksi
async function api(path, body) {
  if (body === undefined) {
    if (path === "state") return state();
    throw new Error(`Endpoint tidak ada: ${path}`);
  }
  try {
    return ambil(AKSI, path)(body);
  } catch (e) {
    return gagal("Input tidak valid");
  }
}
