import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar"; // <-- SỬA ALIAS SANG PATH TƯƠNG ĐỐI
import Footer from "../components/Footer"; // <-- SỬA ALIAS SANG PATH TƯƠNG ĐỐI
// import LoginModal from "@/components/LoginModal"; // <-- Sẽ cần khi quản lý state

/* Lưu ý: Component layout.tsx là Server Component, 
  để quản lý state (như bật/tắt LoginModal),
  bạn cần tạo một Client Component (ví dụ: 'app/providers.tsx') 
  để bọc 'children' và quản lý state chung.

  Hoặc, Navbar có thể tự quản lý state modal của chính nó nếu đơn giản.
  Chúng ta sẽ tạm để Navbar tự quản lý state của modal.
*/

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MC UEH - Cuộc thi Tài năng MC",
  description: "Tìm kiếm và vinh danh tài năng MC UEH 2025",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-gray-50 font-sans`}
      >
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}


