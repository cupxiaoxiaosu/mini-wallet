# DApp 集成指南

## 概述

Mini Wallet 现在完全支持 Solana 钱包标准，DApp 可以通过标准接口与钱包交互。

## 功能特性

### ✅ 已实现的 Solana 钱包标准接口

1. **connect()** - 连接钱包
2. **disconnect()** - 断开连接
3. **signMessage(message)** - 签名消息
4. **signTransaction(transaction)** - 签名交易
5. **signAndSendTransaction(transaction)** - 签名并发送交易
6. **signAllTransactions(transactions)** - 批量签名交易
7. **getPublicKey()** - 获取公钥
8. **getBalance()** - 获取余额

### 🎯 钱包特性

- ✅ 用户授权确认弹窗
- ✅ 签名操作安全确认
- ✅ 多 DApp 连接管理
- ✅ 交易详情展示
- ✅ 错误处理和用户反馈

## 架构设计

```
┌─────────────────┐
│     DApp        │
│  (WebView)      │
└────────┬────────┘
         │ postMessage
         ↓
┌─────────────────────┐
│  WalletConnect      │
│    Service          │
└────────┬────────────┘
         │
         ↓
┌─────────────────────┐
│  WalletService      │
│  (Solana SDK)       │
└─────────────────────┘
```

## 使用方法

### 1. 在钱包中打开 DApp

```javascript
// 在钱包主页点击 "DApp 浏览器" 按钮
router.push('/dapp-browser');
```

### 2. DApp 连接钱包

```javascript
// DApp 中使用标准接口
const result = await window.solana.connect();
console.log('Connected:', result.publicKey);
```

### 3. 签名消息

```javascript
const message = "Hello, Solana!";
const result = await window.solana.signMessage(message);
console.log('Signature:', result.signature);
console.log('Public Key:', result.publicKey);
```

### 4. 签名交易

```javascript
// 使用 @solana/web3.js 构建交易
import { Transaction, SystemProgram, PublicKey } from '@solana/web3.js';

const transaction = new Transaction().add(
  SystemProgram.transfer({
    fromPubkey: new PublicKey(walletPublicKey),
    toPubkey: new PublicKey(recipientAddress),
    lamports: amount * 1000000000,
  })
);

// 序列化交易
const serialized = transaction.serialize({ 
  requireAllSignatures: false 
}).toString('base64');

// 发送到钱包签名
const result = await window.solana.signTransaction(serialized);
console.log('Signed transaction:', result.transaction);
```

### 5. 签名并发送交易

```javascript
// 钱包会签名并自动发送交易
const result = await window.solana.signAndSendTransaction(serialized);
console.log('Transaction signature:', result.signature);
```

## API 参考

### window.solana.connect()

连接钱包并请求授权。

**返回值:**
```javascript
{
  publicKey: string  // Base58 编码的公钥
}
```

**示例:**
```javascript
try {
  const result = await window.solana.connect();
  console.log('Wallet connected:', result.publicKey);
} catch (error) {
  console.error('Connection failed:', error);
}
```

---

### window.solana.disconnect()

断开与钱包的连接。

**返回值:**
```javascript
{
  success: boolean
}
```

---

### window.solana.signMessage(message)

签名一条消息。

**参数:**
- `message` (string): 要签名的消息

**返回值:**
```javascript
{
  signature: number[],  // 签名字节数组
  publicKey: string     // 公钥
}
```

**示例:**
```javascript
const result = await window.solana.signMessage("Hello, World!");
console.log('Signature:', result.signature);
```

---

### window.solana.signTransaction(transaction)

签名一个交易。

**参数:**
- `transaction` (string): Base64 编码的序列化交易

**返回值:**
```javascript
{
  transaction: string  // Base64 编码的已签名交易
}
```

**示例:**
```javascript
const signedTx = await window.solana.signTransaction(txBase64);
// 手动发送交易到网络
```

---

### window.solana.signAndSendTransaction(transaction)

签名并发送交易到网络。

**参数:**
- `transaction` (string): Base64 编码的序列化交易

**返回值:**
```javascript
{
  signature: string  // 交易签名
}
```

---

### window.solana.signAllTransactions(transactions)

批量签名多个交易。

**参数:**
- `transactions` (string[]): Base64 编码的交易数组

**返回值:**
```javascript
{
  transactions: string[]  // 已签名的交易数组
}
```

## 通信协议

### 请求格式

DApp 向钱包发送请求：

```javascript
{
  id: number,          // 请求 ID
  method: string,      // 方法名
  params: object       // 参数
}
```

### 响应格式

钱包返回响应给 DApp：

```javascript
{
  id: number,          // 对应的请求 ID
  result: any,         // 结果数据
  error: string|null   // 错误信息
}
```

## 示例 DApp

查看 `dapps/index.html` 获取完整的示例 DApp 代码。

## 安全注意事项

### 钱包侧

1. ✅ 所有签名操作需要用户明确授权
2. ✅ 显示交易详情让用户审核
3. ✅ 验证 DApp 来源
4. ✅ 私钥永不离开钱包

### DApp 侧

1. ⚠️ 始终检查用户是否已连接钱包
2. ⚠️ 处理用户拒绝的情况
3. ⚠️ 验证交易结果
4. ⚠️ 不要请求不必要的签名

## 错误处理

```javascript
try {
  const result = await window.solana.connect();
} catch (error) {
  if (error.message === 'User rejected the request') {
    // 用户拒绝了请求
    console.log('User cancelled');
  } else if (error.message === 'Wallet not initialized') {
    // 钱包未初始化
    console.error('Wallet error');
  } else {
    // 其他错误
    console.error('Unknown error:', error);
  }
}
```

## 测试清单

- [ ] 连接钱包成功
- [ ] 断开连接正常
- [ ] 签名消息正确
- [ ] 签名交易成功
- [ ] 发送交易到网络
- [ ] 批量签名工作正常
- [ ] 用户拒绝被正确处理
- [ ] 错误信息清晰明确

## 未来扩展

### 多链支持

架构已经为多链支持做好准备：

1. 创建 `BaseWalletService` 抽象类
2. 实现各链的 `WalletService`
3. 使用工厂模式创建对应的服务
4. DApp 指定连接的链

```javascript
// 未来可能的 API
await window.solana.connect({ chain: 'solana' });
await window.ethereum.connect({ chain: 'ethereum' });
```

## 问题排查

### DApp 无法加载

1. 检查 Expo 开发服务器是否运行
2. 确认 URL 正确: `http://localhost:8081/dapps/index.html`
3. 查看 WebView 控制台日志

### 签名失败

1. 确认钱包已连接
2. 检查交易格式是否正确
3. 确认余额足够（包括手续费）
4. 查看错误信息

### 交易不显示

1. 确认 Solana 测试验证器正在运行
2. 检查网络连接
3. 等待区块确认

## 参考资料

- [Solana Web3.js 文档](https://solana-labs.github.io/solana-web3.js/)
- [Solana 钱包适配器](https://github.com/solana-labs/wallet-adapter)
- [React Native WebView](https://github.com/react-native-webview/react-native-webview)

## 贡献

欢迎提交 Issue 和 Pull Request！

