"use client";

// src/components/Navbar.tsx
import Link from "next/link";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export function Navbar() {
  return (
    <nav className="w-full h-16 flex items-center px-8 bg-white/80 shadow-md z-50">
      {/* 导航栏标题 点击返回主页 */}
      <Link href="/" className="text-xl font-bold mr-8">
        Fair Ticket
      </Link>
      {/* 导航栏链接 点击跳转 */}
      <div className="flex gap-4 flex-1">
        <Link href="/project" className="hover:underline">
          Project
        </Link>
        <Link href="/participated" className="hover:underline">
          Participated
        </Link>
      </div>
      {/* 钱包连接按钮 */}
      <div className="ml-auto">
        <ConnectButton />
      </div>
    </nav>
  );
}
