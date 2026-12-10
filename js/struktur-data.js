// Seluruh struktur data dan algoritma aplikasi dalam satu file:
// record, array, searching, sorting, stack, queue.

class Barang {
  constructor(kode, nama, kategori, stok, harga) {
    this.kode = kode;
    this.nama = nama;
    this.kategori = kategori;
    this.stok = stok;
    this.harga = harga;
  }
}

class DaftarBarang {
  constructor(maks) {
    this.maks = maks;
    this.data = new Array(maks).fill(null); // array tetap
    this.n = 0;                             // jumlah elemen terisi
  }

  // Salinan bagian terisi (indeks 0..n-1).
  isi() {
    const hasil = [];
    for (let i = 0; i < this.n; i++) hasil.push(this.data[i]);
    return hasil;
  }

  // Geser kanan, mulai dari belakang.
  sisip(pos, x) {
    if (this.n === this.maks || pos < 0 || pos > this.n) return false;
    for (let i = this.n; i > pos; i--) this.data[i] = this.data[i - 1];
    this.data[pos] = x;
    this.n += 1;
    return true;
  }

  // Geser kiri, mulai dari posisi hapus.
  hapus(pos) {
    if (pos < 0 || pos >= this.n) return false;
    for (let i = pos; i < this.n - 1; i++) this.data[i] = this.data[i + 1];
    this.n -= 1;
    this.data[this.n] = null;
    return true;
  }
}

// Mengembalikan [indeks atau -1, jumlah langkah].

function sequentialSearch(data, target, kunci) {
  let langkah = 0;
  for (let i = 0; i < data.length; i++) {
    langkah += 1;
    if (kunci(data[i]) === target) return [i, langkah];
  }
  return [-1, langkah];
}

// Data wajib terurut menurut kunci.
function binarySearch(data, target, kunci) {
  let kiri = 0, kanan = data.length - 1, langkah = 0;
  while (kiri <= kanan) {
    langkah += 1;
    const tengah = Math.floor((kiri + kanan) / 2);
    const k = kunci(data[tengah]);
    if (k === target) return [tengah, langkah];
    else if (k < target) kiri = tengah + 1;
    else kanan = tengah - 1;
  }
  return [-1, langkah];
}

// Mengembalikan [jumlah perbandingan, jumlah tukar/geser].

function salahUrut(a, b, kunci, naik) {
  const ka = kunci(a), kb = kunci(b);
  return naik ? ka > kb : ka < kb;
}

// Versi flag: berhenti bila tak ada tukar.
function bubbleSort(data, kunci, naik = true) {
  const n = data.length;
  let banding = 0, tukar = 0;
  for (let i = 0; i < n - 1; i++) {
    let adaTukar = false;
    for (let j = 0; j < n - 1 - i; j++) {
      banding += 1;
      if (salahUrut(data[j], data[j + 1], kunci, naik)) {
        [data[j], data[j + 1]] = [data[j + 1], data[j]];
        tukar += 1;
        adaTukar = true;
      }
    }
    if (!adaTukar) break;
  }
  return [banding, tukar];
}

function selectionSort(data, kunci, naik = true) {
  const n = data.length;
  let banding = 0, tukar = 0;
  for (let i = 0; i < n - 1; i++) {
    let idx = i;
    for (let j = i + 1; j < n; j++) {
      banding += 1;
      if (salahUrut(data[idx], data[j], kunci, naik)) idx = j;
    }
    if (idx !== i) {
      [data[i], data[idx]] = [data[idx], data[i]];
      tukar += 1;
    }
  }
  return [banding, tukar];
}

// Stabil.
function insertionSort(data, kunci, naik = true) {
  let banding = 0, geser = 0;
  for (let i = 1; i < data.length; i++) {
    const k = data[i];
    let j = i - 1;
    while (j >= 0) {
      banding += 1;
      if (!salahUrut(data[j], k, kunci, naik)) break;
      data[j + 1] = data[j];
      geser += 1;
      j -= 1;
    }
    data[j + 1] = k;
  }
  return [banding, geser];
}

class Stack {
  constructor(maks) {
    this.maks = maks;
    this.data = new Array(maks).fill(null);
    this.top = -1;
  }

  isEmpty() { return this.top === -1; }
  isFull() { return this.top === this.maks - 1; }

  // false = overflow
  push(x) {
    if (this.isFull()) return false;
    this.top += 1;
    this.data[this.top] = x;
    return true;
  }

  // null = underflow
  pop() {
    if (this.isEmpty()) return null;
    const x = this.data[this.top];
    this.data[this.top] = null;
    this.top -= 1;
    return x;
  }

  peek() { return this.isEmpty() ? null : this.data[this.top]; }
}

class Queue {
  constructor(maks) {
    this.maks = maks;
    this.data = new Array(maks).fill(null);
    this.front = 0;
    this.rear = -1;
    this.jumlah = 0;
  }

  isEmpty() { return this.jumlah === 0; }
  isFull() { return this.jumlah === this.maks; }

  // false = penuh
  enqueue(x) {
    if (this.isFull()) return false;
    this.rear = (this.rear + 1) % this.maks;
    this.data[this.rear] = x;
    this.jumlah += 1;
    return true;
  }

  // null = kosong
  dequeue() {
    if (this.isEmpty()) return null;
    const x = this.data[this.front];
    this.data[this.front] = null;
    this.front = (this.front + 1) % this.maks;
    this.jumlah -= 1;
    return x;
  }

  peek() { return this.isEmpty() ? null : this.data[this.front]; }
}
