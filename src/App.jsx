import './App.css';
import { Routes, Route } from 'react-router-dom';
import Nav from '../component/nav/nav';
import Hero from '../component/hero/Hero';
import Product from '../component/product/Product';
import Footer from '../component/footer/Footer';
import { useState } from 'react';

import About from '../pages/about/About';
import Contact from '../pages/contact/Contact';
import Cart from '../pages/cart/Cart'; // 1. ADD THIS IMPORT

function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
    // The alert confirms the function is running
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className='flex flex-col min-h-screen'>
      <Nav cartCount={cart.length} />

      <main className='flex-grow'>
        <Routes>
          <Route
            path='/'
            element={
              <>
                <Hero />
                <Product addToCart={addToCart} />
              </>
            }
          />

          <Route path='/about' element={<About />} />
          <Route path='/contact' element={<Contact />} />

          {/* 2. ADD THIS ROUTE SO THE CART PAGE CAN OPEN */}
          <Route path='/cart' element={<Cart cartItems={cart} />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
