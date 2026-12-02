import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ShoppingCart, List, X, Cpu, Sun, Moon } from "phosphor-react";
import { ShopContext } from "../context/shop-context";
import "./navbar.css";

export const Navbar = () => {
  const { getTotalCartItems, theme, toggleTheme } = useContext(ShopContext);
  const totalItems = getTotalCartItems ? getTotalCartItems() : 0;
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-icon" aria-hidden="true">
            <Cpu size={20} weight="bold" />
          </span>
          <span className="brand-name">MoTech Shop</span>
        </Link>

        <nav
          className={`links ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Shop
          </NavLink>

          <NavLink
            to="/contact"
            onClick={closeMenu}
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Contact
          </NavLink>

          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
            title={theme === "dark" ? "Light Mode" : "Dark Mode"}
          >
            {theme === "dark" ? <Sun size={18} weight="bold" /> : <Moon size={18} weight="bold" />}
          </button>

          <Link
            to="/cart"
            onClick={closeMenu}
            className="cart-btn"
            aria-label={`Shopping cart with ${totalItems} items`}
          >
            <ShoppingCart size={22} weight="regular" />
            <span className="cart-badge">{totalItems}</span>
          </Link>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={24} /> : <List size={24} />}
        </button>
      </div>
    </header>
  );
};