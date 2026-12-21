import { useState } from 'react';

function TransactionForm({ onAddTransaction }) {
    const [title, setTitle] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('Pengeluaran');
    const [category, setCategory] = useState('Makan');

    const terlaluPanjang = title.length > 60;
    const nominalInvalid = amount === '' || Number(amount) <= 0;
    const tidakValid = title.trim() === '' || terlaluPanjang || nominalInvalid;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (tidakValid) return;

        onAddTransaction({
            id: Date.now(),
            title: title.trim(),
            amount: Number(amount),
            type,
            category,
            date: new Date().toISOString().split('T')[0],
        });

        setTitle('');
        setAmount('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <div className="baris" style={{ marginBottom: '8px' }}>
                <input
                    className="input"
                    type="text"
                    placeholder="Deskripsi transaksi (maks. 60 karakter)..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <input
                    className="input"
                    type="number"
                    placeholder="Nominal (Rp)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    style={{ maxWidth: '160px' }}
                />
            </div>
            <div className="baris">
                <select className="select" value={type} onChange={(e) => setType(e.target.value)}>
                    <option value="Pemasukan">Pemasukan</option>
                    <option value="Pengeluaran">Pengeluaran</option>
                </select>
                <select className="select" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option value="Gaji">Gaji</option>
                    <option value="Uang Saku">Uang Saku</option>
                    <option value="Makan">Makan</option>
                    <option value="Transport">Transport</option>
                    <option value="Tagihan">Tagihan</option>
                    <option value="Lainnya">Lainnya</option>
                </select>
                <button className="tombol" type="submit" disabled={tidakValid}>
                    Tambah Transaksi
                </button>
            </div>
            {terlaluPanjang && (
                <p className="galat">Deskripsi maksimal 60 karakter ({title.length}/60).</p>
            )}
        </form>
    );
}

export default TransactionForm;