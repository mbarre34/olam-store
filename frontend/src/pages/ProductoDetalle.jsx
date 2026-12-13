import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';
import { formatoCOP } from '../utils';
import ProductArt from '../components/ProductArt';
import ProductoCard from '../components/ProductoCard';

export default function ProductoDetalle() {
  const { id } = useParams(); // parámetro de la ruta /producto/:id
  const { dispatch } = useCart();
  const toast = useToast();
  const [producto, setProducto] = useState(null);
  const [relacionados, setRelacionados] = useState([]);
  const [cantidad, setCantidad] = useState(1);
  const [error, setError] = useState('');

  useEffect(() => {
    setProducto(null);
    setCantidad(1);
    window.scrollTo(0, 0);
    api
      .get(`/productos/${id}`)
      .then((res) => {
        setProducto(res.data);
        return api.get('/productos');
      })
      .then((res) =>
        setRelacionados(res.data.filter((p) => p.id !== Number(id)).slice(0, 3))
      )
      .catch((e) =>
        setError(e.response?.status === 404 ? 'Producto no encontrado.' : 'Error al cargar el producto.')
      );
  }, [id]);

  if (error) return <p className="mensaje error">{error}</p>;
  if (!producto) return <p className="mensaje">Cargando...</p>;

  const agotado = producto.stock === 0;
  const agregar = () => {
    dispatch({ type: 'AGREGAR', producto, cantidad });
    toast(`${cantidad} × ${producto.nombre} al carrito`);
  };

  return (
    <div className="contenedor">
      <nav className="migas"><Link to="/">Catálogo</Link> / <span>{producto.categoria}</span> / <b>{producto.nombre}</b></nav>
      <section className="detalle">
        <div className="detalle-media"><ProductArt producto={producto} grande /></div>
        <div className="detalle-info">
          <span className="chip">{producto.categoria}</span>
          <h1>{producto.nombre}</h1>
          <p className="detalle-desc">{producto.descripcion}</p>
          <p className="precio precio-grande">{formatoCOP(producto.precio)}</p>
          <p className={agotado ? 'estado agotado' : 'estado disponible'}>
            <i /> {agotado ? 'Agotado' : `En stock · ${producto.stock} unidades`}
          </p>

          <div className="compra">
            <div className="stepper">
              <button onClick={() => setCantidad((c) => Math.max(1, c - 1))} disabled={agotado || cantidad <= 1}>−</button>
              <span>{cantidad}</span>
              <button onClick={() => setCantidad((c) => Math.min(producto.stock, c + 1))} disabled={agotado || cantidad >= producto.stock}>+</button>
            </div>
            <button className="btn btn-grande" disabled={agotado} onClick={agregar}>
              Agregar al carrito · {formatoCOP(producto.precio * cantidad)}
            </button>
          </div>

          <ul className="ficha">
            <li><span>Categoría</span><b>{producto.categoria}</b></li>
            <li><span>Referencia</span><b>OLAM-{String(producto.id).padStart(4, '0')}</b></li>
            <li><span>Entrega</span><b>Coordinada por WhatsApp</b></li>
          </ul>
        </div>
      </section>

      {relacionados.length > 0 && (
        <section className="relacionados">
          <h2>También te puede interesar</h2>
          <div className="grid">
            {relacionados.map((p) => <ProductoCard key={p.id} producto={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
