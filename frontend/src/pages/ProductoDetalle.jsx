import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { formatoCOP } from '../utils';

export default function ProductoDetalle() {
  const { id } = useParams(); // parámetro de la ruta /producto/:id
  const { dispatch } = useCart();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get(`/productos/${id}`)
      .then((res) => setProducto(res.data))
      .catch((e) =>
        setError(e.response?.status === 404 ? 'Producto no encontrado.' : 'Error al cargar el producto.')
      );
  }, [id]);

  if (error) return <p className="mensaje error">{error}</p>;
  if (!producto) return <p className="mensaje">Cargando...</p>;

  return (
    <section className="detalle">
      <Link to="/" className="volver">← Volver al catálogo</Link>
      <span className="chip">{producto.categoria}</span>
      <h1>{producto.nombre}</h1>
      <p>{producto.descripcion}</p>
      <p className="precio">{formatoCOP(producto.precio)}</p>
      <p className="stock">{producto.stock > 0 ? `${producto.stock} disponibles` : 'Agotado'}</p>
      <button
        className="btn"
        disabled={producto.stock === 0}
        onClick={() => dispatch({ type: 'AGREGAR', producto })}
      >
        Agregar al carrito
      </button>
    </section>
  );
}
