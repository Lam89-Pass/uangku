import { useState, useRef, useEffect } from 'react';

const JENIS_OPTIONS = ['Pemasukan', 'Pengeluaran'];
const KATEGORI_OPTIONS = ['Gaji', 'Uang Saku', 'Makan', 'Transport', 'Tagihan', 'Lainnya'];

function CustomDropdown({ value, options, onChange, ariaLabel }) {
    const [open, setOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="dropdown-wrap" ref={wrapperRef}>
            <button
                type="button"
                className={`dropdown-trigger ${open ? 'terbuka' : ''}`}
                aria-label={ariaLabel}
                aria-expanded={open}
                onClick={() => setOpen((prev) => !prev)}
            >
                <span>{value}</span>
                <span className={`dropdown-chevron ${open ? 'putar' : ''}`}>▾</span>
            </button>

            {open && (
                <ul className="dropdown-menu" role="listbox">
                    {options.map((opt) => (
                        <li key={opt}>
                            <button
                                type="button"
                                className={`dropdown-item ${opt === value ? 'terpilih' : ''}`}
                                onClick={() => {
                                    onChange(opt);
                                    setOpen(false);
                                }}
                            >
                                <span>{opt}</span>
                                {opt === value && <span className="dropdown-cek">✓</span>}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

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
        <form className="kartu-body" onSubmit={handleSubmit}>
            <div className="field-grup">
                <input
                    className="input"
                    type="text"
                    aria-label="Deskripsi transaksi"
                    placeholder="Deskripsi transaksi (maks. 60 karakter)..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                {terlaluPanjang && (
                    <p className="galat">Deskripsi maksimal 60 karakter ({title.length}/60).</p>
                )}
            </div>

            <div className="field-grup">
                <input
                    className="input"
                    type="number"
                    aria-label="Nominal"
                    placeholder="Nominal (Rp)"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                />
            </div>

            <div className="field-grup">
                <CustomDropdown
                    value={type}
                    options={JENIS_OPTIONS}
                    onChange={setType}
                    ariaLabel="Jenis transaksi"
                />
            </div>

            <div className="field-grup">
                <CustomDropdown
                    value={category}
                    options={KATEGORI_OPTIONS}
                    onChange={setCategory}
                    ariaLabel="Kategori transaksi"
                />
            </div>

            <button className="tombol tombol-submit" type="submit" disabled={tidakValid}>
                + Tambah Transaksi
            </button>
        </form>
    );
}

export default TransactionForm;