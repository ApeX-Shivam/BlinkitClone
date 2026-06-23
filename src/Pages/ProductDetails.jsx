import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="product-details-page">
        <p>Product not found.</p>
        <Link to="/" className="ghost-button">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <section className="product-details-page">
      <div className="product-details-card">
        <img src={product.image} alt={product.name} />
        <div className="product-details-info">
          <span className="product-weight">{product.weight}</span>
          <h1>{product.name}</h1>
          <p className="product-details-description">{product.description}</p>
          <p className="product-details-extra">{product.details}</p>
          <div className="product-details-meta">
            <strong>Rs {product.price}</strong>
            <Link to="/" className="ghost-button">
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
