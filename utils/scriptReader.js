/**
 * 脚本读取器 - 从独立的 JS 文件加载注入脚本
 * 
 * 使用 Metro bundler 的 asset 系统来加载脚本文件
 */

// 使用 require 直接加载文本内容
// Metro 会将这些文件打包为字符串
const solanaScript = require('./injected-scripts/solana-wallet.js');
const ethereumScript = require('./injected-scripts/ethereum-wallet.js');

// 脚本映射表
const scripts = {
  solana: solanaScript,
  ethereum: ethereumScript,
};

/**
 * 读取注入脚本
 * @param {string} chain 链名称
 * @returns {string} 注入脚本代码
 */
export function readInjectedScript(chain) {
  const script = scripts[chain.toLowerCase()];
  
  if (!script) {
    throw new Error(`Injected script not found for chain: ${chain}`);
  }
  
  // 如果 script 是对象（有 default 属性），返回 default
  // 否则直接返回 script
  return typeof script === 'object' && script.default ? script.default : script;
}

/**
 * 获取所有可用的脚本
 * @returns {string[]} 链名称数组
 */
export function getAvailableScripts() {
  return Object.keys(scripts);
}

export default {
  readInjectedScript,
  getAvailableScripts,
};
