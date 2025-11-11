# 注入脚本目录

这个目录包含将被注入到 DApp WebView 中的纯 JavaScript 文件。

## 📝 文件命名规范

- 文件名格式：`{chain}-wallet.js`
- 示例：`solana-wallet.js`, `ethereum-wallet.js`

## ✨ 为什么这样设计？

### 完整的 JavaScript 文件体验

现在注入脚本是**纯 JS 文件**，不是模板字符串！

```javascript
// ✅ 这是一个标准的 JS 文件
// utils/injected-scripts/solana-wallet.js

(function() {
  'use strict';
  
  window.solana = {
    connect: async function() {
      // 完整的 IDE 支持
      // 完整的语法高亮
      // 可以正常格式化
      // 可以运行 ESLint
    }
  };
})();
```

### 优势

1. ✅ **完整的 IDE 支持** - 语法高亮、自动补全、格式化
2. ✅ **更好的错误检测** - ESLint、TypeScript 检查
3. ✅ **易于维护** - 像普通 JS 文件一样编辑
4. ✅ **清晰的结构** - 每个链一个独立文件
5. ✅ **版本控制友好** - Git diff 更清晰

## 🚀 如何添加新链

### 1. 创建注入脚本文件

```bash
# 创建新的钱包脚本
touch utils/injected-scripts/ethereum-wallet.js
```

### 2. 编写标准的 JavaScript 代码

```javascript
// utils/injected-scripts/ethereum-wallet.js
(function() {
  'use strict';
  
  window.ethereum = {
    isMetaMask: false,
    isMiniWallet: true,
    
    request: async function({ method, params }) {
      // 实现以太坊钱包接口
      switch (method) {
        case 'eth_requestAccounts':
          return await this._sendRequest('connect');
        case 'eth_sign':
          return await this._sendRequest('signMessage', params);
        default:
          throw new Error(`Unsupported method: ${method}`);
      }
    },
    
    _sendRequest: function(method, params = {}) {
      return new Promise((resolve, reject) => {
        window.ReactNativeWebView.postMessage(JSON.stringify({
          method,
          params,
        }));
      });
    },
  };
  
  console.log('✅ Ethereum wallet injected');
})();

true;
```

### 3. 在 scriptReader.js 中注册

```javascript
// utils/scriptReader.js
const solanaScript = require('./injected-scripts/solana-wallet.js');
const ethereumScript = require('./injected-scripts/ethereum-wallet.js'); // 添加

const scripts = {
  solana: solanaScript,
  ethereum: ethereumScript, // 添加
};
```

### 4. 创建适配器

```javascript
// services/adapters/EthereumWalletAdapter.js
import { readInjectedScript } from '../../utils/scriptReader';

class EthereumWalletAdapter extends BaseWalletAdapter {
  getInjectedScript() {
    return readInjectedScript('ethereum');
  }
}
```

## 📋 脚本结构模板

```javascript
/**
 * {Chain} 钱包注入脚本
 */
(function() {
  'use strict';

  // 创建钱包对象
  window.{walletName} = {
    // 状态
    isConnected: false,
    
    // 请求 ID 管理
    _requestId: 0,
    _pendingRequests: {},
    
    /**
     * 发送请求到钱包
     */
    _sendRequest: function(method, params = {}) {
      return new Promise((resolve, reject) => {
        const id = ++this._requestId;
        this._pendingRequests[id] = { resolve, reject };
        
        window.ReactNativeWebView.postMessage(JSON.stringify({
          id,
          method,
          params,
        }));
        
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
     */
    connect: async function() {
      const result = await this._sendRequest('connect');
      this.isConnected = true;
      return result;
    },
    
    /**
     * 签名消息
     */
    signMessage: async function(message) {
      return await this._sendRequest('signMessage', { message });
    },
  };
  
  /**
   * 监听响应
   */
  window.addEventListener('message', function(event) {
    const message = event.data;
    if (message && message.id && window.{walletName}._pendingRequests[message.id]) {
      const { resolve, reject } = window.{walletName}._pendingRequests[message.id];
      delete window.{walletName}._pendingRequests[message.id];
      
      if (message.error) {
        reject(new Error(message.error));
      } else {
        resolve(message.result);
      }
    }
  });
  
  console.log('✅ {Chain} wallet injected successfully');
})();

true; // WebView 需要返回值
```

## 🛠️ 技术实现

### Metro Transformer

我们使用自定义的 Metro transformer 来处理注入脚本：

```javascript
// scripts/inject-transformer.js
module.exports.transform = function({ src, filename, options }) {
  // 检查是否是注入脚本
  if (filename.includes('injected-scripts') && filename.endsWith('-wallet.js')) {
    // 读取文件内容
    const content = fs.readFileSync(filename, 'utf8');
    // 转换为模块导出
    const code = `module.exports = ${JSON.stringify(content)};`;
    return upstreamTransformer.transform({ src: code, filename, options });
  }
  return upstreamTransformer.transform({ src, filename, options });
};
```

### 工作流程

```
1. 编写 solana-wallet.js（纯 JS 文件）
         ↓
2. Metro transformer 读取文件内容
         ↓
3. 将内容转换为字符串并作为模块导出
         ↓
4. scriptReader 导入并使用
         ↓
5. 注入到 WebView
```

## 🎯 编辑体验

现在你可以：

```javascript
// ✅ 正常编辑 JS 文件
window.solana = {
  connect: async function() {
    // IDE 会提供完整的支持
    const result = await this._sendRequest('connect');
    return result;
  }
};

// ✅ 使用 ESLint
// ✅ 使用 Prettier 格式化
// ✅ 享受语法高亮
// ✅ 获得错误提示
```

## 🔍 调试技巧

### 在 DApp 中调试

```javascript
// DApp 控制台
console.log('Wallet object:', window.solana);
console.log('Is connected:', window.solana.isConnected);
```

### 查看注入的脚本

在 React Native 控制台中，你会看到：
```
✅ Solana wallet injected successfully
```

### 测试新方法

1. 在 `solana-wallet.js` 中添加方法
2. 保存文件
3. 重启 Expo 开发服务器
4. 刷新 WebView
5. 测试新功能

## 📚 相关文件

- `utils/injected-scripts/solana-wallet.js` - Solana 注入脚本
- `utils/scriptReader.js` - 脚本加载器
- `scripts/inject-transformer.js` - Metro transformer
- `metro.config.js` - Metro 配置
- `services/adapters/SolanaWalletAdapter.js` - Solana 适配器

## 💡 最佳实践

1. **使用 IIFE** - 避免污染全局作用域
2. **严格模式** - 使用 `'use strict'`
3. **错误处理** - 所有异步操作都要 try-catch
4. **超时机制** - 防止请求挂起
5. **事件通知** - 使用 CustomEvent 通知状态变化
6. **命名规范** - 私有方法使用 `_` 前缀
7. **注释完整** - 清晰的 JSDoc 注释

## 🎉 优势总结

现在的方案：
- ✅ 纯 JavaScript 文件
- ✅ 完整的 IDE 支持
- ✅ 易于维护和扩展
- ✅ 清晰的文件结构
- ✅ 自动构建集成

你可以像编辑普通 JavaScript 文件一样维护注入脚本了！
