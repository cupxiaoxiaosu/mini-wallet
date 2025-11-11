import { useCallback, useEffect, useRef, useState } from 'react';
import WalletAdapterFactory from '../services/adapters';

/**
 * 通用钱包适配器 Hook
 * 支持多链，可以动态切换
 */
export const useWalletAdapter = (initialChain = 'solana') => {
  const [currentChain, setCurrentChain] = useState(initialChain);
  const [walletInfo, setWalletInfo] = useState({ address: '', balance: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const adapterRef = useRef(null);

  /**
   * 获取当前适配器
   */
  const getAdapter = useCallback(() => {
    if (!adapterRef.current || adapterRef.current.getChainName() !== currentChain) {
      adapterRef.current = WalletAdapterFactory.getAdapter(currentChain);
    }
    return adapterRef.current;
  }, [currentChain]);

  /**
   * 初始化钱包
   */
  const initializeWallet = useCallback(async () => {
    try {
      const adapter = getAdapter();
      if (!adapter.initialized) {
        await adapter.initialize();
      }
    } catch (err) {
      console.error('Error initializing wallet:', err);
      setError(err.message);
    }
  }, [getAdapter]);

  /**
   * 刷新钱包信息
   */
  const refreshWallet = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const adapter = getAdapter();
      await initializeWallet();
      
      const address = adapter.getAddress();
      const balance = await adapter.getBalance();
      
      setWalletInfo({ address, balance });
    } catch (err) {
      setError(err.message);
      console.error('Error refreshing wallet:', err);
    } finally {
      setLoading(false);
    }
  }, [getAdapter, initializeWallet]);

  /**
   * 转账
   */
  const transfer = useCallback(async (toAddress, amount) => {
    try {
      setLoading(true);
      setError(null);
      
      const adapter = getAdapter();
      const signature = await adapter.sendTransaction(toAddress, amount);
      await refreshWallet();
      
      return signature;
    } catch (err) {
      setError(err.message);
      console.error('Error transferring:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [getAdapter, refreshWallet]);

  /**
   * 签名消息
   */
  const signMessage = useCallback(async (message) => {
    try {
      setLoading(true);
      setError(null);
      
      const adapter = getAdapter();
      return await adapter.signMessage(message);
    } catch (err) {
      setError(err.message);
      console.error('Error signing message:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [getAdapter]);

  /**
   * 获取交易历史
   */
  const getTransactionHistory = useCallback(async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      
      const adapter = getAdapter();
      return await adapter.getTransactionHistory(limit);
    } catch (err) {
      setError(err.message);
      console.error('Error fetching history:', err);
      return [];
    } finally {
      setLoading(false);
    }
  }, [getAdapter]);

  /**
   * 切换链
   */
  const switchChain = useCallback(async (newChain) => {
    try {
      setLoading(true);
      setError(null);
      
      // 检查是否支持该链
      const supportedChains = WalletAdapterFactory.getSupportedChains();
      if (!supportedChains.includes(newChain)) {
        throw new Error(`Unsupported chain: ${newChain}`);
      }
      
      console.log(`Switching from ${currentChain} to ${newChain}`);
      
      // 清除旧的适配器引用
      adapterRef.current = null;
      
      // 更新链状态
      setCurrentChain(newChain);
      
      // 立即获取新链的适配器并初始化
      const newAdapter = WalletAdapterFactory.getAdapter(newChain);
      if (!newAdapter.initialized) {
        await newAdapter.initialize();
      }
      
      // 获取新链的钱包信息
      const address = newAdapter.getAddress();
      const balance = await newAdapter.getBalance();
      
      console.log(`New chain wallet info:`, { address, balance });
      
      // 更新显示
      setWalletInfo({ address, balance });
    } catch (err) {
      setError(err.message);
      console.error('Error switching chain:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [currentChain]);

  /**
   * 获取支持的链列表
   */
  const getSupportedChains = useCallback(() => {
    return WalletAdapterFactory.getSupportedChains();
  }, []);

  // 初始化
  useEffect(() => {
    refreshWallet();
  }, [refreshWallet]);

  return {
    // 状态
    currentChain,
    walletInfo,
    loading,
    error,
    
    // 方法
    refreshWallet,
    transfer,
    signMessage,
    getTransactionHistory,
    switchChain,
    getSupportedChains,
    getAdapter,
  };
};

export default useWalletAdapter;

