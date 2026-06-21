import React from 'react';
import Header from './Components/Header';
import Hero from './Components/Hero';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProductCards from './Components/ProductCard';
import TopProducts from './Components/TopProducts';

function App() {
  return (
     
    <div className="App">
      <Header />
      <Hero />
      <ProductCards />
      <TopProducts />
    </div>
  );
}

export default App;