import React from 'react';
import Hero from '../Components/Hero';
import TopProducts from '../Components/TopProducts';
import ProductCards from '../Components/ProductCards';

export default function Home() {
  return (
    <div className="Home">
      <Hero />
      <TopProducts />
      <ProductCards />
    </div>
  );
}