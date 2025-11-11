/**
 * Solana 钱包注入脚本
 * 
 * 这是一个纯 JavaScript 文件，可以正常编辑
 * 导出为字符串供 WebView 注入使用
 */

const script = `
(function() {
  'use strict';

  // 创建 Solana 钱包适配器
  window.solana = {
    isConnected: false,
    publicKey: null,
    
    // 请求 ID 计数器
    _requestId: 0,
    _pendingRequests: {},
    
    /**
     * 发送请求到钱包
     * @private
     */
    _sendRequest: function(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = ++this._requestId;
        this._pendingRequests[id] = { resolve, reject };
        
        // 发送消息到 React Native
        window.ReactNativeWebView.postMessage(JSON.stringify({
          id,
          method,
          params,
        }));
        
        // 设置超时（30秒）
        setTimeout(() => {
          if (this._pendingRequests[id]) {
            delete this._pendingRequests[id];
            reject(new Error('Request timeout'));
          }
        }, 30000);
      });
    },
    
    /**
     * 连接钱包
     * @returns {Promise<{publicKey: string}>}
     */
    connect: async function() {
      try {
        const result = await this._sendRequest('connect');
        this.isConnected = true;
        this.publicKey = result.publicKey;
        
        // 触发连接事件
        window.dispatchEvent(new CustomEvent('solana:connected', { 
          detail: { publicKey: result.publicKey } 
        }));
        
        return { publicKey: result.publicKey };
      } catch (error) {
        console.error('Solana wallet connect error:', error);
        throw error;
      }
    },
    
    /**
     * 断开连接
     * @returns {Promise<void>}
     */
    disconnect: async function() {
      try {
        await this._sendRequest('disconnect');
        this.isConnected = false;
        this.publicKey = null;
        
        // 触发断开事件
        window.dispatchEvent(new CustomEvent('solana:disconnected'));
      } catch (error) {
        console.error('Solana wallet disconnect error:', error);
        throw error;
      }
    },
    
    /**
     * 签名消息
     * @param {string} message 要签名的消息
     * @returns {Promise<{signature: string, publicKey: string}>}
     */
    signMessage: async function(message) {
      try {
        if (!this.isConnected) {
          throw new Error('Wallet not connected');
        }
        return await this._sendRequest('signMessage', { message });
      } catch (error) {
        console.error('Solana wallet signMessage error:', error);
        throw error;
      }
    },
    
    /**
     * 签名交易
     * @param {string} transaction Base64 编码的交易
     * @returns {Promise<{transaction: string}>}
     */
    signTransaction: async function(transaction) {
      try {
        if (!this.isConnected) {
          throw new Error('Wallet not connected');
        }
        return await this._sendRequest('signTransaction', { transaction });
      } catch (error) {
        console.error('Solana wallet signTransaction error:', error);
        throw error;
      }
    },
    
    /**
     * 签名并发送交易
     * @param {string} transaction Base64 编码的交易
     * @returns {Promise<{signature: string}>}
     */
    signAndSendTransaction: async function(transaction) {
      try {
        if (!this.isConnected) {
          throw new Error('Wallet not connected');
        }
        return await this._sendRequest('signAndSendTransaction', { transaction });
      } catch (error) {
        console.error('Solana wallet signAndSendTransaction error:', error);
        throw error;
      }
    },
    
    /**
     * 签名所有交易
     * @param {string[]} transactions Base64 编码的交易数组
     * @returns {Promise<{transactions: string[]}>}
     */
    signAllTransactions: async function(transactions) {
      try {
        if (!this.isConnected) {
          throw new Error('Wallet not connected');
        }
        return await this._sendRequest('signAllTransactions', { transactions });
      } catch (error) {
        console.error('Solana wallet signAllTransactions error:', error);
        throw error;
      }
    },
  };
  
  /**
   * 监听来自 React Native 的响应
   */
  window.addEventListener('message', function(event) {
    const message = event.data;
    if (message && message.id && window.solana._pendingRequests[message.id]) {
      const { resolve, reject } = window.solana._pendingRequests[message.id];
      delete window.solana._pendingRequests[message.id];
      
      if (message.error) {
        reject(new Error(message.error));
      } else {
        resolve(message.result);
      }
    }
  });
  
  // 标记 Solana 钱包已注入
  window.solana.isPhantom = false;
  window.solana.isMiniWallet = true;
  
  // 添加 RPC 端点配置（注入时会被替换）
  window.solana.rpcEndpoint = '__RPC_ENDPOINT__';
  
  console.log('✅ Solana wallet injected successfully');
  console.log('RPC Endpoint:', window.solana.rpcEndpoint);
  
  // 触发就绪事件
  window.dispatchEvent(new Event('solana:ready'));
})();

true;
`;

export default script;
