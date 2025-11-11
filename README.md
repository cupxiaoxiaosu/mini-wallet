# Mini Wallet - 多链钱包应用

<div align="center">

**一个基于 React Native 和 Expo 的多链钱包应用，支持 Solana 和 Ethereum**

[功能特性](#功能特性) • [快速开始](#快速开始) • [项目结构](#项目结构) • [开发指南](#开发指南)

</div>

---

## 📱 应用截图

<div align="center">

### 钱包主页 & 链切换
<img src="images/微信图片_20251111231425_9_2.jpg" width="250" alt="钱包主页"/>
<img src="images/微信图片_20251111231426_10_2.jpg" width="250" alt="链切换"/>
<img src="images/微信图片_20251111231427_11_2.jpg" width="250" alt="以太坊"/>

### 转账 & 接收 & 历史
<img src="images/微信图片_20251111231427_12_2.jpg" width="250" alt="转账"/>
<img src="images/微信图片_20251111231428_13_2.jpg" width="250" alt="接收"/>
<img src="images/微信图片_20251111231429_14_2.jpg" width="250" alt="历史"/>

### DApp 浏览器 & 设置
<img src="images/微信图片_20251111231430_15_2.jpg" width="250" alt="DApp浏览器"/>
<img src="images/微信图片_20251111231431_16_2.jpg" width="250" alt="设置"/>

</div>

---

## ✨ 功能特性

### 🔗 多链支持
- ✅ **Solana** - 完整支持 Solana 链操作
- ✅ **Ethereum** - 完整支持 Ethereum 链操作
- ✅ **一键切换** - 在不同区块链网络间无缝切换
- ✅ **动态适配** - 每条链独立地址、余额和交易

### 💰 核心钱包功能
- ✅ 查看钱包地址和余额
- ✅ 转账功能（SOL/ETH）
- ✅ 交易历史记录（中文界面）
- ✅ 接收地址二维码
- ✅ 空投功能（Solana 测试网）
- ✅ 导出私钥和助记词

### 🌐 DApp 连接
- ✅ 内置 DApp 浏览器
- ✅ 完整的 Solana 钱包标准接口
  - `signMessage` - 签名消息
  - `signTransaction` - 签名交易
  - `signAndSendTransaction` - 签名并发送
  - `signAllTransactions` - 批量签名
- ✅ Ethereum Provider (EIP-1193)
  - `eth_requestAccounts`
  - `eth_sendTransaction`
  - `personal_sign`
- ✅ 自定义签名确认弹窗
- ✅ Next.js 示例 DApp

### 🎨 用户体验
- ✅ 完整中文界面
- ✅ 现代化 UI 设计
- ✅ 下拉刷新
- ✅ 加载状态反馈
- ✅ 友好的错误提示

---

## 🚀 快速开始

### 前置要求

1. **Node.js** (推荐 v18+)
   ```bash
   node --version  # 确认安装
   ```

2. **Expo CLI**
   ```bash
   npm install -g expo-cli
   ```

3. **Solana 本地节点**（可选，用于 Solana 测试）
   ```bash
   # 安装 Solana CLI
   sh -c "$(curl -sSfL https://release.solana.com/stable/install)"
   
   # 启动测试验证器
   solana-test-validator
   ```

4. **移动设备或模拟器**
   - iOS: Xcode 和 iOS 模拟器
   - Android: Android Studio 和 Android 模拟器
   - 或安装 Expo Go App 在真机上运行

---

### 📦 安装步骤

1. **克隆项目**
   ```bash
   git clone <your-repo-url>
   cd mini-wallet
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **配置私钥**（可选）
   
   编辑 `constants/wallet.js`，配置你的私钥：
   ```javascript
   export const SOLANA_PRIVATE_KEY = [91, 205, 190, ...]; // Solana 私钥数组
   export const ETHEREUM_PRIVATE_KEY = '0x...';           // Ethereum 私钥
   ```

4. **配置 RPC 节点**（可选）
   
   默认配置：
   ```javascript
   // Solana
   rpcEndpoint: 'http://localhost:8899'  // 本地搭建测试网
   
   // Ethereum  
   rpcEndpoint: 'http://localhost:8545'  // 本地搭建测试网
   ```
   
   可修改为：
   - **Solana Devnet**: `https://api.devnet.solana.com`
   - **Ethereum Sepolia**: `https://rpc.sepolia.org`

---

### 🎬 启动应用

#### 方式一：开发服务器（推荐）
```bash
npm start
# 或
npx expo start
```

然后选择：
- 按 `i` 启动 iOS 模拟器
- 按 `a` 启动 Android 模拟器
- 按 `w` 在浏览器中打开
- 扫描二维码在 Expo Go 中打开

#### 方式二：直接启动模拟器
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

#### 方式三：清除缓存启动
```bash
npx expo start --clear
```

---

### 🌐 启动示例 DApp（可选）

项目包含一个 Next.js 示例 DApp：

```bash
cd dapps
npm install
npm run dev
```

然后在钱包的 DApp 浏览器中访问：`http://localhost:3000`

---

## 📂 项目结构

```
mini-wallet/
├── 📱 app/                          # 应用页面
│   ├── (tabs)/                     # 底部标签页
│   │   ├── index.tsx               # 钱包首页（多链切换）
│   │   └── explore.tsx             # 设置页（导出私钥）
│   ├── transfer.jsx                # 转账页面
│   ├── history.jsx                 # 交易历史
│   ├── receive.jsx                 # 接收地址
│   ├── dapp-browser/               # DApp 浏览器
│   │   ├── index.jsx               # 主容器
│   │   ├── components/             # 子组件
│   │   └── hooks/                  # 自定义 Hooks
│   └── _layout.tsx                 # 根布局
│
├── ⚙️ services/                     # 业务逻辑层
│   └── adapters/                   # 区块链适配器
│       ├── BaseWalletAdapter.js    # 基础接口
│       ├── SolanaWalletAdapter.js  # Solana 实现
│       ├── EthereumWalletAdapter.js # Ethereum 实现
│       └── index.js                # 适配器工厂
│
├── 🎣 hooks/                        # React Hooks
│   ├── useWallet.js                # Solana 钱包 Hook
│   └── useWalletAdapter.js         # 多链适配器 Hook
│
├── 🧩 components/                   # UI 组件
│   ├── ChainSwitcher.jsx           # 链切换器
│   ├── ExportKeyModal.jsx          # 导出私钥弹窗
│   └── SignConfirmModal.jsx        # 签名确认弹窗
│
├── 🛠️ utils/                        # 工具函数
│   ├── scriptReader.js             # 脚本读取器
│   └── injected-scripts/           # 注入脚本
│       ├── solana-wallet.js        # Solana Provider
│       └── ethereum-wallet.js      # Ethereum Provider
│
├── ⚙️ constants/                    # 常量配置
│   └── wallet.js                   # 钱包配置（私钥、RPC）
│
├── 🌐 dapps/                        # 示例 DApp（Next.js）
│   ├── app/                        # Next.js 页面
│   ├── components/                 # DApp 组件
│   └── package.json
│
├── 📸 images/                       # 应用截图
├── 🔧 polyfills.js                  # React Native polyfills
├── 📋 metro.config.js               # Metro 配置
├── 📄 package.json                  # 项目依赖
└── 📖 README.md                     # 项目文档
```

---

## 🔧 技术栈

### 核心框架
- **React Native** 0.81.5 - 跨平台移动应用框架
- **Expo** SDK 54 - React Native 开发工具链
- **Expo Router** - 文件系统路由

### 区块链 SDK
- **@solana/web3.js** ^1.98.4 - Solana JavaScript SDK
- **ethers** ^6.15.0 - Ethereum JavaScript 库

### UI 组件
- **react-native-qrcode-svg** - 二维码生成
- **react-native-webview** - DApp 浏览器
- **react-native-svg** - SVG 支持

### 加密库
- **tweetnacl** - Ed25519 签名
- **@noble/hashes** - 哈希算法
- **@noble/curves** - 椭圆曲线
- **bip39** - 助记词
- **ed25519-hd-key** - HD 密钥派生

---

## 💡 核心功能说明

### 1️⃣ 多链切换
在首页顶部点击当前链（如 "◎ Solana"），弹出链选择器：
- 选择 Solana 或 Ethereum
- 自动更新地址、余额和可用功能
- 空投功能仅在 Solana 显示

### 2️⃣ 转账功能
1. 点击"转账"按钮
2. 输入接收地址
3. 输入转账金额（可点击"最大"按钮）
4. 查看预估手续费
5. 确认转账

### 3️⃣ 交易历史
- 显示最近 20 笔交易
- 下拉刷新更新
- 显示交易状态（✅/❌）
- 显示发送方、接收方、金额、时间

### 4️⃣ 接收功能
- 显示二维码供扫描
- 显示完整钱包地址
- 地址可长按选择复制

### 5️⃣ DApp 浏览器
- 输入 DApp URL 或使用快捷链接
- 自动连接钱包
- 支持签名消息和交易
- 自定义确认弹窗

### 6️⃣ 导出私钥
在设置页面：
1. 点击"导出私钥"
2. 两次确认
3. 查看 Base58 格式或数组格式
4. 可复制到剪贴板

---

## 🔐 安全注意事项

### ⚠️ 重要提示

1. **本项目为 MVP 演示版本**
   - 仅用于学习和开发测试
   - 不建议在生产环境使用
   - 不建议存储大额资产

2. **私钥管理**
   - 私钥当前明文存储在 `constants/wallet.js`
   - 生产环境应使用：
     - 设备安全存储（Keychain/KeyStore）
     - 加密存储
     - 硬件钱包集成

3. **网络安全**
   - 默认连接本地测试网络
   - 使用主网前请充分测试
   - 注意 RPC 节点的可信度

4. **代码审计**
   - DApp 连接前请审查其代码
   - 签名前仔细检查交易内容
   - 不要连接不可信的 DApp

---

## 🐛 故障排除

### 问题 1: 应用启动失败
```bash
# 清除缓存重启
npx expo start --clear

# 重新安装依赖
rm -rf node_modules
npm install
```

### 问题 2: 无法连接本地节点
**Solana:**
```bash
# 检查节点是否运行
solana-test-validator

# Android 模拟器使用
# 修改 constants/wallet.js 中的 RPC 为：
# http://10.0.2.2:8899
```

**Ethereum:**
```bash
# 使用 Hardhat 本地节点
npx hardhat node
```

### 问题 3: Metro bundler 端口被占用
```bash
# Windows
npx kill-port 8081

# macOS/Linux
lsof -ti:8081 | xargs kill
```

### 问题 4: 转账失败
- ✅ 确认余额充足（包括手续费）
- ✅ 检查接收地址格式
- ✅ 确认网络连接正常
- ✅ 查看控制台错误日志

### 问题 5: DApp 无法连接
- ✅ 检查 DApp URL 是否正确
- ✅ 确认 DApp 已启动
- ✅ 查看 WebView 控制台日志

---

## 📚 开发指南

### 添加新的区块链支持

1. **创建适配器**
   ```javascript
   // services/adapters/NewChainAdapter.js
   import BaseWalletAdapter from './BaseWalletAdapter';
   
   export default class NewChainAdapter extends BaseWalletAdapter {
     async initialize() { /* ... */ }
     getAddress() { /* ... */ }
     async getBalance() { /* ... */ }
     // 实现其他必需方法
   }
   ```

2. **注册到工厂**
   ```javascript
   // services/adapters/index.js
   import NewChainAdapter from './NewChainAdapter';
   
   static getAdapter(chain) {
     switch (chain) {
       case 'newchain':
         return new NewChainAdapter(config);
       // ...
     }
   }
   ```

3. **添加配置**
   ```javascript
   // constants/wallet.js
   export const CHAIN_CONFIGS = {
     newchain: {
       name: 'New Chain',
       symbol: 'NEW',
       icon: '🆕',
       rpcEndpoint: 'http://...',
     }
   };
   ```

4. **创建注入脚本**
   ```javascript
   // utils/injected-scripts/newchain-wallet.js
   export default `
     window.newchain = {
       connect: () => { /* ... */ },
       // ...
     };
   `;
   ```

### 自定义 DApp 开发

参考 `dapps/` 目录中的示例项目：

1. 检测钱包：
   ```javascript
   if (window.solana || window.ethereum) {
     // 钱包已注入
   }
   ```

2. 连接钱包：
   ```javascript
   await window.solana.connect();
   ```

3. 签名消息：
   ```javascript
   const signature = await window.solana.signMessage(message);
   ```

4. 发送交易：
   ```javascript
   const txid = await window.solana.signAndSendTransaction(transaction);
   ```

---

## 🚧 未来计划

### 即将支持
- [ ] 更多区块链（BTC, BSC, Polygon 等）
- [ ] NFT 展示和转移
- [ ] Token 代币管理
- [ ] 多账户管理
- [ ] 生物识别认证
- [ ] 交易通知推送

### 长期规划
- [ ] DEX 集成
- [ ] DeFi 协议支持
- [ ] 跨链桥接
- [ ] 硬件钱包集成
- [ ] WalletConnect 支持
- [ ] 云备份

---

## 📄 许可证

MIT License

---

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

## 📞 联系方式

- 项目地址: [GitHub](your-repo-url)
- 问题反馈: [Issues](your-repo-url/issues)

---

<div align="center">

**⭐ 如果这个项目对你有帮助，请给一个星标！**

Made with ❤️ by Solana & Ethereum Community

</div>
