import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "软考高项50天冲刺",
  description: "信息系统项目管理师备考助手",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}