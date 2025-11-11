'use client';

export default function WalletConnect({ connected, publicKey, onConnect, onDisconnect }) {
  const handleConnect = async () => {
    try {
      console.log('Connecting wallet...');
      const result = await window.solana.connect();
      onConnect(result.publicKey);
      alert('✅ 钱包连接成功！');
    } catch (error) {
      console.error('Connect error:', error);
      alert('❌ 连接失败: ' + error.message);
    }
  };

  const handleDisconnect = async () => {
    try {
      await window.solana.disconnect();
      onDisconnect();
      alert('已断开连接');
    } catch (error) {
      console.error('Disconnect error:', error);
      alert('❌ 断开失败: ' + error.message);
    }
  };

  const formatAddress = (address) => {
    if (!address) return '';
    return `${address.slice(0, 8)}...${address.slice(-8)}`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-gray-800">钱包连接</h2>
        <span className={`px-4 py-1 rounded-full text-sm font-bold ${
          connected 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {connected ? '已连接' : '未连接'}
        </span>
      </div>

      {connected && (
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <p className="text-sm font-semibold text-gray-600 mb-2">钱包地址：</p>
          <div className="bg-white rounded-lg p-3 font-mono text-sm break-all border border-gray-200">
            {publicKey}
          </div>
          <p className="text-xs text-gray-500 mt-2">
            缩略: {formatAddress(publicKey)}
          </p>
        </div>
      )}

      <button
        onClick={connected ? handleDisconnect : handleConnect}
        className={`w-full py-3 px-6 rounded-xl font-bold text-white transition-all transform hover:scale-105 ${
          connected
            ? 'bg-red-500 hover:bg-red-600'
            : 'bg-indigo-600 hover:bg-indigo-700'
        }`}
      >
        {connected ? '断开连接' : '连接钱包'}
      </button>
    </div>
  );
}

