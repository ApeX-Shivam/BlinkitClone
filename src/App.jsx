import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Components/Header';
import Hero from './Components/Hero';
import ProductCards from './Components/ProductCard';
import TopProducts from './Components/TopProducts';
import ProductDetails from './Pages/ProductDetails';
import Cart from './Pages/Cart';
import Login from './Pages/Login';

function App() {
  const [cart, setCart] = useState([]);
  const cartTotal = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="App">
      <Header cartTotal={cartTotal} />
      <Routes>
        <Route
          path="/"
          element={
            <main>
              <Hero />
              <TopProducts />
              <ProductCards cart={cart} setCart={setCart} />
            </main>
          }
        />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </div>
  );
}

export default App;