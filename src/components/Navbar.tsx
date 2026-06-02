import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const LOGO_URL = "/logo.jpg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full bg-primary-50/90 backdrop-blur-md z-50 border-b border-primary-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-4">
            <img src={LOGO_URL} alt="Wedding Rakyat Logo" className="h-10 w-10 rounded-full object-cover border border-primary-300 shadow-sm" />
            <div>
              <span className="block font-serif font-bold text-xl text-sage-900 leading-none">Wedding Rakyat</span>
              <span className="block font-sans text-[10px] text-primary-700 tracking-widest uppercase mt-1">Elegance in Simplicity</span>
            </div>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#katalog" className="text-xs tracking-widest uppercase text-sage-800 hover:text-primary-600 font-medium transition-colors">Katalog Paket</a>
            <a href="#promo" className="text-xs tracking-widest uppercase text-sage-800 hover:text-primary-600 font-medium transition-colors">Promo Spesial</a>
            <a href="#booking" className="bg-sage-800 text-white px-6 py-2.5 rounded-sm text-xs tracking-widest uppercase font-medium hover:bg-sage-900 transition-colors shadow-sm">
              Booking Sekarang
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-sage-800 hover:text-sage-900 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-primary-50 border-b border-primary-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#katalog" className="block px-3 py-2 text-sm uppercase tracking-wider font-medium text-sage-800 hover:text-primary-700 hover:bg-primary-100 rounded-sm">
              Katalog Paket
            </a>
            <a href="#promo" className="block px-3 py-2 text-sm uppercase tracking-wider font-medium text-sage-800 hover:text-primary-700 hover:bg-primary-100 rounded-sm">
              Promo Spesial
            </a>
            <a href="#booking" className="block px-3 py-2 text-sm uppercase tracking-wider font-medium text-primary-700 hover:bg-primary-100 rounded-sm">
              Booking Sekarang
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
