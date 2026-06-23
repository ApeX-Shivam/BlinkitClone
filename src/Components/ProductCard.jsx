import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';

export default function ProductCards({ cart = [], setCart = () => {} }) {
  const getQuantity = (productId) => cart.find((item) => item.id === productId)?.quantity ?? 0;

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  return (
    <section className="product-section">
      <div className="section-heading">
        <p>Fresh picks</p>
        <h2>Daily essentials</h2>
      </div>

      <div className="product-grid">
        {products.map((product) => {
          const quantity = getQuantity(product.id);

          return (
            <article className="product-card" key={product.id}>
              <Link to={`/product/${product.id}`} className="product-card-link">
                <img src={product.image} alt={product.name} />
              </Link>
              <div className="product-card-body">
                <span className="product-weight">{product.weight}</span>
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-card-footer">
                  <strong>Rs {product.price}</strong>
                  <button type="button" onClick={() => addToCart(product)}>
                    {quantity > 0 ? `Add (${quantity})` : 'Add'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
