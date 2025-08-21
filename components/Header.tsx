
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  return (
    <>
      {/* Top Menu Bar */}
      <div className="bg-[#003d82] text-white py-2 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <i className="ri-mail-line text-[#33A1FF]"></i>
                <span>industrial@ankorz.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <i className="ri-phone-line text-[#33A1FF]"></i>
                <span>+966 13 XXX XXXX</span>
              </div>
            </div>

            <div className="flex-1 text-center">
              <div className="overflow-hidden">
                <div className="animate-pulse">
                  <span className="text-[#33A1FF]"> New AI-Enhanced Trading Solutions Now Available</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link href="/cart" className="flex items-center space-x-1 hover:text-[#33A1FF] transition-colors cursor-pointer">
                <i className="ri-shopping-cart-line"></i>
                <span className="hidden sm:inline">Cart</span>
              </Link>
              <Link href="/account" className="flex items-center space-x-1 hover:text-[#33A1FF] transition-colors cursor-pointer">
                <i className="ri-user-line"></i>
                <span className="hidden sm:inline">My Account</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-[#0A0A0A] shadow-lg border-b border-[#007BFF]">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-3">
              <img 
                src="https://static.readdy.ai/image/cbe718377deef207809ec6e69a178e0f/165c1b977565cb452f1dff04b3f9ca1a.png" 
                alt="ANKORZ" 
                className="h-10 w-auto"
              />
              <div className="text-xs text-[#A8A8A8] hidden sm:block">INDUSTRIAL</div>
            </Link>

            <nav className="hidden lg:flex items-center space-x-8">
              <Link href="/" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-medium">
                Home
              </Link>
              <Link href="/about" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-medium">
                About Us
              </Link>
              <Link href="/shop" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-medium">
                Products
              </Link>
              
              {/* Services Dropdown */}
              <div className="relative group">
                <Link href="/services" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-medium flex items-center">
                  Services
                  <i className="ri-arrow-down-s-line ml-1"></i>
                </Link>
                <div className="absolute top-full left-0 mt-1 w-64 bg-[#0A0A0A] border border-[#007BFF] rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <Link href="/portfolio" className="block px-4 py-3 text-[#A8A8A8] hover:text-[#33A1FF] hover:bg-[#007BFF]/10 transition-colors cursor-pointer border-b border-gray-800">
                    <i className="ri-briefcase-line mr-2"></i>
                    Portfolio
                  </Link>
                  <Link href="/services/b2b-solutions" className="block px-4 py-3 text-[#A8A8A8] hover:text-[#33A1FF] hover:bg-[#007BFF]/10 transition-colors cursor-pointer border-b border-gray-800">
                    <i className="ri-building-4-line mr-2"></i>
                    B2B Solutions
                  </Link>
                  <Link href="/services/b2c-solutions" className="block px-4 py-3 text-[#A8A8A8] hover:text-[#33A1FF] hover:bg-[#007BFF]/10 transition-colors cursor-pointer border-b border-gray-800">
                    <i className="ri-shopping-bag-3-line mr-2"></i>
                    B2C Solutions
                  </Link>
                  <Link href="/services/ai-media" className="block px-4 py-3 text-[#A8A8A8] hover:text-[#33A1FF] hover:bg-[#007BFF]/10 transition-colors cursor-pointer border-b border-gray-800">
                    <i className="ri-movie-2-line mr-2"></i>
                    AI-Enhanced Media
                  </Link>
                  <Link href="/services/smart-trade" className="block px-4 py-3 text-[#A8A8A8] hover:text-[#33A1FF] hover:bg-[#007BFF]/10 transition-colors cursor-pointer">
                    <i className="ri-brain-line mr-2"></i>
                    Smart Trade Solutions
                  </Link>
                </div>
              </div>

              <Link href="/contact" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-medium">
                Contact
              </Link>
            </nav>

            <div className="hidden lg:flex items-center space-x-4">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search products..." 
                  className="bg-gray-900 text-white px-4 py-2 pl-10 rounded-lg border border-gray-700 focus:border-[#007BFF] focus:outline-none w-64"
                />
                <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-[#A8A8A8]"></i>
              </div>
              <Link href="/rfq" className="bg-[#007BFF] text-white px-6 py-2 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-semibold">
                Get Quote
              </Link>
            </div>

            <button 
              className="lg:hidden w-6 h-6 flex items-center justify-center cursor-pointer text-[#A8A8A8]"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <i className="ri-menu-line text-xl"></i>
            </button>
          </div>

          {isMenuOpen && (
            <div className="lg:hidden py-4 border-t border-gray-700">
              <div className="flex flex-col space-y-3">
                <Link href="/" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer">
                  Home
                </Link>
                <Link href="/about" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer">
                  About Us
                </Link>
                <Link href="/shop" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer">
                  Products
                </Link>
                <div className="border-l-2 border-[#007BFF] pl-4">
                  <Link href="/portfolio" className="block text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer py-1">
                    Portfolio
                  </Link>
                  <Link href="/services" className="block text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer py-1">
                    All Services
                  </Link>
                </div>
                <Link href="/contact" className="text-[#A8A8A8] hover:text-[#33A1FF] transition-colors cursor-pointer">
                  Contact
                </Link>
                <div className="pt-3 border-t border-gray-700">
                  <input 
                    type="text" 
                    placeholder="Search products..." 
                    className="bg-gray-900 text-white px-4 py-2 rounded-lg border border-gray-700 focus:border-[#007BFF] focus:outline-none w-full mb-3"
                  />
                  <Link href="/rfq" className="bg-[#007BFF] text-white px-4 py-2 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer inline-block whitespace-nowrap">
                    Get Quote
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
