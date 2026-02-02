import React from 'react';

function BalanceDisplay({ balance }) {
  return (
    <div style={{ padding: '5px 0' }}>
      <strong>Saldo Anda:</strong> {balance} ETH
    </div>
  );
}

export default BalanceDisplay;