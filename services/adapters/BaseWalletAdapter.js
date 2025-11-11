/**
 * 基础钱包适配器 - 所有链的钱包适配器都应该继承此类
 */
class BaseWalletAdapter {
  constructor(config) {
    this.config = config;
    this.initialized = false;
  }

  /**
   * 初始化钱包
   * @abstract
   */
  async initialize() {
    throw new Error('initialize() must be implemented by subclass');
  }

  /**
   * 获取链名称
   * @abstract
   */
  getChainName() {
    throw new Error('getChainName() must be implemented by subclass');
  }

  /**
   * 获取地址
   * @abstract
   */
  getAddress() {
    throw new Error('getAddress() must be implemented by subclass');
  }

  /**
   * 获取余额
   * @abstract
   */
  async getBalance() {
    throw new Error('getBalance() must be implemented by subclass');
  }

  /**
   * 签名消息
   * @abstract
   */
  async signMessage(message) {
    throw new Error('signMessage() must be implemented by subclass');
  }

  /**
   * 签名交易
   * @abstract
   */
  async signTransaction(transaction) {
    throw new Error('signTransaction() must be implemented by subclass');
  }

  /**
   * 发送交易
   * @abstract
   */
  async sendTransaction(transaction) {
    throw new Error('sendTransaction() must be implemented by subclass');
  }

  /**
   * 获取交易历史
   * @abstract
   */
  async getTransactionHistory(limit) {
    throw new Error('getTransactionHistory() must be implemented by subclass');
  }

  /**
   * 获取注入脚本
   * @abstract
   */
  getInjectedScript() {
    throw new Error('getInjectedScript() must be implemented by subclass');
  }
}

export default BaseWalletAdapter;

