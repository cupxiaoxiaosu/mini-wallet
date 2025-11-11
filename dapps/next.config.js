/** @type {import('next').NextConfig} */
const nextConfig = {
  // 禁用严格模式，避免在开发时组件重复渲染
  reactStrictMode: false,
  
  // 配置以支持在 WebView 中运行
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

