import React from 'react';
import { Link } from 'react-router-dom';

export default function Cart({ cart = [], setCart = () => {} }) {
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const updateQuantity = (productId, delta) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: Math.max(1, item.quantity + delta) }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  return (
    <section className="cart-page">
      <div className="cart-header">
        <div>
          <p className="eyebrow">Your cart</p>
          <h1>Order summary</h1>
        </div>
        <Link to="/" className="ghost-button">
          Continue shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link to="/" className="primary-button">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />
                <div className="cart-item-body">
                  <h2>{item.name}</h2>
                  <p>{item.description}</p>
                  <div className="cart-item-controls">
                    <div className="quantity-selector">
                      <button type="button" onClick={() => updateQuantity(item.id, -1)}>-</button>
                      <span>{item.quantity}</span>
                      <button type="button" onClick={() => updateQuantity(item.id, 1)}>+</button>
                    </div>
                    <button type="button" className="ghost-button small" onClick={() => removeItem(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
                <strong>Rs {item.price * item.quantity}</strong>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <div className="summary-card">
              <p className="muted">Total items</p>
              <h2>{cart.reduce((sum, item) => sum + item.quantity, 0)}</h2>
            </div>
            <div className="summary-card">
              <p className="muted">Order total</p>
              <h2>Rs {totalPrice}</h2>
            </div>
            <button type="button" className="primary-button checkout-button">
              Proceed to checkout
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}
