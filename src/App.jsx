import { useState, useEffect } from 'react';
import './App.css';
import SummaryCards from './components/SummaryCards';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';

function App() {
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem('catatan-keuangan-data');
    return saved
      ? JSON.parse(saved)
      : [
        {
          id: 1,
          title: 'Uang saku bulanan',
          amount: 1500000,
          type: 'Pemasukan',
          category: 'Uang Saku',
          date: '2026-12-21',
        },
      ];
  });

  useEffect(() => {
    localStorage.setItem('catatan-keuangan-data', JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTx) => {
    setTransactions([newTx, ...transactions]);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter((tx) => tx.id !== id));
  };

  return (
    <>
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">
            UangKu<span className="brand-dot">.</span>
          </span>
        </div>
      </header>

      <main className="wadah">
        <div className="header-app">
          <h1>Manajemen Keuangan Pribadi</h1>
          <p>Pantau arus kas harian secara rapi dan terstruktur</p>
        </div>

        <div className="layout-utama">
          <div className="kolom-kiri">
            <SummaryCards transactions={transactions} />

            <section className="kartu">
              <div className="kartu-judul">Riwayat Transaksi</div>
              <TransactionList
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </section>
          </div>

          <aside className="kartu">
            <div className="kartu-judul">Tambah Transaksi Baru</div>
            <TransactionForm onAddTransaction={handleAddTransaction} />
          </aside>
        </div>
      </main>
    </>
  );
}

export default App;