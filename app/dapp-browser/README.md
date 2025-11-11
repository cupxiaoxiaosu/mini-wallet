# DApp Browser 组件

重构后的 DApp 浏览器，采用组件化架构。

## 📁 目录结构

```
app/dapp-browser/
├── index.jsx                   # 主组件（容器）
├── components/
│   ├── Header.jsx             # 顶部导航栏
│   ├── UrlBar.jsx             # URL 输入栏
│   ├── QuickLinks.jsx         # 快捷链接
│   └── DAppWebView.jsx        # WebView 组件
├── hooks/
│   └── useSignRequest.js      # 签名请求处理 Hook
└── README.md                  # 本文件
```

## 🎯 组件职责

### index.jsx（主组件）
- 管理全局状态（dappUrl, showQuickLinks）
- 协调各个子组件
- 处理路由导航
- **代码量：** ~70 行

### components/Header.jsx
- 显示顶部导航栏
- 返回按钮
- 快捷链接切换按钮
- **代码量：** ~50 行

### components/UrlBar.jsx
- URL 输入框
- GO 按钮
- 处理 URL 加载逻辑
- **代码量：** ~70 行

### components/QuickLinks.jsx
- 显示快捷链接列表
- 芯片样式
- 可配置的链接数据
- **代码量：** ~50 行

### components/DAppWebView.jsx
- WebView 渲染
- 注入脚本管理
- 自动连接钱包
- 加载状态显示
- **代码量：** ~100 行

### hooks/useSignRequest.js
- 签名请求状态管理
- DApp 消息处理
- 签名确认/拒绝逻辑
- WebView 通信
- **代码量：** ~220 行

## 📊 重构对比

### 之前（单文件）
```
app/dapp-browser.jsx
- 500+ 行代码
- 所有逻辑混在一起
- 难以维护
- 状态管理混乱
```

### 现在（组件化）
```
app/dapp-browser/
├── index.jsx (70行)           - 清晰的主组件
├── components/ (270行)         - 可复用的 UI 组件
└── hooks/ (220行)              - 独立的业务逻辑
总计：~560 行，但更清晰易维护
```

## ✨ 优势

### 1. 职责分离
```javascript
// 主组件只管状态协调
export default function DappBrowserScreen() {
  const [dappUrl, setDappUrl] = useState('...');
  const signLogic = useSignRequest(webViewRef);
  
  return (
    <View>
      <Header />
      <UrlBar onLoadUrl={setDappUrl} />
      <DAppWebView url={dappUrl} />
    </View>
  );
}
```

### 2. 可复用组件
```javascript
// UrlBar 可以在其他地方使用
<UrlBar defaultUrl={url} onLoadUrl={handleLoad} />

// QuickLinks 可以自定义链接
<QuickLinks onSelectUrl={handleSelect} />
```

### 3. 独立的业务逻辑
```javascript
// useSignRequest Hook 封装所有签名逻辑
const signLogic = useSignRequest(webViewRef);
// 可以在其他组件中复用
```

### 4. 易于测试
```javascript
// 每个组件可以独立测试
test('UrlBar loads URL', () => {
  const onLoad = jest.fn();
  render(<UrlBar onLoadUrl={onLoad} />);
  // ...
});
```

## 🔄 数据流

```
主组件 (index.jsx)
    ↓
┌───────────────────┐
│ dappUrl (state)   │ ← URL 状态
└───────────────────┘
    ↓           ↑
    │           │
    │    UrlBar.onLoadUrl
    │           │
    └───────────┘
    ↓
DAppWebView 加载新 URL
    ↓
onMessage 触发
    ↓
useSignRequest 处理
    ↓
SignConfirmModal 显示
```

## 🛠️ 如何扩展

### 添加新的快捷链接

编辑 `components/QuickLinks.jsx`：

```javascript
const QUICK_LINKS = [
  { label: '📱 本地', url: 'http://localhost:3000' },
  { label: '🆕 新链接', url: 'https://your-dapp.com' },
];
```

### 添加新功能

1. 创建新组件 `components/YourFeature.jsx`
2. 在主组件中导入并使用
3. 如需共享状态，传递 props

### 添加新的 Hook

```javascript
// hooks/useYourHook.js
export function useYourHook() {
  const [state, setState] = useState();
  return { state, setState };
}
```

## 📝 代码量对比

| 文件 | 行数 | 职责 |
|------|------|------|
| index.jsx | 70 | 主容器 |
| Header.jsx | 50 | 顶部栏 |
| UrlBar.jsx | 70 | URL 输入 |
| QuickLinks.jsx | 50 | 快捷链接 |
| DAppWebView.jsx | 100 | WebView |
| useSignRequest.js | 220 | 签名逻辑 |
| **总计** | **560** | **模块化** |

## 🎉 重构成果

- ✅ 每个文件职责单一
- ✅ 代码易于理解
- ✅ 组件可复用
- ✅ 易于维护和扩展
- ✅ 便于单元测试

