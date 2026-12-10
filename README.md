# Sistem Gudang Barang Elektronik

Aplikasi web untuk mengelola stok gudang barang elektronik. Dibuat untuk mata kuliah **Struktur Data (FGA62305)**: seluruh penyimpanan dan algoritmanya ditulis sendiri berdasarkan materi Minggu 1 sampai 7, tanpa `sort()`, `max()`, atau `reduce` bawaan untuk logika gudang.

Aplikasi ini **situs statis (HTML, CSS, JavaScript)**, tanpa server dan tanpa instalasi, sehingga bisa langsung dibuka lewat **GitHub Pages**.

## Fitur

- Tambah barang baru, tambah stok, kurang stok (tidak bisa di bawah 0), dan hapus barang
- Pencarian: berdasarkan kode (binary search) dan nama persis (sequential search), lengkap dengan jumlah langkahnya
- Pengurutan: Bubble Sort (versi flag), Selection Sort, dan Insertion Sort, lengkap dengan jumlah perbandingan dan tukar/geser
- Antrean pesanan keluar (queue melingkar): pesanan masuk dari belakang, dikeluarkan dari depan, lalu stok barang berkurang
- Riwayat aksi (stack) dengan tombol Undo untuk tambah dan hapus barang
- Tampilan terang dan gelap, tab, serta layar ponsel

## Struktur data yang dipakai

Semua ada dalam satu file, `js/struktur-data.js`, dibagi per materi dengan pembatas komentar.

| Materi | Bagian di `struktur-data.js` | Dipakai untuk |
|---|---|---|
| Minggu 1: record | bagian `record` | `Barang` (kode, nama, kategori, stok, harga) |
| Minggu 2: array | bagian `array` | `DaftarBarang`: array berukuran tetap (50 slot), sisip dan hapus dengan menggeser elemen |
| Minggu 3: searching | bagian `searching` | `sequentialSearch` dan `binarySearch` (array selalu urut menurut kode) |
| Minggu 4 dan 5: sorting | bagian `sorting` | `bubbleSort`, `selectionSort`, `insertionSort` |
| Minggu 6: stack | bagian `stack` | `Stack` (kapasitas 20) untuk riwayat dan Undo |
| Minggu 7: queue | bagian `queue` | `Queue` melingkar (kapasitas 10) untuk antrean pesanan |

## Cara membuka

**Lokal:** klik dua kali `index.html`.

**Di GitHub Pages:**
1. Upload semua isi folder ini ke repository GitHub (`index.html` harus berada di akar repository).
2. Buka **Settings → Pages**.
3. Pada *Build and deployment*, pilih **Source: Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Tunggu 1-2 menit. Alamatnya `https://<username>.github.io/<nama-repo>/`.

## Struktur folder

```
gudang-elektronik/
├── index.html              # kerangka halaman
├── css/
│   └── style.css           # tampilan (tema terang/gelap)
└── js/
    ├── config.js           # kapasitas array/stack/queue
    ├── struktur-data.js    # record, array, searching, sorting, stack, queue (satu file)
    ├── state.js            # data di memori (array, stack, queue) + data contoh
    ├── service.js          # logika tiap aksi (tambah, hapus, cari, urut, ...)
    ├── api.js              # penghubung tampilan ke service (pengganti server)
    └── app.js              # tampilan dan interaksi
```

## Catatan

- Data disimpan di memori, jadi kembali ke data contoh setiap halaman dimuat ulang.
- Tambah stok dan kurang stok tidak masuk riwayat, sehingga tidak bisa di-Undo.
