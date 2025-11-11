# 钱包架构设计文档

## 概述

Mini Wallet 采用模块化、可扩展的架构设计，为未来支持多链打下了坚实基础。

## 架构分层

```
┌─────────────────────────────────────────┐
│           UI Layer (React Native)        │
│  ┌────────┐  ┌────────┐  ┌─────────┐   │
│  │ Home   │  │Transfer│  │ DApp    │   │
│  │ Screen │  │Screen  │  │ Browser │   │
│  └────────┘  └────────┘  └─────────┘   │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Hooks Layer                     │
│  ┌────────────────┐  ┌────────────────┐│
│  │ useWallet      │  │useWalletAdapter││
│  │  (Solana)      │  │   (Generic)    ││
│  └────────────────┘  └────────────────┘│
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│       Adapter Layer (多链抽象)           │
│  ┌──────────────────────────────────┐  │
│  │  WalletAdapterFactory            │  │
│  │  (工厂模式创建适配器)              │  │
│  └──────────────────────────────────┘  │
│              ┌─────┴─────┐              │
│  ┌───────────▼────┐  ┌───▼───────────┐ │
│  │ SolanaWallet   │  │ Ethereum      │ │
│  │   Adapter      │  │  Adapter      │ │
│  └────────────────┘  │  (Future)     │ │
│                      └───────────────┘ │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│       Service Layer (业务逻辑)           │
│  ┌────────────────┐  ┌────────────────┐│
│  │ WalletService  │  │WalletConnect   ││
│  │   (Solana)     │  │   Service      ││
│  └────────────────┘  └────────────────┘│
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│      External Layer (SDK & RPC)         │
│  ┌────────────────┐  ┌────────────────┐│
│  │ @solana/web3.js│  │ DApp WebView   ││
│  │   (Solana SDK) │  │  (Browser)     ││
│  └────────────────┘  └────────────────┘│
└─────────────────────────────────────────┘
```

## 核心组件

### 1. Adapter Layer（适配器层）

#### BaseWalletAdapter（基础适配器）
```javascript
class BaseWalletAdapter {
  // 所有链适配器必须实现的方法
  initialize()
  getChainName()
  getAddress()
  getBalance()
  signMessage()
  signTransaction()
  sendTransaction()
  getTransactionHistory()
  getInjectedScript()
}
```

**职责：**
- 定义统一的钱包接口
- 为不同区块链提供抽象层
- 强制子类实现必要方法

#### SolanaWalletAdapter（Solana 适配器）
```javascript
class SolanaWalletAdapter extends BaseWalletAdapter {
  // Solana 特有实现
  requestAirdrop()
  signAllTransactions()
  // ... 实现所有基类方法
}
```

**职责：**
- 实现 Solana 特定的钱包功能
- 包装 WalletService
- 提供 Solana 注入脚本

#### WalletAdapterFactory（工厂类）
```javascript
WalletAdapterFactory.getAdapter('solana')  // 获取 Solana 适配器
WalletAdapterFactory.getAdapter('ethereum') // 未来：以太坊适配器
```

**职责：**
- 管理适配器实例（单例模式）
- 根据链名创建对应适配器
- 提供支持的链列表

### 2. Hooks Layer（Hook 层）

#### useWalletAdapter（通用 Hook）
```javascript
const {
  currentChain,
  walletInfo,
  switchChain,
  transfer,
  signMessage,
} = useWalletAdapter('solana');
```

**特点：**
- 链无关的通用接口
- 支持动态切换链
- 统一的状态管理

#### useWallet（Solana Hook）
```javascript
const {
  walletInfo,
  transfer,
  requestAirdrop, // Solana 特有
} = useWallet();
```

**特点：**
- Solana 专用
- 向后兼容旧代码
- 基于 useWalletAdapter 实现

### 3. DApp Integration（DApp 集成）

#### 注入脚本管理
```
assets/injected-scripts/
  ├── solana.js       # Solana 钱包脚本
  └── ethereum.js     # 未来：以太坊脚本

utils/scriptReader.js # 脚本读取器
```

**特点：**
- 脚本与代码分离
- 易于维护和更新
- 支持多链注入

#### DApp Browser
```javascript
// 动态加载注入脚本
const adapter = WalletAdapterFactory.getAdapter(currentChain);
const script = adapter.getInjectedScript();
```

**特点：**
- 根据链自动注入对应脚本
- 未来可切换不同链
- 标准化的通信协议

