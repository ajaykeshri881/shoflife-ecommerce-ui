import React from 'react';
import { ArrowRight } from 'lucide-react';

const Newsletter = () => {
    return (
        <div className="bg-gray-900 text-white py-16 px-4 sm:px-6 lg:px-8 mt-20 relative overflow-hidden">
            {/* Abstract Background Shapes */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-pink-600 opacity-20 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-purple-600 opacity-20 blur-3xl"></div>

            <div className="max-w-2xl mx-auto text-center relative z-10">
                <h2 className="text-3xl font-serif font-bold mb-4">Join our Lovely Community</h2>
                <p className="text-gray-300 mb-8">Get exclusive access to new drops, secret sales, and style inspiration directly to your inbox.</p>
                <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                    <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="flex-1 bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-pink-500 backdrop-blur-sm"
                    />
                    <button className="bg-pink-500 text-white px-8 py-3 rounded-full font-medium hover:bg-pink-600 transition shadow-lg shadow-pink-500/30 flex items-center justify-center gap-2">
                        Subscribe <ArrowRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Newsletter;
