import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatoCOP } from '../utils';
import ProductArt from './ProductArt';

export default function ProductoCard({ producto }) {
  const { dispatch } = useCart();
  const toast = useToast();
  const agotado = producto.stock === 0;
  const pocas = !agotado && producto.stock <= 15;

  const agregar = () => {
    dispatch({ type: 'AGREGAR', producto });
    toast(`${producto.nombre} agregado al carrito`);
  };

  return (
    <article className="card">
      <Link to={`/producto/${producto.id}`} className="card-media">
        <ProductArt producto={producto} />
        <span className="chip chip-flot">{producto.categoria}</span>
        {agotado && <span className="tag tag-agotado">Agotado</span>}
        {pocas && <span className="tag tag-pocas">Últimas unidades</span>}
      </Link>
      <div className="card-body">
        <h3><Link to={`/producto/${producto.id}`}>{producto.nombre}</Link></h3>
        <p className="desc">{producto.descripcion}</p>
        <div className="card-pie">
          <div>
            <p className="precio">{formatoCOP(producto.precio)}</p>
            <p className="stock">{agotado ? 'Sin stock' : `${producto.stock} disponibles`}</p>
          </div>
          <button className="btn btn-icon" disabled={agotado} onClick={agregar} aria-label="Agregar al carrito">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            Agregar
          </button>
        </div>
      </div>
    </article>
  );
}
