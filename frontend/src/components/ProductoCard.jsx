import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatoCOP } from '../utils';

export default function ProductoCard({ producto }) {
  const { dispatch } = useCart();
  const agotado = producto.stock === 0;

  return (
    <article className="card">
      <span className="chip">{producto.categoria}</span>
      <h3>{producto.nombre}</h3>
      <p className="precio">{formatoCOP(producto.precio)}</p>
      <p className="stock">{agotado ? 'Agotado' : `${producto.stock} disponibles`}</p>
      <div className="acciones">
        <Link to={`/producto/${producto.id}`} className="btn btn-claro">Ver detalle</Link>
        <button
          className="btn"
          disabled={agotado}
          onClick={() => dispatch({ type: 'AGREGAR', producto })}
        >
          Agregar
        </button>
      </div>
    </article>
  );
}
