import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <span className="font-serif text-2xl font-bold text-gray-800">ShopLife</span>
            <p className="mt-4 text-gray-500 text-sm leading-relaxed">
              We craft meaningful experiences through design and fashion. 
              Quality over quantity, always.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-pink-500 cursor-pointer">New Arrivals</li>
              <li className="hover:text-pink-500 cursor-pointer">Best Sellers</li>
              <li className="hover:text-pink-500 cursor-pointer">Accessories</li>
              <li className="hover:text-pink-500 cursor-pointer">Sale</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-pink-500 cursor-pointer">About Us</li>
              <li className="hover:text-pink-500 cursor-pointer">Careers</li>
              <li className="hover:text-pink-500 cursor-pointer">Sustainability</li>
              <li className="hover:text-pink-500 cursor-pointer">Contact</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-pink-500 cursor-pointer">Terms of Service</li>
              <li className="hover:text-pink-500 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-pink-500 cursor-pointer">Returns</li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
