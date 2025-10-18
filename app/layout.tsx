import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const inter = Inter({ subsets: ["latin"] });

// 静态网站元数据
export const metadata: Metadata = {
  title: "杭州沐睎网络科技有限责任公司 - 专注于小游戏、APP及官网研发",
  description: "杭州沐睎网络科技有限责任公司成立于2025年，是一家专注于小游戏、APP及官网研发的科技公司，追求用代码实现价值。",
  keywords: ["杭州沐睎网络科技", "小游戏开发", "APP开发", "官网建设", "技术开发"],
  authors: [{ name: "杭州沐睎网络科技有限责任公司" }],
  icons: {
    icon: "/images/logo/mx_logo.jpg",
  },
};

export const dynamic = "force-static";

/**
 * 根布局组件
 * 功能：为所有页面提供共享的导航栏和页脚
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
