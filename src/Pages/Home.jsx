import React from "react";
import Hero from "../Components/Hero";
import ProductCards from "../Components/ProductCards";

export default function Home() {
  return (
    <div className="Home">
      
      <Hero />
      <ProductCards />
      <TaskController />

    </div>
  );
}