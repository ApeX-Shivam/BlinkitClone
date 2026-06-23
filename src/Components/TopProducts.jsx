import React from 'react';

const categories = ['Fruits', 'Dairy', 'Snacks', 'Bakery', 'Beverages', 'Vegetables'];

export default function TopProducts() {
  return (
    <section className="top-products">
      <div className="section-heading">
        <p>Shop by category</p>
        <h2>Top products near you</h2>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <button className="category-pill" key={category} type="button">
            {category}
          </button>
        ))}
      </div>
    </section>
  );
}
