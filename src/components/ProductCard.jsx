import React from 'react';
import { ShoppingBag, Heart, Star } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
      {/* Image Container */}
      <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-200 xl:aspect-w-7 xl:aspect-h-8 relative h-72">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-center object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        {/* Overlay Action Button */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
             <button 
                onClick={() => onAddToCart(product)}
                className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white text-gray-900 px-6 py-2 rounded-full font-medium shadow-lg hover:bg-pink-500 hover:text-white flex items-center gap-2"
             >
                <ShoppingBag size={16} />
                Add to Cart
             </button>
        </div>

      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
           <h3 className="text-lg font-medium text-gray-900 group-hover:text-pink-600 transition-colors">
             {product.name}
           </h3>
           <span className="text-lg font-bold text-gray-900">₹{product.price}</span>
        </div>
        
        <div className="flex items-center justify-between">
           <p className="text-sm text-gray-500">{product.category}</p>
           <div className="flex items-center">
             <Star className="w-4 h-4 text-yellow-400 fill-current" />
             <span className="ml-1 text-sm font-medium text-gray-600">{product.rating}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
