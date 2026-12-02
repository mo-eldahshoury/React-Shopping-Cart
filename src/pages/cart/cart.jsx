import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ShopContext } from "../../context/shop-context";
import { PRODUCTS } from "../../products";
import { CartItem } from "./cart-item";
import "./cart.css";

export const Cart = () => {
  const { cartItems, getTotalCartAmount, checkout } = useContext(ShopContext);
  const totalAmount = getTotalCartAmount();
  const navigate = useNavigate();

  const itemsInCart = PRODUCTS.filter(
    (product) => (cartItems[product.id] || 0) > 0
  );

  return (
    <div className="cart-container">
      <h1 className="cart-heading">Your Cart Items</h1>

      {totalAmount > 0 && itemsInCart.length > 0 ? (
        <div className="cart-grid">
          <div className="cart-list">
            {itemsInCart.map((product) => (
              <CartItem key={product.id} data={product} />
            ))}
          </div>

          <div className="cart-summary-box">
            <h2>Summary</h2>
            <div className="summary-line">
              <span>Subtotal</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>

            <div className="summary-btns">
              <button
                type="button"
                className="cart-btn-secondary"
                onClick={() => navigate("/")}
              >
                Continue Shopping
              </button>
              <button
                type="button"
                className="cart-btn-primary"
                onClick={() => {
                  checkout();
                  navigate("/checkout");
                }}
              >
                Checkout
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="cart-empty-box">
          <h2>Your Shopping Cart is Empty</h2>
          <button
            type="button"
            className="cart-btn-primary"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      )}
    </div>
  );
};