'use client';

import { useState } from 'react';

export default function SignMessage({ connected, publicKey }) {
  const [message, setMessage] = useState('Hello, Solana Wallet!');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSignMessage = async () => {
    if (!message.trim()) {
      alert('请输入要签名的消息');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const signResult = await window.solana.signMessage(message);
      console.log('Sign message result:', signResult);

      setResult({
        message,
        signature: signResult.signature,
        publicKey: signResult.publicKey,
      });
    } catch (err) {
      console.error('Sign message error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">📝 签名消息</h2>

      <div className="mb-4">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          消息内容：
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-primary focus:outline-none transition-colors"
          placeholder="输入要签名的消息..."
        />
      </div>

      <button
        onClick={handleSignMessage}
        disabled={!connected || loading}
        className="w-full py-3 px-6 rounded-xl font-bold text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
      >
        {loading ? '签名中...' : '签名消息'}
      </button>

      {/* 结果显示 */}
      {result && (
        <div className="mt-4 bg-green-50 border-2 border-green-200 rounded-xl p-4">
          <h3 className="text-green-700 font-bold mb-2">✅ 签名成功</h3>
          <div className="space-y-2 text-sm">
            <div>
              <span className="font-semibold text-gray-700">消息：</span>
              <p className="text-gray-600 mt-1">{result.message}</p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">签名：</span>
              <p className="font-mono text-xs text-gray-600 mt-1 break-all">
                {result.signature.slice(0, 30)}...{result.signature.slice(-30)}
              </p>
            </div>
            <div>
              <span className="font-semibold text-gray-700">公钥：</span>
              <p className="font-mono text-xs text-gray-600 mt-1">
                {result.publicKey}
              </p>
            </div>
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

