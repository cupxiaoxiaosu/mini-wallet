# 🚀 快速开始指南

## 启动 DApp

### 1. 安装依赖（首次运行）

```bash
cd dapps
npm install
```

### 2. 启动开发服务器

```bash
npm run dev
```

DApp 将运行在: **http://localhost:3000**

## 启动钱包

### 在另一个终端窗口：

```bash
cd ..
npm start
```

## 🎯 完整测试流程

### 1. 启动服务

**终端 1 - Solana 测试验证器：**
```bash
solana-test-validator
```

**终端 2 - DApp (Next.js)：**
```bash
cd dapps
npm run dev
```

**终端 3 - 钱包 (Expo)：**
```bash
cd ..
npm start
```

### 2. 在钱包中测试

1. 打开钱包应用（iOS/Android/Web）
2. 点击主页的 "DApp 浏览器" 卡片
3. 自动加载 Next.js DApp

### 3. 测试功能

#### 连接钱包
- 点击"连接钱包"按钮
- 钱包自动授权
- 显示钱包地址

#### 签名消息
- 输入消息内容
- 点击"签名消息"
- 钱包弹出确认弹窗
- 确认后查看签名结果

#### 发送交易
- 输入接收地址和金额
- 点击"发送交易"
- DApp 构建交易并获取 blockhash
- 钱包弹出确认弹窗
- 确认后交易发送到链上
- 查看交易签名和浏览器链接

## 🎨 Next.js 项目结构

```
dapps/
├── app/                    # Next.js App Router
│   ├── layout.jsx         # 根布局
│   ├── page.jsx           # 主页
│   └── globals.css        # 全局样式
├── components/            # React 组件
│   ├── WalletConnect.jsx  # 钱包连接
│   ├── SignMessage.jsx    # 签名消息
│   ├── SendTransaction.jsx # 发送交易
│   └── Card.jsx           # 卡片组件
├── public/                # 静态资源
├── next.config.js         # Next.js 配置
├── tailwind.config.js     # Tailwind 配置
├── postcss.config.js      # PostCSS 配置
├── package.json           # 依赖管理
└── README.md              # 项目说明
```

## 🛠️ 开发技巧

### 修改样式

编辑 `tailwind.config.js` 自定义主题：

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '#你的颜色',
      },
    },
  },
}
```

### 添加新页面

创建 `app/about/page.jsx`：

```jsx
export default function About() {
  return <div>关于页面</div>;
}
```

访问: `http://localhost:3000/about`

### 添加新组件

创建 `components/YourComponent.jsx`：

```jsx
'use client'; // 客户端组件需要这行

export default function YourComponent() {
  return <div>你的组件</div>;
}
```

## 🔧 配置说明

### 端口配置

DApp 默认使用 3000 端口，可以在 `package.json` 中修改：

```json
{
  "scripts": {
    "dev": "next dev -p 3001"
  }
}
```

同时需要更新钱包中的 URL：

```javascript
// app/dapp-browser.jsx
const dappUrl = 'http://localhost:3001';
```

### RPC 端点

RPC 端点由钱包自动注入：

```javascript
window.solana.rpcEndpoint = 'http://192.168.0.106:8899';
```

DApp 会自动使用这个配置。

## 📱 在设备上测试

如果在真机上测试，需要：

1. **获取开发机 IP**
```bash
ipconfig  # Windows
ifconfig  # Mac/Linux
```

2. **启动 Next.js 使用局域网 IP**
```bash
npm run dev
# 访问 http://你的IP:3000
```

3. **更新钱包 DApp URL**
```javascript
const dappUrl = 'http://192.168.0.106:3000';
```

## ❓ 常见问题

### Q: 为什么要用 Next.js？
A: Next.js 提供更好的开发体验、性能优化、组件化架构。

### Q: 可以用其他框架吗？
A: 可以！只要能在 WebView 中运行并调用 `window.solana` API 即可。

### Q: 旧的 HTML 版本还能用吗？
A: 可以！重命名 `index.html.backup` 为 `index.html`，并修改钱包的 dappUrl。

### Q: 如何部署到生产环境？
A: 
```bash
npm run build
npm start
```

或部署到 Vercel/Netlify 等平台。

## 🎉 享受开发！

现在你有了一个现代化的 Next.js DApp 开发环境！

