# Product Requirements Document (PRD) - Catatan Keuangan Pribadi

## 1. Tujuan Produk
Membangun aplikasi web manajemen keuangan pribadi berbasis React untuk mencatat pemasukan dan pengeluaran harian, memantau saldo bersih secara real-time, memfilter serta mencari riwayat transaksi, dan menyimpan data secara otomatis di browser.

## 2. Pembagian Modul Fitur (Iteratif via Pull Request)

### Iterasi 1: Fondasi & `src/components/TransactionForm.jsx` (Branch: `fitur/form-transaksi`)
- Input teks deskripsi (`title`), wajib diisi, maksimal 60 karakter.
- Input angka nominal (`amount`), wajib diisi, harus lebih dari 0.
- Dropdown jenis (`type`): `"Pemasukan"` atau `"Pengeluaran"`.
- Dropdown kategori (`category`): `"Gaji"`, `"Uang Saku"`, `"Makan"`, `"Transport"`, `"Tagihan"`, `"Lainnya"`.
- Tombol submit nonaktif (`disabled`) jika deskripsi kosong/lebih dari 60 karakter atau nominal tidak valid.
- Mengirim objek transaksi baru melalui prop `onAddTransaction(newTx)` lalu mengosongkan form.

### Iterasi 2: `src/components/SummaryCards.jsx` (Branch: `fitur/ringkasan-saldo`)
- Menerima prop `transactions`.
- Menampilkan 3 kartu ringkasan dalam format mata uang Rupiah (IDR): **Total Saldo**, **Total Pemasukan**, dan **Total Pengeluaran**.

### Iterasi 3: `src/components/TransactionList.jsx` (Branch: `fitur/daftar-filter-pencarian`)
- Menerima props: `transactions` dan `onDeleteTransaction`.
- Menyediakan 3 tombol filter jenis: `"Semua"`, `"Pemasukan"`, dan `"Pengeluaran"`.
- Menyediakan input pencarian (`search`) berdasarkan deskripsi atau kategori.
- Menampilkan badge kategori, nominal berwarna (hijau untuk pemasukan, merah untuk pengeluaran), dan tombol Hapus.
- Menampilkan pesan informatif jika daftar transaksi kosong.

## 3. Kontrak Struktur Data (WAJIB DIPATUHI)
State array `transactions` di `src/App.jsx` menyimpan objek dengan kunci persis berikut:
```json
{
  "id": 1734780000000,
  "title": "Makan siang kantin",
  "amount": 25000,
  "type": "Pengeluaran",
  "category": "Makan",
  "date": "2026-12-21"
}