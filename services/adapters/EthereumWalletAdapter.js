import { ethers } from 'ethers';
import { readInjectedScript } from '../../utils/scriptReader';
import BaseWalletAdapter from './BaseWalletAdapter';

/**
 * Ethereum 钱包适配器
 */
class EthereumWalletAdapter extends BaseWalletAdapter {
  constructor(config) {
    super(config);
    this.provider = null;
    this.wallet = null;
  }

  /**
   * 初始化钱包
   */
  async initialize() {
    if (this.initialized) return;

    this.provider = new ethers.JsonRpcProvider(this.config.rpcEndpoint);
    this.wallet = new ethers.Wallet(this.config.privateKey, this.provider);
    this.initialized = true;
  }

  /**
   * 获取链名称
   */
  getChainName() {
    return 'ethereum';
  }

  /**
   * 获取地址
   */
  getAddress() {
    this.ensureInitialized();
    return this.wallet.address;
  }

  /**
   * 获取余额（ETH）
   */
  async getBalance() {
    this.ensureInitialized();
    const balance = await this.provider.getBalance(this.wallet.address);
    return parseFloat(ethers.formatEther(balance));
  }

  /**
   * 获取钱包信息
   */
  async getWalletInfo() {
    return {
      address: this.getAddress(),
      balance: await this.getBalance(),
    };
  }

  /**
   * 签名消息
   */
  async signMessage(message) {
    this.ensureInitialized();
    
    const signature = await this.wallet.signMessage(message);

    return {
      signature,
      publicKey: this.wallet.address,
    };
  }

  /**
   * 签名交易
   */
  async signTransaction(transaction) {
    this.ensureInitialized();

    const tx = typeof transaction === 'string' 
      ? JSON.parse(transaction)
      : transaction;

    const signedTx = await this.wallet.signTransaction(tx);
    return signedTx;
  }

  /**
   * 签名并发送交易
   */
  async signAndSendTransaction(transaction) {
    this.ensureInitialized();

    const tx = typeof transaction === 'string' 
      ? JSON.parse(transaction)
      : transaction;

    const txResponse = await this.wallet.sendTransaction(tx);
    await txResponse.wait(); // 等待确认
    
    return txResponse.hash;
  }

  /**
   * 发送交易（转账）
   */
  async sendTransaction(toAddress, amount) {
    this.ensureInitialized();

    const tx = {
      to: toAddress,
      value: ethers.parseEther(amount.toString()),
    };

    const txResponse = await this.wallet.sendTransaction(tx);
    await txResponse.wait();
    
    return txResponse.hash;
  }

  /**
   * 获取交易历史
   */
  async getTransactionHistory(limit = 10) {
    this.ensureInitialized();

    try {
      const currentBlock = await this.provider.getBlockNumber();
      const fromBlock = Math.max(0, currentBlock - 1000); // 最近 1000 个块

      // 获取发送的交易
      const sentFilter = {
        fromBlock,
        toBlock: currentBlock,
        address: this.wallet.address,
      };

      // 注意：这是简化版本，实际需要使用 Etherscan API 或索引服务
      // 本地节点可能没有完整的交易历史功能
      return [];
    } catch (error) {
      console.error('Error fetching transaction history:', error);
      return [];
    }
  }

  /**
   * 签名所有交易（批量签名）
   */
  async signAllTransactions(transactions) {
    this.ensureInitialized();

    const signedTxs = await Promise.all(
      transactions.map(tx => this.signTransaction(tx))
    );

    return signedTxs;
  }

  /**
   * 获取注入脚本
   */
  getInjectedScript() {
    let script = readInjectedScript('ethereum');
    script = script.replace('__RPC_ENDPOINT__', this.config.rpcEndpoint);
    return script;
  }

  /**
   * 导出私钥
   */
  exportPrivateKey() {
    this.ensureInitialized();
    return this.wallet.privateKey;
  }

  /**
   * 导出私钥数组（转换为字节数组）
   */
  exportPrivateKeyArray() {
    this.ensureInitialized();
    const privateKeyHex = this.wallet.privateKey.slice(2); // 移除 0x
    const bytes = [];
    for (let i = 0; i < privateKeyHex.length; i += 2) {
      bytes.push(parseInt(privateKeyHex.substr(i, 2), 16));
    }
    return bytes;
  }

  /**
   * 确保已初始化
   */
  ensureInitialized() {
    if (!this.initialized) {
      throw new Error('Wallet adapter not initialized. Call initialize() first.');
    }
  }
}

export default EthereumWalletAdapter;

