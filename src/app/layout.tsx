// src/app/layout.tsx
import { Toaster } from "sonner";
import { Navbar } from "@/components/Navbar";
import { WalletProvider } from "@/components/WalletProvider";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh">
      <body>
        {/* 引入钱包提供组件 */}
        <WalletProvider>
          {/* 引入导航栏组件 */}
          <Navbar />
          {/* 引入主内容区域 */}
          <main className="flex-1">{children}</main>
          {/* 引入来自shadcn ui库提供的提示组件 */}
          <Toaster />
        </WalletProvider>
      </body>
    </html>
  );
}
