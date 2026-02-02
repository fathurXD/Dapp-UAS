import './App.css'; // Import file CSS di sini
import WalletConnect from './components/WalletConnect';
import TransactionList from './components/TransactionList';

function App() {
  return (
    <div className="dashboard-container">
      <header className="header-section">
        <h1>Web3 Donation Dashboard</h1>
        <p>Tugas UAS - Fullstack Blockchain Integrasi</p>
      </header>

      <main className="main-content">
        {/* Pastikan di dalam komponen ini Anda menggunakan class "wallet-card" */}
        <section className="wallet-card">
          <WalletConnect />
        </section>
        
        {/* Pastikan di dalam komponen ini Anda menggunakan class "transaction-card" */}
        <section className="transaction-card">
          <h3 style={{ marginBottom: '15px' }}>Riwayat Transaksi</h3>
          <TransactionList />
        </section>
      </main>
    </div>
  );
}

export default App;