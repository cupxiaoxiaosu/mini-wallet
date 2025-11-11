import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
  sendAndConfirmTransaction,
} from '@solana/web3.js';
import bs58 from 'bs58';
import nacl from 'tweetnacl';
import { readInjectedScript } from '../../utils/scriptReader';
import BaseWalletAdapter from './BaseWalletAdapter';

/**
 * Solana 钱包适配器 - 直接实现所有功能（MVP 简化版本）
 */
class SolanaWalletAdapter extends BaseWalletAdapter {
  constructor(config) {
    super(config);
    this.connection = null;
    this.keypair = null;
  }

  /**
   * 初始化钱包
   */
  async initialize() {
    if (this.initialized) return;

    this.connection = new Connection(this.config.rpcEndpoint, 'confirmed');
    const secretKey = Uint8Array.from(this.config.privateKey);
    this.keypair = Keypair.fromSecretKey(secretKey);
    this.initialized = true;
  }

  /**
   * 获取链名称
   */
  getChainName() {
    return 'solana';
  }

  /**
   * 获取地址
   */
  getAddress() {
    this.ensureInitialized();
    return this.keypair.publicKey.toBase58();
  }

  /**
   * 获取余额
   */
  async getBalance() {
    this.ensureInitialized();
    const balance = await this.connection.getBalance(this.keypair.publicKey);
    return balance / LAMPORTS_PER_SOL;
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
    
    const messageBytes = typeof message === 'string' 
      ? new TextEncoder().encode(message)
      : message;

    const signatureBytes = nacl.sign.detached(messageBytes, this.keypair.secretKey);
    const signature = bs58.encode(signatureBytes);

    return {
      signature,
      publicKey: this.keypair.publicKey.toBase58(),
    };
  }

  /**
   * 签名交易
   */
  async signTransaction(transaction) {
    this.ensureInitialized();

    const { blockhash } = await this.connection.getLatestBlockhash();
    transaction.recentBlockhash = blockhash;
    transaction.feePayer = this.keypair.publicKey;
    transaction.sign(this.keypair);

    return transaction;
  }

  /**
   * 签名并发送交易
   */
  async signAndSendTransaction(transaction) {
    this.ensureInitialized();

    const signedTransaction = await this.signTransaction(transaction);
    const signature = await this.connection.sendRawTransaction(
      signedTransaction.serialize()
    );

    await this.connection.confirmTransaction(signature);
    return signature;
  }

  /**
   * 签名所有交易
   */
  async signAllTransactions(transactions) {
    this.ensureInitialized();

    const { blockhash } = await this.connection.getLatestBlockhash();
    
    return transactions.map(transaction => {
      transaction.recentBlockhash = blockhash;
      transaction.feePayer = this.keypair.publicKey;
      transaction.sign(this.keypair);
      return transaction;
    });
  }

  /**
   * 发送交易（转账）
   */
  async sendTransaction(toAddress, amount) {
    this.ensureInitialized();

    const toPubkey = new PublicKey(toAddress);
    const lamports = amount * LAMPORTS_PER_SOL;

    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: this.keypair.publicKey,
        toPubkey: toPubkey,
        lamports,
      })
    );

    const signature = await sendAndConfirmTransaction(
      this.connection,
      transaction,
      [this.keypair]
    );

    return signature;
  }

  /**
   * 获取交易历史
   */
  async getTransactionHistory(limit = 10) {
    this.ensureInitialized();

    const signatures = await this.connection.getSignaturesForAddress(
      this.keypair.publicKey,
      { limit }
    );

    const transactions = [];

    for (const sigInfo of signatures) {
      try {
        const tx = await this.connection.getTransaction(sigInfo.signature, {
          maxSupportedTransactionVersion: 0,
        });

        if (tx && tx.meta) {
          const accountKeys = tx.transaction.message.getAccountKeys();
          const fromPubkey = accountKeys.get(0);
          const toPubkey = accountKeys.get(1);

          const preBalance = tx.meta.preBalances[0] || 0;
          const postBalance = tx.meta.postBalances[0] || 0;
          const amount = Math.abs(preBalance - postBalance) / LAMPORTS_PER_SOL;

          transactions.push({
            signature: sigInfo.signature,
            blockTime: tx.blockTime,
            amount,
            from: fromPubkey?.toBase58() || '',
            to: toPubkey?.toBase58() || '',
            status: tx.meta.err ? 'failed' : 'success',
          });
        }
      } catch (error) {
        console.error('Error fetching transaction:', error);
      }
    }

    return transactions;
  }

  /**
   * 请求空投（测试网）
   */
  async requestAirdrop(amount = 1) {
    this.ensureInitialized();

    const signature = await this.connection.requestAirdrop(
      this.keypair.publicKey,
      amount * LAMPORTS_PER_SOL
    );

    await this.connection.confirmTransaction(signature);
    return signature;
  }

  /**
   * 获取注入脚本
   */
  getInjectedScript() {
    let script = readInjectedScript('solana');
    // 替换 RPC 端点占位符
    script = script.replace('__RPC_ENDPOINT__', this.config.rpcEndpoint);
    return script;
  }

  /**
   * 导出私钥（Base58 格式）
   */
  exportPrivateKey() {
    this.ensureInitialized();
    const bs58 = require('bs58');
    return bs58.encode(this.keypair.secretKey);
  }

  /**
   * 导出私钥数组
   */
  exportPrivateKeyArray() {
    this.ensureInitialized();
    return Array.from(this.keypair.secretKey);
  }

  /**
   * 从助记词推导密钥对
   * 注意：当前使用的是直接私钥，此方法用于未来支持助记词
   */
  async exportMnemonic() {
    // 注意：当前钱包是从私钥数组初始化的，没有助记词
    // 这里提供一个将私钥转换为助记词的方法（仅用于导出）
    this.ensureInitialized();
    
    // 由于是从私钥初始化的钱包，没有原始助记词
    // 返回提示信息
    throw new Error('此钱包是从私钥创建的，没有助记词。请导出私钥。');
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

export default SolanaWalletAdapter;

