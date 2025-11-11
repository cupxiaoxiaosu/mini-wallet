# Mini Wallet DApp - Next.js 版本

这是一个基于 Next.js 的 Solana DApp 示例，用于测试 Mini Wallet 的钱包连接功能。

## 🚀 技术栈

- **Next.js 15** - React 框架
- **React 19** - UI 库
- **Tailwind CSS** - 样式框架
- **@solana/web3.js** - Solana SDK
- **App Router** - Next.js 13+ 路由

## ✨ 功能特性

- ✅ 连接/断开钱包
- ✅ 签名消息
- ✅ 发送交易（真实的链上交易）
- ✅ 现代化的 UI 设计
- ✅ 组件化架构
- ✅ 响应式布局
- ✅ 实时状态管理

## 📦 安装依赖

```bash
cd dapps
npm install
```

## 🛠️ 开发

```bash
npm run dev
```

DApp 将运行在 http://localhost:3000

## 🏗️ 生产构建

```bash
npm run build
npm start
```

## 📁 项目结构

```
dapps/
├── app/
│   ├── layout.jsx          # 根布局
│   ├── page.jsx            # 主页
│   └── globals.css         # 全局样式
├── components/
│   ├── WalletConnect.jsx   # 钱包连接组件
│   ├── SignMessage.jsx     # 签名消息组件
│   └── SendTransaction.jsx # 发送交易组件
├── public/                 # 静态资源
├── next.config.js          # Next.js 配置
├── tailwind.config.js      # Tailwind 配置
└── package.json            # 依赖配置
```

## 🔌 与钱包集成

### 1. 在钱包中打开

在 Mini Wallet 应用中：
1. 点击主页的 "DApp 浏览器"
2. 自动加载 Next.js DApp (http://localhost:3000)
3. 钱包会自动注入 `window.solana` 对象

### 2. 钱包 API

```javascript
// 连接钱包
const result = await window.solana.connect();
console.log('Public key:', result.publicKey);

// 签名消息
const signature = await window.solana.signMessage('Hello');

// 签名并发送交易
const txResult = await window.solana.signAndSendTransaction(txBase64);
```

### 3. RPC 端点自动配置

钱包会自动注入 RPC 端点配置：

```javascript
const rpcEndpoint = window.solana.rpcEndpoint;
// 例如: 'http://192.168.0.106:8899'
```

## 🎨 组件说明

### WalletConnect 组件

处理钱包连接和断开：

```jsx
<WalletConnect
  connected={boolean}
  publicKey={string}
  onConnect={(publicKey) => {}}
  onDisconnect={() => {}}
/>
```

### SignMessage 组件

签名任意消息：

```jsx
<SignMessage
  connected={boolean}
  publicKey={string}
/>
```

### SendTransaction 组件

构建和发送 Solana 交易：

```jsx
<SendTransaction
  connected={boolean}
  publicKey={string}
  rpcEndpoint={string}
/>
```

## 🎯 开发指南

### 添加新功能

1. **创建新组件**

```bash
touch components/NewFeature.jsx
```

2. **编写组件**

```jsx
'use client';

export default function NewFeature({ connected }) {
  const handleAction = async () => {
    if (!connected) {
      alert('请先连接钱包');
      return;
    }
    
    // 调用钱包 API
    const result = await window.solana.someMethod();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      {/* 组件内容 */}
    </div>
  );
}
```

3. **在页面中使用**

```jsx
// app/page.jsx
import NewFeature from '../components/NewFeature';

export default function Home() {
  return (
    <>
      {/* ... */}
      <NewFeature connected={connected} />
    </>
  );
}
```

### 调用更多钱包方法

```javascript
// 签名交易（不发送）
const signed = await window.solana.signTransaction(txBase64);

// 批量签名
const signed = await window.solana.signAllTransactions([tx1, tx2]);
```

## 🔍 调试技巧

### 浏览器控制台

在 WebView 中，所有 console.log 都会显示：

```javascript
console.log('Wallet available:', window.solana);
console.log('Connected:', window.solana?.isConnected);
console.log('RPC:', window.solana?.rpcEndpoint);
```

### React DevTools

Next.js 支持 React DevTools，可以检查组件状态。

## 📝 环境变量（可选）

创建 `.env.local` 文件：

```env
NEXT_PUBLIC_RPC_ENDPOINT=http://localhost:8899
NEXT_PUBLIC_NETWORK=localnet
```

使用：

```javascript
const rpcEndpoint = process.env.NEXT_PUBLIC_RPC_ENDPOINT;
```

## 🎨 样式定制

### Tailwind 配置

编辑 `tailwind.config.js`：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#6366f1',   // 修改主色调
        secondary: '#10b981', // 修改次色调
      },
    },
  },
}
```

### 全局样式

编辑 `app/globals.css`：

```css
body {
  @apply bg-gradient-to-br from-indigo-500 via-purple-500 to-purple-600;
}
```

## 🚀 部署

### Vercel 部署

```bash
npm install -g vercel
vercel
```

### 静态导出

```bash
npm run build
# 生成静态 HTML 文件到 /out 目录
```

## 📚 相关资源

- [Next.js 文档](https://nextjs.org/docs)
- [Solana Web3.js 文档](https://solana-labs.github.io/solana-web3.js/)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)

## 🔧 故障排查

### DApp 无法加载

1. 确保 Next.js 开发服务器正在运行：`npm run dev`
2. 检查端口 3000 是否被占用
3. 确认 URL 正确：`http://localhost:3000`

### 钱包未注入

1. 确保在钱包应用的 DApp 浏览器中打开
2. 检查 console.log 是否显示 "Solana wallet injected"
3. 查看 `window.solana` 是否存在

### 交易失败

1. 确认 Solana 测试验证器正在运行
2. 检查余额是否充足
3. 查看控制台错误信息
4. 确认 RPC 端点正确

## 📦 旧版 HTML

旧的 HTML 版本保留在 `index.html.backup`，可供参考。

## 🎉 优势

相比纯 HTML 版本，Next.js 版本提供：

- ✅ 组件化开发
- ✅ 热重载
- ✅ TypeScript 支持（可选）
- ✅ 优化的生产构建
- ✅ 更好的开发体验
- ✅ 代码分割
- ✅ SEO 优化
