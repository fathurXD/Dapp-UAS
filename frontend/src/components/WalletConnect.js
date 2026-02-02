import React, { useState } from 'react';
import { ethers } from 'ethers';
import BalanceDisplay from './BalanceDisplay';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '../contractConfig';

function WalletConnect() {
  const [account, setAccount] = useState('');
  const [balance, setBalance] = useState('0.0');
  const [donorCount, setDonorCount] = useState('0');

  const connectWallet = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        
        // Memastikan koneksi ke network yang sedang aktif di MetaMask
        const network = await provider.getNetwork();
        console.log("Connected to Chain ID:", network.chainId);

        // Meminta akun dari MetaMask
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        
        // MENGAMBIL SALDO TERBARU (Akan menampilkan 0.232 ETH Anda)
        const rawBalance = await provider.getBalance(address);
        const balanceEth = ethers.formatEther(rawBalance);

        setAccount(address);
        setBalance(balanceEth);

        // Membaca data dari Smart Contract
        try {
          const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
          const count = await contract.getDonorCount();
          setDonorCount(count.toString());
        } catch (err) {
          console.error("Data kontrak tidak terbaca:", err);
          setDonorCount("0 (Cek Alamat Kontrak)");
        }
      } catch (error) {
        console.error("Koneksi gagal:", error);
      }
    } else {
      alert("Silakan pasang MetaMask!");
    }
  };

  const handleDonate = async () => {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      // Mengirim donasi 0.01 ETH menggunakan saldo 0.232 ETH Anda
      const tx = await contract.donate({
        value: ethers.parseEther("0.01"),
        gasLimit: 100000
      });

      alert("Transaksi terkirim! Mohon tunggu konfirmasi...");
      await tx.wait();
      alert("Donasi Berhasil!");
      connectWallet(); // Refresh saldo otomatis
    } catch (error) {
      console.error("Donasi gagal:", error);
      alert("Transaksi gagal. Pastikan saldo cukup untuk Gas Fee.");
    }
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ddd', borderRadius: '15px', backgroundColor: '#fff' }}>
      <button onClick={connectWallet} style={{ padding: '10px 20px', cursor: 'pointer', borderRadius: '8px' }}>
        {account ? `Connected: ${account.substring(0, 6)}...` : "Connect MetaMask"}
      </button>

      {account && (
        <div style={{ marginTop: '20px' }}>
          <BalanceDisplay balance={balance} />
          <p>Total Donatur (Blockchain): <strong>{donorCount}</strong></p>
          <button 
            onClick={handleDonate} 
            style={{ width: '100%', padding: '12px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Kirim Donasi (0.01 ETH)
          </button>
        </div>
      )}
    </div>
  );
}

export default WalletConnect;