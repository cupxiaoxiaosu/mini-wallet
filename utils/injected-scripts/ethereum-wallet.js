/**
 * Ethereum 钱包注入脚本
 * 提供标准的 window.ethereum 钱包接口
 */

const script = `
(function() {
  'use strict';

  // 创建 Ethereum 钱包适配器
  window.ethereum = {
    isMetaMask: false,
    isMiniWallet: true,
    isConnected: false,
    selectedAddress: null,
    chainId: '0x1', // Mainnet, 可以动态设置
    
    // 请求 ID 计数器
    _requestId: 0,
    _pendingRequests: {},
    
    /**
     * 发送请求到钱包
     * @private
     */
    _sendRequest: function(method, params = []) {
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
     * EIP-1193 标准 request 方法
     * @param {object} args - { method, params }
     * @returns {Promise<any>}
     */
    request: async function(args) {
      const { method, params = [] } = args;
      
      try {
        switch (method) {
          case 'eth_requestAccounts':
            return await this._connect();
            
          case 'eth_accounts':
            return this.isConnected ? [this.selectedAddress] : [];
            
          case 'eth_chainId':
            return this.chainId;
            
          case 'personal_sign':
            return await this._sendRequest('signMessage', { message: params[0] });
            
          case 'eth_signTransaction':
            return await this._sendRequest('signTransaction', { transaction: params[0] });
            
          case 'eth_sendTransaction':
            return await this._sendRequest('signAndSendTransaction', { transaction: params[0] });
            
          default:
            throw new Error(\`Unsupported method: \${method}\`);
        }
      } catch (error) {
        console.error('Ethereum request error:', error);
        throw error;
      }
    },
    
    /**
     * 连接钱包（内部方法）
     * @private
     */
    _connect: async function() {
      try {
        const result = await this._sendRequest('connect');
        this.isConnected = true;
        this.selectedAddress = result.address || result.publicKey;
        
        // 触发连接事件
        window.dispatchEvent(new CustomEvent('ethereum:connected', { 
          detail: { address: this.selectedAddress } 
        }));
        
        // 触发 accountsChanged 事件
        this._emit('accountsChanged', [this.selectedAddress]);
        
        return [this.selectedAddress];
      } catch (error) {
        console.error('Ethereum wallet connect error:', error);
        throw error;
      }
    },
    
    /**
     * 断开连接
     */
    disconnect: async function() {
      try {
        await this._sendRequest('disconnect');
        this.isConnected = false;
        this.selectedAddress = null;
        
        // 触发断开事件
        window.dispatchEvent(new CustomEvent('ethereum:disconnected'));
        this._emit('accountsChanged', []);
      } catch (error) {
        console.error('Ethereum wallet disconnect error:', error);
        throw error;
      }
    },
    
    /**
     * 事件监听器
     */
    _listeners: {},
    
    on: function(event, callback) {
      if (!this._listeners[event]) {
        this._listeners[event] = [];
      }
      this._listeners[event].push(callback);
    },
    
    removeListener: function(event, callback) {
      if (this._listeners[event]) {
        this._listeners[event] = this._listeners[event].filter(cb => cb !== callback);
      }
    },
    
    _emit: function(event, data) {
      if (this._listeners[event]) {
        this._listeners[event].forEach(callback => callback(data));
      }
    },
  };
  
  /**
   * 监听来自 React Native 的响应
   */
  window.addEventListener('message', function(event) {
    const message = event.data;
    if (message && message.id && window.ethereum._pendingRequests[message.id]) {
      const { resolve, reject } = window.ethereum._pendingRequests[message.id];
      delete window.ethereum._pendingRequests[message.id];
      
      if (message.error) {
        reject(new Error(message.error));
      } else {
        resolve(message.result);
      }
    }
  });
  
  // 添加 RPC 端点配置
  window.ethereum.rpcEndpoint = '__RPC_ENDPOINT__';
  
  console.log('✅ Ethereum wallet injected successfully');
  console.log('RPC Endpoint:', window.ethereum.rpcEndpoint);
  
  // 触发就绪事件
  window.dispatchEvent(new Event('ethereum:ready'));
})();

true;
`;

export default script;

