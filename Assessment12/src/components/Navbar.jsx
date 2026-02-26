import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();

  return (
    <header className="nav">
      <div className="container nav-row">
        <Link to="/" className="brand">
          Green<span>Mart</span>
        </Link>

        <nav className="links">
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            Products
          </NavLink>

          <NavLink to="/cart" className={({ isActive }) => (isActive ? "active" : "")}>
            Cart <span className="badge">{count}</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}