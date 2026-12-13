import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cantidadTotal } = useCart();
  return (
    <header className="navbar">
      <div className="navbar-in">
        <Link to="/" className="logo">
          <span className="logo-mark">O</span>
          <span>Olam<b>Store</b></span>
        </Link>
        <nav>
          <NavLink to="/" end>Catálogo</NavLink>
          <NavLink to="/carrito" className="nav-carrito">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
              <path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.5L21 8H6" />
            </svg>
            Carrito
            {cantidadTotal > 0 && <span className="badge">{cantidadTotal}</span>}
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
