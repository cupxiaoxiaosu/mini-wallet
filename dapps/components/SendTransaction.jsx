'use client';

import {
  Connection,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction
} from '@solana/web3.js';
import { useState } from 'react';

export default function SendTransaction({ connected, publicKey, rpcEndpoint }) {
  const [recipient, setRecipient] = useState('2uvwaDGXrqL6cSu8UatJc3pgjadh7mF4mjucBN6vnzxm');
  const [amount, setAmount] = useState(55);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSendTransaction = async () => {
    if (!recipient.trim()) {
      alert('请输入接收地址');
      return;
    }

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      alert('请输入有效的金额');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      // 连接到 Solana 节点
      alert( rpcEndpoint)
      const endpoint = rpcEndpoint || 'http://localhost:8899';
      console.log('Using RPC endpoint:', endpoint);
      const connection = new Connection(endpoint, 'confirmed');

      // 获取最新的 blockhash
      console.log('Getting latest blockhash...');
      const { blockhash } = await connection.getLatestBlockhash();
      console.log('Got blockhash:', blockhash);

      // 创建转账交易
      const transaction = new Transaction({
        recentBlockhash: blockhash,
        feePayer: new PublicKey(publicKey),
      }).add(
        SystemProgram.transfer({
          fromPubkey: new PublicKey(publicKey),
          toPubkey: new PublicKey(recipient),
          lamports: amountNum * LAMPORTS_PER_SOL,
        })
      );

      console.log('Transaction created');

      // 序列化交易
      const serialized = transaction.serialize({
        requireAllSignatures: false,
        verifySignatures: false,
      }).toString('base64');

      console.log('Transaction serialized');

      // 发送到钱包签名并发送
      const txResult = await window.solana.signAndSendTransaction(serialized);
      console.log('Transaction sent:', txResult);

      setResult({
        signature: txResult.signature,
        recipient,
        amount: amountNum,
        explorerLink: `https://explorer.solana.com/tx/${txResult.signature}?cluster=custom&customUrl=${encodeURIComponent(endpoint)}`,
      });

      alert('✅ 交易发送成功！');
    } catch (err) {
      console.error('Send transaction error:', err);
      setError(err.message);
      alert('❌ 交易失败: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">💸 发送交易</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            接收地址：
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors font-mono text-sm"
            placeholder="输入 Solana 地址..."
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            金额 (SOL)：
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.001"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors"
            placeholder="0.001"
          />
        </div>

        <button
          onClick={handleSendTransaction}
          disabled={!connected || loading}
          className="w-full py-3 px-6 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
        >
          {loading ? '发送中...' : '发送交易'}
        </button>
      </div>

      {/* 结果显示 */}
      {result && (
        <div className="mt-4 bg-green-50 border-2 border-green-200 rounded-xl p-4">
          <h3 className="text-green-700 font-bold mb-3">✅ 交易已发送</h3>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-semibold text-gray-700">接收方：</span>
              <p className="font-mono text-xs text-gray-600 mt-1 break-all">
                {result.recipient}
              </p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">金额：</span>
              <p className="text-gray-600 mt-1">{result.amount} SOL</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">交易签名：</span>
              <p className="font-mono text-xs text-gray-600 mt-1 break-all">
                {result.signature}
              </p>
            </div>
            <a
              href={result.explorerLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 text-primary hover:text-indigo-700 font-semibold"
            >
              在区块链浏览器中查看 →
            </a>
          </div>
        </div>
      )}

      {/* 错误显示 */}
      {error && (
        <div className="mt-4 bg-red-50 border-2 border-red-200 rounded-xl p-4">
          <p className="text-red-700 font-semibold">❌ 错误: {error}</p>
        </div>
      )}
    </div>
  );
}

