# 从 HTML 迁移到 Next.js

## 迁移说明

DApp 已经从纯 HTML 版本升级到 Next.js 版本。

## 📊 对比

### 之前（HTML）
```
dapps/
└── index.html     # 单个 HTML 文件，所有代码混在一起
```

### 现在（Next.js）
```
dapps/
├── app/
│   ├── layout.jsx           # 布局
│   ├── page.jsx             # 主页
│   └── globals.css          # 样式
├── components/
│   ├── WalletConnect.jsx    # 组件化
│   ├── SignMessage.jsx
│   └── SendTransaction.jsx
└── package.json
```

## ✨ 优势

### 1. 开发体验
- ✅ **热重载** - 保存即刷新
- ✅ **组件化** - 代码复用和维护
- ✅ **TypeScript** - 类型安全（可选）
- ✅ **ESLint** - 代码质量

### 2. 性能优化
- ✅ **代码分割** - 按需加载
- ✅ **图片优化** - 自动优化
- ✅ **缓存策略** - 更快的加载
- ✅ **生产构建** - 压缩和优化

### 3. 功能扩展
- ✅ **路由系统** - 多页面应用
- ✅ **API 路由** - 后端接口
- ✅ **数据获取** - SSR/SSG
- ✅ **中间件** - 请求拦截

## 🔄 URL 变化

### 旧版
```
http://192.168.0.106:8888/dapps/index.html
```

### 新版
```
http://localhost:3000
```

钱包的 `app/dapp-browser.jsx` 已自动更新 URL。

## 📝 代码对比

### 连接钱包

**HTML 版本：**
```javascript
connectBtn.addEventListener('click', async () => {
    const result = await window.solana.connect();
    connected = true;
    publicKey = result.publicKey;
    updateConnectionUI();
});
```

**Next.js 版本：**
```jsx
const handleConnect = async () => {
  const result = await window.solana.connect();
  onConnect(result.publicKey);
};

<button onClick={handleConnect}>连接钱包</button>
```

### 签名消息

**HTML 版本：**
```javascript
signMessageBtn.addEventListener('click', async () => {
    const message = messageInput.value.trim();
    const result = await window.solana.signMessage(message);
    showResult('signMessageResult', result);
});
```

**Next.js 版本：**
```jsx
const [message, setMessage] = useState('');
const [result, setResult] = useState(null);

const handleSign = async () => {
  const signResult = await window.solana.signMessage(message);
  setResult(signResult);
};
```

## 🎨 样式对比

### HTML 版本
```html
<style>
    .button {
        width: 100%;
        padding: 15px;
        background: #6366f1;
        /* ... 更多样式 */
    }
</style>
```

### Next.js + Tailwind 版本
```jsx
<button className="w-full py-3 px-6 bg-primary hover:bg-indigo-600 rounded-xl font-bold text-white">
  连接钱包
</button>
```

## 🚀 运行指南

### 开发模式

```bash
# 在 dapps 目录下
npm run dev

# DApp 将运行在 http://localhost:3000
```

### 在钱包中测试

1. 启动 Next.js: `cd dapps && npm run dev`
2. 启动钱包: `cd .. && npm start`
3. 在钱包中打开 DApp 浏览器
4. 自动加载 Next.js DApp

## 📦 备份文件

- `index.html.backup` - 旧版 HTML DApp（备份）
- 如需恢复，删除 `.backup` 后缀

## 🎯 下一步

### 可以添加的功能

1. **账户信息展示**
   - 余额查询
   - Token 列表
   - NFT 展示

2. **交易历史**
   - 显示最近交易
   - 交易详情
   - 过滤和搜索

3. **高级功能**
   - 创建 Token
   - 质押/解质押
   - DEX 交互
   - 程序调用

4. **UI 增强**
   - 深色模式
   - 动画效果
   - 响应式优化
   - 国际化

## 💡 最佳实践

1. **使用 'use client'** - 客户端组件需要声明
2. **错误处理** - 所有异步操作都要 try-catch
3. **加载状态** - 提供用户反馈
4. **输入验证** - 验证用户输入
5. **安全提示** - 提醒用户注意安全

## 🎉 总结

Next.js 版本提供了更好的：
- 开发体验
- 代码组织
- 性能表现
- 扩展能力

是构建现代 DApp 的最佳选择！

