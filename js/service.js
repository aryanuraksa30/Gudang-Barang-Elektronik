// Aksi aplikasi: tiap fungsi menerima objek data dan mengembalikan objek hasil.
const ALGO = { bubble: bubbleSort, selection: selectionSort, insertion: insertionSort };

// ---------- Pembantu ----------
function ok(pesan, lain = {}) { return { ok: true, pesan, ...lain }; }
function gagal(pesan, lain = {}) { return { ok: false, pesan, ...lain }; }

// Ambil nilai dari objek; lempar galat bila kunci tidak ada atau tidak dikenal.
function ambil(obj, kunci) {
  if (obj === null || typeof obj !== "object" || !Object.prototype.hasOwnProperty.call(obj, kunci)) {
    throw new Error(`Kunci tidak ada: ${kunci}`);
  }
  return obj[kunci];
}

// Ubah ke bilangan bulat; lempar galat bila bukan angka bulat (seperti int() Python).
function int(v) {
  if (typeof v === "number" && isFinite(v)) return Math.trunc(v);
  if (typeof v === "string" && /^\s*[-+]?\d+\s*$/.test(v)) return parseInt(v, 10);
  throw new Error("Bukan bilangan bulat");
}

const teks = (v) => String(v).trim();

function catat(aksi) {
  return riwayat.push(aksi) ? "" : " (riwayat penuh, tidak bisa di-undo)";
}

// ---------- Aksi ----------
function tambah(d) {
  const kode = teks(ambil(d, "kode")).toUpperCase();
  const nama = teks(ambil(d, "nama"));
  const stok = int(ambil(d, "stok"));
  if (!kode || !nama) return gagal("Kode dan nama wajib diisi");
  if (stok < 0) return gagal("Stok tidak boleh negatif");
  const idx = cariIdx(kode);
  if (idx !== -1) {                      // kode sudah ada
    const ada = gudang.data[idx];
    if (ada.nama.toLowerCase() !== nama.toLowerCase()) {
      return gagal(`Kode ${kode} sudah dipakai barang lain: ${ada.nama}`);
    }
    if (stok === 0) return gagal("Stok yang ditambahkan harus lebih dari 0");
    ada.stok += stok;                    // kode dan nama sama: hanya stok bertambah
    return ok(`${kode} sudah ada, stok bertambah ${stok} (${ada.stok - stok} → ${ada.stok})`);
  }
  const b = new Barang(kode, nama, teks(ambil(d, "kategori")), stok, int(ambil(d, "harga")));
  if (b.harga < 0) return gagal("Harga tidak boleh negatif");
  if (gudang.n === gudang.maks) return gagal("Gudang penuh (array penuh)");
  const pos = sisipTerurut(b);
  return ok(`${b.kode} ditambahkan di indeks ${pos}` + catat(["tambah", b.kode]));
}

function hapus(d) {
  const kode = teks(ambil(d, "kode")).toUpperCase();
  const idx = cariIdx(kode);
  if (idx === -1) return gagal(`Kode ${kode} tidak ditemukan`);
  const b = gudang.data[idx];
  gudang.hapus(idx);
  return ok(`${kode} dihapus dari indeks ${idx}` + catat(["hapus", kode, idx, b]));
}

function ubahstok(d) {
  const kode = teks(ambil(d, "kode")).toUpperCase();
  const n = int(ambil(d, "delta"));
  const idx = cariIdx(kode);
  if (idx === -1) return gagal(`Kode ${kode} tidak ditemukan`);
  if (n === 0) return gagal("Jumlah harus lebih dari 0");
  const b = gudang.data[idx];
  if (b.stok + n < 0) return gagal(`Stok ${kode} hanya ${b.stok}, tidak bisa dikurangi ${-n}`);
  b.stok += n;
  const arah = n > 0 ? "bertambah" : "berkurang";
  return ok(`${kode} stok ${arah} ${Math.abs(n)} (${b.stok - n} → ${b.stok})`);
}

function undo() {
  const x = riwayat.pop();
  if (x === null) return gagal("Riwayat kosong (underflow)");
  if (x[0] === "tambah") {
    gudang.hapus(cariIdx(x[1]));
    return ok(`Undo: penambahan ${x[1]} dibatalkan`);
  }
  gudang.sisip(x[2], x[3]);
  return ok(`Undo: ${x[1]} dikembalikan ke indeks ${x[2]}`);
}

function cari(d) {
  const mode = ambil(d, "mode");
  const q = teks(ambil(d, "q"));
  const data = gudang.isi();
  let metode, idx, langkah;
  if (mode === "kode") {
    metode = "Binary search";
    [idx, langkah] = binarySearch(data, q.toUpperCase(), KUNCI.kode);
  } else {
    metode = "Sequential search";
    [idx, langkah] = sequentialSearch(data, q.toLowerCase(), KUNCI.nama);
  }
  const hasil = idx !== -1 ? [baris(data[idx])] : [];
  const pesan = idx !== -1 ? `ditemukan di indeks ${idx}` : "tidak ditemukan";
  return { ok: idx !== -1, pesan, metode, langkah, hasil };
}

function urut(d) {
  const data = gudang.isi();             // salinan; array utama tetap urut kode
  const algo = ambil(ALGO, ambil(d, "algoritma"));
  const kunci = ambil(KUNCI, ambil(d, "kunci"));
  const [banding, tukar] = algo(data, kunci, ambil(d, "arah") === "naik");
  const label = d.algoritma === "insertion" ? "geser" : "tukar";
  return ok(`${banding} perbandingan, ${tukar} ${label}`, { hasil: data.map(baris) });
}

function antre(d) {
  const kode = teks(ambil(d, "kode")).toUpperCase();
  const jumlah = int(ambil(d, "jumlah"));
  if (jumlah <= 0) return gagal("Jumlah harus lebih dari 0");
  if (cariIdx(kode) === -1) return gagal(`Kode ${kode} tidak ditemukan`);
  if (!antrean.enqueue([kode, jumlah])) return gagal("Antrean penuh, pesanan ditolak");
  return ok(`Pesanan ${kode} x${jumlah} masuk antrean`);
}

function proses() {
  const x = antrean.peek();
  if (x === null) return gagal("Antrean kosong");
  const idx = cariIdx(x[0]);
  if (idx === -1) {
    antrean.dequeue();
    return gagal(`${x[0]} sudah tidak ada, pesanan dibuang`);
  }
  const b = gudang.data[idx];
  if (b.stok < x[1]) return gagal(`Stok ${b.kode} tidak cukup (${b.stok} < ${x[1]}), pesanan tetap menunggu`);
  antrean.dequeue();
  b.stok -= x[1];
  return ok(`Pesanan ${b.kode} x${x[1]} diproses, sisa stok ${b.stok}`);
}

const AKSI = { tambah, hapus, ubahstok, undo, cari, urut, antre, proses };
