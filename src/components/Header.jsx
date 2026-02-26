import React from "react";
import { NavLink } from "react-router-dom";
import "./Header.css";

import { FaShoppingCart, FaHeart } from "react-icons/fa";

function Header() {
  return (
    <nav className="header">
      <NavLink to="/" className="nav-link">Главная</NavLink>
      <NavLink to="/products" className="nav-link">Товары</NavLink>
      <NavLink to="/about" className="nav-link">О нас</NavLink>
        <NavLink to="/register" className="nav-link">
          Контакты
        </NavLink>
        <NavLink to="/corzin"><FaShoppingCart className="icon-btn" /></NavLink>


    </nav>
  );
}
export default Header;
