import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PopularProducts from './components/PopularProducts';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-white min-h-screen font-sans selection:bg-pink-100 selection:text-pink-900">
      <Navbar cartCount={0} />
      <Hero />
      <PopularProducts />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;