## 多链支持设计

### 添加新链的步骤

#### 1. 创建适配器
```javascript
// services/adapters/EthereumWalletAdapter.js
class EthereumWalletAdapter extends BaseWalletAdapter {
  // 实现所有必需方法
}
```

#### 2. 创建注入脚本
```javascript
// utils/scriptReader.js
const ethereumScript = `
  window.ethereum = {
    request: async function({ method, params }) {
      // ... 实现
    }
  };
`;
```

#### 3. 注册到工厂
```javascript
// services/adapters/index.js
case 'ethereum':
  adapter = new EthereumWalletAdapter(config);
  break;
```

#### 4. 使用
```javascript
const { switchChain } = useWalletAdapter('solana');
await switchChain('ethereum'); // 切换到以太坊
```

## 目录结构

```
mini-wallet/
├── services/
│   ├── adapters/                    # 适配器层 🆕
│   │   ├── BaseWalletAdapter.js     # 基础适配器
│   │   ├── SolanaWalletAdapter.js   # Solana 实现
│   │   └── index.js                 # 工厂类
│   ├── WalletService.js             # Solana 服务
│   └── WalletConnectService.js      # DApp 连接
├── hooks/
│   ├── useWalletAdapter.js          # 通用 Hook 🆕
│   └── useWallet.js                 # Solana Hook（兼容）
├── utils/
│   └── scriptReader.js              # 脚本读取器 🆕
├── assets/
│   └── injected-scripts/            # 注入脚本 🆕
│       └── solana.js                # Solana 脚本
├── app/
│   └── dapp-browser.jsx             # DApp 浏览器
└── constants/
    └── wallet.js                    # 配置
```

## 设计模式

### 1. 适配器模式（Adapter Pattern）
- **目的：** 将不同区块链的接口统一
- **实现：** BaseWalletAdapter + 各链适配器
- **优势：** 客户端代码无需关心具体实现

### 2. 工厂模式（Factory Pattern）
- **目的：** 集中管理适配器实例创建
- **实现：** WalletAdapterFactory
- **优势：** 单例缓存、统一入口

### 3. 策略模式（Strategy Pattern）
- **目的：** 运行时动态切换链
- **实现：** useWalletAdapter 的 switchChain
- **优势：** 灵活切换不同区块链

## 扩展性

### 当前支持
- ✅ Solana 完整实现
- ✅ DApp 连接
- ✅ 签名和交易

### 未来扩展
- 🔲 Ethereum 支持
- 🔲 Binance Smart Chain
- 🔲 Polygon
- 🔲 多账户管理
- 🔲 硬件钱包集成

## 优势总结

### 1. 可维护性
- 清晰的分层架构
- 单一职责原则
- 代码复用性高

### 2. 可扩展性
- 易于添加新链
- 插件化设计
- 向后兼容

### 3. 可测试性
- 每层独立测试
- Mock 友好
- 依赖注入

### 4. 开发效率
- 统一的接口
- 减少重复代码
- 模块化开发

## 配置管理

### 链配置示例
```javascript
const CHAIN_CONFIGS = {
  solana: {
    rpcEndpoint: 'http://localhost:8899',
    privateKey: [...],
  },
  ethereum: {
    rpcEndpoint: 'http://localhost:8545',
    privateKey: '0x...',
  },
};
```

### 动态配置
```javascript
WalletAdapterFactory.getAdapter('solana', customConfig);
```

## 性能优化

### 1. 单例模式
- 适配器实例复用
- 避免重复初始化

### 2. 懒加载
- 按需创建适配器
- 延迟加载脚本

### 3. 缓存策略
- 钱包信息缓存
- 交易历史缓存

## 安全考虑

### 1. 私钥管理
- 不同链独立密钥
- 加密存储（未来）
- 安全传输

### 2. DApp 隔离
- 沙箱环境
- 权限控制
- 用户确认

## 总结

这个架构设计实现了：
- ✅ **高内聚低耦合** - 每层职责清晰
- ✅ **开放封闭原则** - 易扩展不易修改
- ✅ **依赖倒置** - 依赖抽象而非具体实现
- ✅ **面向未来** - 为多链支持做好准备

通过这个架构，添加新的区块链支持变得非常简单，只需要：
1. 创建新的适配器类
2. 添加注入脚本
3. 注册到工厂类

无需修改现有代码，真正实现了可扩展性！

