import { Transaction } from '@solana/web3.js';
import WalletAdapterFactory from './adapters';

/**
 * 钱包连接服务 - 处理 DApp 和钱包之间的通信
 * MVP 简化版：直接使用适配器
 */
class WalletConnectService {
  constructor() {
    this.adapter = WalletAdapterFactory.getAdapter('solana');
    this.connected = false;
    this.approvedOrigins = new Set();
    this.pendingRequests = new Map();
  }

  /**
   * 确保适配器已初始化
   */
  async ensureInitialized() {
    if (!this.adapter.initialized) {
      await this.adapter.initialize();
    }
  }

  /**
   * 连接钱包
   * @param {string} origin DApp 的来源
   * @returns {Promise<{publicKey: string}>}
   */
  async connect(origin) {
    await this.ensureInitialized();
    this.connected = true;
    this.approvedOrigins.add(origin);
    
    return {
      publicKey: this.adapter.getAddress(),
    };
  }

  /**
   * 断开连接
   * @param {string} origin DApp 的来源
   */
  disconnect(origin) {
    this.approvedOrigins.delete(origin);
    if (this.approvedOrigins.size === 0) {
      this.connected = false;
    }
  }

  /**
   * 检查是否已连接
   * @param {string} origin DApp 的来源
   * @returns {boolean}
   */
  isConnected(origin) {
    return this.connected && this.approvedOrigins.has(origin);
  }

  /**
   * 处理来自 DApp 的请求
   * @param {string} method 方法名
   * @param {any} params 参数
   * @param {string} origin DApp 的来源
   * @returns {Promise<any>}
   */
  async handleRequest(method, params, origin) {
    // 除了 connect，其他方法需要先连接
    if (method !== 'connect' && !this.isConnected(origin)) {
      throw new Error('Wallet not connected');
    }

    switch (method) {
      case 'connect':
        return await this.connect(origin);

      case 'disconnect':
        this.disconnect(origin);
        return { success: true };

      case 'getPublicKey':
        await this.ensureInitialized();
        return {
          publicKey: this.adapter.getAddress(),
        };

      case 'getBalance':
        await this.ensureInitialized();
        const balance = await this.adapter.getBalance();
        return { balance };

      case 'signMessage':
        await this.ensureInitialized();
        return await this.signMessage(params.message);

      case 'signTransaction':
        await this.ensureInitialized();
        return await this.signTransaction(params.transaction);

      case 'signAndSendTransaction':
        await this.ensureInitialized();
        return await this.signAndSendTransaction(params.transaction);

      case 'signAllTransactions':
        await this.ensureInitialized();
        return await this.signAllTransactions(params.transactions);

      default:
        throw new Error(`Unknown method: ${method}`);
    }
  }

  /**
   * 签名消息
   * @param {string} message 消息
   * @returns {Promise<{signature: string, publicKey: string}>}
   */
  async signMessage(message) {
    return await this.adapter.signMessage(message);
  }

  /**
   * 签名交易
   * @param {string} transactionBase64 Base64 编码的交易
   * @returns {Promise<{transaction: string}>}
   */
  async signTransaction(transactionBase64) {
    const transactionBuffer = Buffer.from(transactionBase64, 'base64');
    const transaction = Transaction.from(transactionBuffer);
    
    const signedTransaction = await this.adapter.signTransaction(transaction);
    const serialized = signedTransaction.serialize();
    
    return {
      transaction: Buffer.from(serialized).toString('base64'),
    };
  }

  /**
   * 签名并发送交易
   * @param {string} transactionBase64 Base64 编码的交易
   * @returns {Promise<{signature: string}>}
   */
  async signAndSendTransaction(transactionBase64) {
    const transactionBuffer = Buffer.from(transactionBase64, 'base64');
    const transaction = Transaction.from(transactionBuffer);
    
    const signature = await this.adapter.signAndSendTransaction(transaction);
    
    return { signature };
  }

  /**
   * 签名多个交易
   * @param {string[]} transactionsBase64 Base64 编码的交易数组
   * @returns {Promise<{transactions: string[]}>}
   */
  async signAllTransactions(transactionsBase64) {
    const transactions = transactionsBase64.map(tx => 
      Transaction.from(Buffer.from(tx, 'base64'))
    );
    
    const signedTransactions = await this.adapter.signAllTransactions(transactions);
    
    return {
      transactions: signedTransactions.map(tx => 
        Buffer.from(tx.serialize()).toString('base64')
      ),
    };
  }
}

// 单例模式
let instance = null;

export const getWalletConnectService = () => {
  if (!instance) {
    instance = new WalletConnectService();
  }
  return instance;
};

export default WalletConnectService;

