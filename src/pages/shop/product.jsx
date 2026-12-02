import React, { useContext } from "react";
import { ShopContext } from "../../context/shop-context";

export const Product = ({ data }) => {
  const { id, productName, price, productImage } = data;
  const { addToCart, cartItems } = useContext(ShopContext);
  const count = cartItems[id] || 0;

  return (
    <article className="product-card">
      <div className="product-img-wrap">
        <img src={productImage} alt={productName} className="product-img" />
      </div>

      <h3 className="product-name" title={productName}>
        {productName}
      </h3>

      <p className="product-price">${price}</p>

      <button
        type="button"
        className="add-to-cart-btn"
        onClick={() => addToCart(id)}
      >
        Add To Cart {count > 0 && `(${count})`}
      </button>
    </article>
  );
};