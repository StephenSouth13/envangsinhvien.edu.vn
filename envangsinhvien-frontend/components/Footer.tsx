import Link from 'next/link';
import { Mic } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-4 flex items-center">
              <Mic className="h-6 w-6 mr-2 text-emerald-400" /> MC UEH
            </h3>
            <p className="text-sm">
              Tìm kiếm và vinh danh tài năng MC thế hệ mới của UEH.
            </p>
          </div>
          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-300 mb-4">Về cuộc thi</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white">Trang chủ</Link></li>
              <li><Link href="/thi-sinh" className="hover:text-white">Thí sinh</Link></li>
              <li><Link href="/tin-tuc" className="hover:text-white">Tin tức</Link></li>
              <li><Link href="#" className="hover:text-white">Nhà tài trợ</Link></li>
            </ul>
          </div>
          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-300 mb-4">Hỗ trợ</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="hover:text-white">Thể lệ bình chọn</Link></li>
              <li><Link href="#" className="hover:text-white">Câu hỏi thường gặp</Link></li>
              <li><Link href="#" className="hover:text-white">Chính sách bảo mật</Link></li>
            </ul>
          </div>
          {/* Social */}
          <div>
            <h4 className="text-sm font-semibold uppercase text-gray-300 mb-4">Theo dõi chúng tôi</h4>
            {/* Social icons */}
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} MC UEH. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
