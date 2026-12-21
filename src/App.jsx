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
    <div className="wadah">
      <header className="header-app">
        <h1>DompetKu — Catatan Keuangan Pribadi</h1>
        <p>Pantau arus kas harian secara rapi dan terstruktur</p>
      </header>

      <SummaryCards transactions={transactions} />

      <section className="kartu">
        <h2>Tambah Transaksi Baru</h2>
        <TransactionForm onAddTransaction={handleAddTransaction} />
      </section>

      <section className="kartu">
        <h2>Riwayat Transaksi</h2>
        <TransactionList
          transactions={transactions}
          onDeleteTransaction={handleDeleteTransaction}
        />
      </section>
    </div>
  );
}

export default App;