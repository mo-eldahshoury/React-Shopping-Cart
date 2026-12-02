import React, { useContext } from "react";
import { ShopContext } from "../../context/shop-context";

export const CartItem = ({ data }) => {
  const { id, productName, price, productImage } = data;
  const { cartItems, addToCart, removeFromCart, updateCartItemCount } =
    useContext(ShopContext);

  const count = cartItems[id] || 0;

  return (
    <div className="cart-row-card">
      <img src={productImage} alt={productName} className="cart-row-img" />

      <div className="cart-row-details">
        <p className="cart-row-name">{productName}</p>
        <p className="cart-row-price">Price: ${price}</p>

        <div className="cart-qty-box">
          <button type="button" onClick={() => removeFromCart(id)}>
            -
          </button>
          <input
            type="number"
            min="0"
            value={count}
            onChange={(e) => updateCartItemCount(Number(e.target.value), id)}
          />
          <button type="button" onClick={() => addToCart(id)}>
            +
          </button>
        </div>
      </div>

      <div className="cart-row-subtotal">${(price * count).toFixed(2)}</div>
    </div>
  );
};