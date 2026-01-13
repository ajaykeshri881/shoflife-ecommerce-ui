import React from 'react';
import { ArrowRight } from 'lucide-react';
import ProductCard from './ProductCard';
import { productsData } from '../data/products';

const PopularProducts = () => {
  const handleAddToCart = (product) => {
    console.log(`clicked add to cart for: ${product.name}`);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16" id="shop">
      <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900">Popular this week</h2>
            <p className="mt-2 text-gray-500">Our most loved items, hand-picked for you.</p>
          </div>
          <button className="hidden sm:flex items-center text-pink-600 font-medium hover:text-pink-700 transition">
            View all <ArrowRight size={16} className="ml-1" />
          </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8">
        {productsData.map((product) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            onAddToCart={handleAddToCart} 
          />
        ))}
      </div>
    </main>
  );
};

export default PopularProducts;
