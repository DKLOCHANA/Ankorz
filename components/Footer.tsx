
'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-[#007BFF]">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="https://static.readdy.ai/image/cbe718377deef207809ec6e69a178e0f/165c1b977565cb452f1dff04b3f9ca1a.png" 
                alt="ANKORZ" 
                className="h-8 w-auto"
              />
              <div className="text-xs text-[#A8A8A8]">INDUSTRIAL</div>
            </div>
            <p className="text-[#A8A8A8] mb-4 max-w-md">
              Leading industrial B2B trading company in Dammam, Saudi Arabia, specializing in heavy-duty elevator systems, fuel testing equipment, and electrical components for industrial clients.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 flex items-center justify-center bg-[#007BFF] rounded-full cursor-pointer hover:bg-[#33A1FF] transition-colors">
                <i className="ri-linkedin-fill text-white"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-[#007BFF] rounded-full cursor-pointer hover:bg-[#33A1FF] transition-colors">
                <i className="ri-mail-fill text-white"></i>
              </div>
              <div className="w-8 h-8 flex items-center justify-center bg-[#007BFF] rounded-full cursor-pointer hover:bg-[#33A1FF] transition-colors">
                <i className="ri-phone-fill text-white"></i>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#33A1FF]">Navigation</h3>
            <div className="flex flex-col space-y-2">
              <Link href="/" className="text-[#A8A8A8] hover:text-white transition-colors cursor-pointer">
                Home
              </Link>
              <Link href="/about" className="text-[#A8A8A8] hover:text-white transition-colors cursor-pointer">
                About Us
              </Link>
              <Link href="/shop" className="text-[#A8A8A8] hover:text-white transition-colors cursor-pointer">
                Products
              </Link>
              <Link href="/cart" className="text-[#A8A8A8] hover:text-white transition-colors cursor-pointer">
                Shopping Cart
              </Link>
              <Link href="/contact" className="text-[#A8A8A8] hover:text-white transition-colors cursor-pointer">
                Contact
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#33A1FF]">Industrial Contact</h3>
            <div className="flex flex-col space-y-3">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-map-pin-line text-[#33A1FF]"></i>
                </div>
                <span className="text-[#A8A8A8] text-sm">Dammam Industrial Zone<br />Saudi Arabia</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-phone-line text-[#33A1FF]"></i>
                </div>
                <span className="text-[#A8A8A8] text-sm">+966 13 XXX XXXX</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-mail-line text-[#33A1FF]"></i>
                </div>
                <span className="text-[#A8A8A8] text-sm">industrial@ankorz.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-[#A8A8A8] text-sm">
            © 2024 Ankorz Industrial Trading. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link href="/privacy" className="text-[#A8A8A8] hover:text-white text-sm cursor-pointer">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-[#A8A8A8] hover:text-white text-sm cursor-pointer">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}