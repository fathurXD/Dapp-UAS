import React, { useState, useEffect } from 'react';

function TransactionList() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Mengambil data dari endpoint Express.js
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(result => {
        if (result.success) setTransactions(result.data);
      })
      .catch(err => console.error("Gagal memuat API backend:", err));
  }, []);

  return (
    <div className="transaction-container">
      <h3>Daftar Transaksi (Dummy API)</h3>
      <div className="table-responsive">
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f4f4f4' }}>
              <th>ID</th>
              <th>From</th>
              <th>To</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map(tx => (
              <tr key={tx.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td>{tx.id}</td>
                <td>{tx.from}</td>
                <td>{tx.to}</td>
                <td>{tx.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionList;