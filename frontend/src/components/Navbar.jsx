import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { cantidadTotal } = useCart();
  return (
    <header className="navbar">
      <Link to="/" className="logo">Olam Store</Link>
      <nav>
        <NavLink to="/" end>Catálogo</NavLink>
        <NavLink to="/carrito">Carrito ({cantidadTotal})</NavLink>
      </nav>
    </header>
  );
}
