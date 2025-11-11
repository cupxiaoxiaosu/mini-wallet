// Solana 配置
export const SOLANA_RPC_ENDPOINT = 'http://192.168.0.106:8899';
export const SOLANA_PRIVATE_KEY = [
  91, 205, 190, 223, 15, 31, 130, 170, 135, 150, 108, 127, 228, 223, 248, 4,
  86, 203, 136, 239, 134, 221, 192, 189, 46, 182, 203, 97, 149, 112, 57, 100,
  125, 219, 42, 173, 247, 35, 173, 125, 63, 132, 229, 169, 27, 8, 254, 182,
  44, 94, 48, 213, 231, 39, 190, 118, 46, 43, 91, 155, 85, 198, 70, 91,
];

// 以太坊配置
export const ETHEREUM_RPC_ENDPOINT = 'http://192.168.0.106:8545'; // 本地以太坊节点
export const ETHEREUM_PRIVATE_KEY = '0x0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef'; // 示例私钥，请替换

// 向后兼容
export const PRIVATE_KEY = SOLANA_PRIVATE_KEY;

// 链配置
export const CHAIN_CONFIGS = {
  solana: {
    name: 'Solana',
    symbol: 'SOL',
    rpcEndpoint: SOLANA_RPC_ENDPOINT,
    privateKey: SOLANA_PRIVATE_KEY,
    icon: '◎',
  },
  ethereum: {
    name: 'Ethereum',
    symbol: 'ETH',
    rpcEndpoint: ETHEREUM_RPC_ENDPOINT,
    privateKey: ETHEREUM_PRIVATE_KEY,
    icon: 'Ξ',
  },
};

