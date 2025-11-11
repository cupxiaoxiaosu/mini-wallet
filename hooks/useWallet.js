/**
 * 简化版 Solana 钱包 Hook
 * 基于新的适配器架构，保持向后兼容
 */
import { useWalletAdapter } from './useWalletAdapter';

export const useWallet = () => {
  const adapter = useWalletAdapter('solana');

  // 添加 Solana 特有的方法
  const requestAirdrop = async (amount = 1) => {
    try {
      const solanaAdapter = adapter.getAdapter();
      const signature = await solanaAdapter.requestAirdrop(amount);
      await adapter.refreshWallet();
      return signature;
    } catch (err) {
      console.error('Error requesting airdrop:', err);
      throw err;
    }
  };

  return {
    ...adapter,
    requestAirdrop,
  };
};
