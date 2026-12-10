// Data yang hidup di memori: array gudang, stack riwayat, queue antrean.
const gudang = new DaftarBarang(KAPASITAS_GUDANG); // array barang, selalu urut menurut kode
const riwayat = new Stack(KAPASITAS_RIWAYAT);      // stack untuk Undo
const antrean = new Queue(KAPASITAS_ANTREAN);      // queue melingkar untuk pesanan keluar

const KUNCI = {
  kode: (b) => b.kode,
  nama: (b) => b.nama.toLowerCase(),
  kategori: (b) => b.kategori.toLowerCase(),
  stok: (b) => b.stok,
  harga: (b) => b.harga,
};

const DATA_CONTOH = [
  ["ELK-005", "Charger USB-C 65W", "Aksesoris", 40, 185000],
  ["ELK-002", "Smartphone Samsung A15", "Ponsel", 18, 2599000],
  ["ELK-009", "Earbuds Bluetooth", "Audio", 55, 249000],
  ["ELK-001", "Laptop Asus Vivobook 14", "Laptop", 12, 7499000],
  ["ELK-007", "Power Bank 10000 mAh", "Aksesoris", 70, 159000],
  ["ELK-004", "Monitor LED 24 inci", "Monitor", 9, 1599000],
  ["ELK-008", "Keyboard Mekanik", "Aksesoris", 25, 429000],
  ["ELK-003", "Smart TV 43 inci", "TV", 6, 3999000],
];

// Indeks barang dengan kode tertentu (binary search), -1 bila tidak ada.
function cariIdx(kode) {
  return binarySearch(gudang.isi(), kode, KUNCI.kode)[0];
}

// Sisipkan barang pada posisi yang menjaga array tetap urut menurut kode.
function sisipTerurut(b) {
  let pos = 0;
  while (pos < gudang.n && gudang.data[pos].kode < b.kode) pos += 1;
  gudang.sisip(pos, b);
  return pos;
}

function isiDataContoh() {
  for (const [k, n, c, s, h] of DATA_CONTOH) sisipTerurut(new Barang(k, n, c, s, h));
}

// Barang -> objek biasa untuk tampilan.
function baris(b) {
  return { kode: b.kode, nama: b.nama, kategori: b.kategori, stok: b.stok, harga: b.harga };
}

// Seluruh keadaan aplikasi untuk tampilan.
function state() {
  return {
    barang: gudang.isi().map(baris),
    maks: gudang.maks,
    riwayat: {
      data: riwayat.data.map((x) => (x === null ? null : `${x[0]} ${x[1]}`)),
      top: riwayat.top,
    },
    antrean: {
      data: antrean.data.map((x) => (x === null ? null : `${x[0]}x${x[1]}`)),
      front: antrean.front, rear: antrean.rear, jumlah: antrean.jumlah,
    },
  };
}
