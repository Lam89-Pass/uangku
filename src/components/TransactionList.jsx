import { useState } from 'react';

const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(angka);

function TransactionList({ transactions, onDeleteTransaction }) {
    const [filterType, setFilterType] = useState('Semua');
    const [search, setSearch] = useState('');

    const filteredTransactions = transactions.filter((tx) => {
        const matchType = filterType === 'Semua' || tx.type === filterType;
        const matchSearch =
            tx.title.toLowerCase().includes(search.toLowerCase()) ||
            tx.category.toLowerCase().includes(search.toLowerCase());
        return matchType && matchSearch;
    });

    return (
        <div>
            <div className="toolbar-riwayat">
                <div className="baris">
                    {['Semua', 'Pemasukan', 'Pengeluaran'].map((status) => (
                        <button
                            key={status}
                            type="button"
                            className={`tombol tombol-filter ${filterType === status ? 'aktif' : ''}`}
                            onClick={() => setFilterType(status)}
                        >
                            {status}
                        </button>
                    ))}
                </div>

                <input
                    className="input-cari"
                    type="text"
                    placeholder="Cari deskripsi atau kategori..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            {filteredTransactions.length === 0 ? (
                <p className="kosong">Tidak ada transaksi yang sesuai.</p>
            ) : (
                <ul className="daftar-transaksi">
                    {filteredTransactions.map((tx) => (
                        <li key={tx.id} className="item-transaksi">
                            <div className="item-kiri">
                                <span className="ikon-kotak" aria-hidden="true">
                                    {tx.type === 'Pemasukan' ? '↗' : '↙'}
                                </span>
                                <div>
                                    <p className="judul-transaksi">{tx.title}</p>
                                    <div className="meta-transaksi">
                                        <span className={`badge badge-${tx.type}`}>{tx.type}</span>
                                        <span className="badge badge-kategori">{tx.category}</span>
                                        <span>{tx.date}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="item-kanan">
                                <span
                                    className={`nominal ${tx.type === 'Pemasukan' ? 'teks-masuk' : 'teks-keluar'
                                        }`}
                                >
                                    {tx.type === 'Pemasukan' ? '+' : '-'} {formatRupiah(tx.amount)}
                                </span>
                                <button
                                    type="button"
                                    className="tombol tombol-hapus"
                                    onClick={() => onDeleteTransaction(tx.id)}
                                >
                                    Hapus
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default TransactionList;