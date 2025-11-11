import './globals.css';

export const metadata = {
  title: 'Solana DApp - Mini Wallet',
  description: 'Solana 钱包 DApp 示例应用',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

