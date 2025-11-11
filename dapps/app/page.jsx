'use client';

import { useState, useEffect } from 'react';
import WalletConnect from '../components/WalletConnect';
import SignMessage from '../components/SignMessage';
import SendTransaction from '../components/SendTransaction';

export default function Home() {
  const [connected, setConnected] = useState(false);
  const [publicKey, setPublicKey] = useState('');
  const [rpcEndpoint, setRpcEndpoint] = useState('');

  useEffect(() => {
    // 检查 Solana 钱包是否可用
    if (typeof window !== 'undefined' && window.solana) {
      console.log('✅ Solana wallet detected');
      setRpcEndpoint(window.solana.rpcEndpoint || 'http://localhost:8899');
      
      // 监听连接事件
      window.addEventListener('solana:connected', (e) => {
        console.log('Wallet connected event:', e.detail);
        setConnected(true);
        setPublicKey(e.detail.publicKey);
      });

      window.addEventListener('solana:disconnected', () => {
        console.log('Wallet disconnected event');
        setConnected(false);
        setPublicKey('');
      });
    } else {
      console.warn('⚠️ Solana wallet not found');
    }
  }, []);

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* 头部 */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold text-white mb-4">
            🚀 Solana DApp
          </h1>
          <p className="text-xl text-white opacity-90">
            测试 Mini Wallet 钱包连接和签名功能
          </p>
        </div>

        {/* 主要内容 */}
        <div className="space-y-6">
          {/* 钱包连接卡片 */}
          <WalletConnect
            connected={connected}
            publicKey={publicKey}
            onConnect={(key) => {
              console.log('Connect callback:', key);
              setConnected(true);
              setPublicKey(key);
            }}
            onDisconnect={() => {
              console.log('Disconnect callback');
              setConnected(false);
              setPublicKey('');
            }}
          />

          {/* 签名消息卡片 */}
          <SignMessage
            connected={connected}
            publicKey={publicKey}
          />

          {/* 发送交易卡片 */}
          <SendTransaction
            connected={connected}
            publicKey={publicKey}
            rpcEndpoint={rpcEndpoint}
          />

          {/* 底部信息 */}
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-2xl p-6 text-white">
            <h3 className="text-lg font-bold mb-3">💡 使用说明</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li>• 在钱包应用中打开 DApp 浏览器</li>
              <li>• 点击&quot;连接钱包&quot;按钮授权</li>
              <li>• 测试签名消息和发送交易功能</li>
              <li>• 所有操作需要在钱包中确认</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
