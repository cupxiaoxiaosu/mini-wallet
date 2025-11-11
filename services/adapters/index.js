import { CHAIN_CONFIGS } from '../../constants/wallet';
import EthereumWalletAdapter from './EthereumWalletAdapter';
import SolanaWalletAdapter from './SolanaWalletAdapter';

/**
 * 钱包适配器工厂
 */
class WalletAdapterFactory {
  static adapters = {};

  /**
   * 获取钱包适配器
   * @param {string} chain 链名称 ('solana', 'ethereum', etc.)
   * @param {object} config 配置
   * @returns {BaseWalletAdapter}
   */
  static getAdapter(chain = 'solana', config = null) {
    // 如果已经创建过，直接返回
    if (this.adapters[chain]) {
      return this.adapters[chain];
    }

    // 根据链创建对应的适配器
    let adapter;
    const chainConfig = CHAIN_CONFIGS[chain.toLowerCase()];
    
    if (!chainConfig) {
      throw new Error(`Unsupported chain: ${chain}`);
    }

    switch (chain.toLowerCase()) {
      case 'solana':
        adapter = new SolanaWalletAdapter(
          config || {
            rpcEndpoint: chainConfig.rpcEndpoint,
            privateKey: chainConfig.privateKey,
          }
        );
        break;

      case 'ethereum':
        adapter = new EthereumWalletAdapter(
          config || {
            rpcEndpoint: chainConfig.rpcEndpoint,
            privateKey: chainConfig.privateKey,
          }
        );
        break;

      default:
        throw new Error(`Unsupported chain: ${chain}`);
    }

    // 缓存适配器
    this.adapters[chain] = adapter;
    return adapter;
  }

  /**
   * 获取所有支持的链
   */
  static getSupportedChains() {
    return ['solana', 'ethereum'];
  }

  /**
   * 获取链配置
   */
  static getChainConfig(chain) {
    return CHAIN_CONFIGS[chain.toLowerCase()];
  }

  /**
   * 清除适配器缓存
   */
  static clearAdapters() {
    this.adapters = {};
  }
}

export default WalletAdapterFactory;
export { EthereumWalletAdapter, SolanaWalletAdapter };

