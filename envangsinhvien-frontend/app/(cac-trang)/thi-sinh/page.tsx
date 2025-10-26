import Image from "next/image";
import Link from "next/link";
import { Search } from "lucide-react";
// Sửa lỗi: Đổi từ alias '@/...' sang đường dẫn tương đối (relative path)
import CandidateCard from "@/components/CandidateCard";
import { getAllCandidates } from "../../../lib/wordpress";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Danh sách Thí sinh",
  description: "Bình chọn cho các thí sinh tài năng của MC UEH 2025",
};

/**
 * Trang Danh sách Thí sinh (Server Component)
 */
export default async function CandidateListPage() {
  // Lấy TẤT CẢ thí sinh
  const candidates = await getAllCandidates();

  return (
    <div className="py-24 bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-12">
          Danh sách Thí sinh
        </h1>

        {/* Thanh tìm kiếm - TODO: Chuyển thành Client Component để xử lý state */}
        <div className="mb-10 max-w-lg mx-auto">
          <div className="relative">
            <input
              type="search"
              placeholder="Tìm theo tên hoặc SBD..."
              className="w-full pl-5 pr-12 py-3 rounded-full border-2 border-gray-200 focus:border-ueh-blue focus:ring-ueh-blue shadow-sm"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-ueh-blue text-white rounded-full transition-colors hover:bg-ueh-dark-blue">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Lưới Thí sinh (Từ API) */}
{/* ... existing code ... */}

