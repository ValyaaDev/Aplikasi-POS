import { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

function Navbar() {

  const { cart } = useContext(CartContext);

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        BeautyStore
      </Link>

      <ul className="nav-links">

        <li><a href="#about">About</a></li>

        <li><a href="#services">Products</a></li>

        <li><a href="#contact">Contact</a></li>

      </ul>

      <Link to="/cart" className="cart-icon">
        🛒 {cart.length}
      </Link>

    </nav>
  );
}

export default Navbar;