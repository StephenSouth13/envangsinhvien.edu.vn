'use client'; // Cần 'use client' vì có useState (mobile menu) và useEffect (scroll)

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Heart, User, Mic } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // TODO: Thêm state để mở/đóng LoginModal
  // const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Trang chủ', href: '/' },
    { name: 'Thí sinh', href: '/thi-sinh' },
    { name: 'Đăng ký', href: '/dang-ky' },
    { name: 'Tin tức', href: '/tin-tuc' },
  ];

  const renderLinks = (isMobile: boolean = false) =>
    navLinks.map((link) => (
      <Link
        key={link.name}
        href={link.href}
        onClick={() => isMobile && setIsMobileMenuOpen(false)}
        className={
          isMobile
            ? 'block text-gray-700 hover:bg-gray-100 rounded-md px-3 py-2 text-base font-medium'
            : `transition-colors text-sm font-medium ${isScrolled ? 'text-gray-700 hover:text-indigo-600' : 'text-white hover:text-gray-200'}`
        }
      >
        {link.name}
      </Link>
    ));

  return (
    <>
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/90 shadow-md backdrop-blur-lg'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className={`flex items-center text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-white'}`}
            >
              <Mic className="h-7 w-7 mr-2 text-emerald-500" />
              MC UEH
            </Link>
            
            {/* Links Desktop */}
            <div className="hidden md:flex items-center space-x-6">
              {renderLinks()}
            </div>

            {/* Buttons Desktop */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                // onClick={() => setShowLoginModal(true)}
                className={`flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isScrolled
                    ? 'text-gray-600 hover:text-gray-900'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                <User className="h-4 w-4 mr-2" />
                Đăng nhập
              </button>
              <Link
                href="/thi-sinh"
                className="flex items-center justify-center rounded-full px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-emerald-500 hover:from-indigo-600 hover:to-emerald-600 shadow-lg hover:shadow-xl transition-all"
              >
                <Heart className="h-4 w-4 mr-2 fill-white" />
                BÌNH CHỌN
              </Link>
            </div>
            
            {/* Mobile Menu Button */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`inline-flex items-center justify-center rounded-md p-2 transition-colors ${
                  isScrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-gray-200 hover:bg-white/20'
                }`}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white shadow-lg rounded-b-lg">
            <div className="space-y-1 px-2 pb-3 pt-2">
              {renderLinks(true)}
            </div>
            <div className="border-t border-gray-200 pb-3 pt-3 px-3">
              <Link
                href="/thi-sinh"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center rounded-full px-5 py-2 text-sm font-bold text-white bg-gradient-to-r from-indigo-500 to-emerald-500 shadow-lg"
              >
                <Heart className="h-4 w-4 mr-2 fill-white" />
                BÌNH CHỌN NGAY
              </Link>
              <button
                // onClick={() => { setShowLoginModal(true); setIsMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition-colors text-gray-700 hover:bg-gray-100 mt-2"
              >
                <User className="h-4 w-4 mr-2" />
                Đăng nhập
              </button>
            </div>
          </div>
        )}
      </nav>
      {/* Spacer for fixed navbar */}
      <div className={isScrolled ? 'h-16' : 'h-0'}></div>
    </>
  );
}
