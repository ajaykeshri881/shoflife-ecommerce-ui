import React from 'react';
import { ShoppingBag, Heart, Search, Menu } from 'lucide-react';

const Navbar = ({ cartCount }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="font-serif text-2xl font-bold text-gray-800 tracking-tight">ShopLife</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {['Shop', 'New Arrivals', 'Collections', 'About'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-gray-500 hover:text-pink-500 transition-colors duration-300 font-medium text-sm uppercase tracking-wide"
              >
                {item}
              </a>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <Search className="w-5 h-5 text-gray-600 cursor-pointer hover:text-pink-500 transition" />
            <Heart className="w-5 h-5 text-gray-600 cursor-pointer hover:text-pink-500 transition" />
            <div className="relative group cursor-pointer">
              <ShoppingBag className="w-5 h-5 text-gray-600 group-hover:text-pink-500 transition" />
              {/* Conditional rendering based on props */}
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {cartCount}
                </span>
              )}
            </div>
            <Menu className="w-6 h-6 text-gray-800 md:hidden cursor-pointer" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
