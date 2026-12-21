const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(angka);

function SummaryCards({ transactions }) {
    const totalPemasukan = transactions
        .filter((tx) => tx.type === 'Pemasukan')
        .reduce((acc, tx) => acc + tx.amount, 0);

    const totalPengeluaran = transactions
        .filter((tx) => tx.type === 'Pengeluaran')
        .reduce((acc, tx) => acc + tx.amount, 0);

    const saldo = totalPemasukan - totalPengeluaran;

    return (
        <section className="grid-ringkasan" aria-label="Ringkasan keuangan">
            <div className="kartu-saldo">
                <span className="label-saldo">Total Saldo</span>
                <strong className="teks-saldo">{formatRupiah(saldo)}</strong>
            </div>
            <div className="kartu-saldo">
                <span className="label-saldo teks-masuk">↑ Total Pemasukan</span>
                <strong className="teks-masuk">{formatRupiah(totalPemasukan)}</strong>
            </div>
            <div className="kartu-saldo">
                <span className="label-saldo teks-keluar">↓ Total Pengeluaran</span>
                <strong className="teks-keluar">{formatRupiah(totalPengeluaran)}</strong>
            </div>
        </section>
    );
}

export default SummaryCards;