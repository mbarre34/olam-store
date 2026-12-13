import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { formatoCOP } from '../utils';
import ProductArt from '../components/ProductArt';

export default function Carrito() {
  const { items, total, cantidadTotal, dispatch } = useCart();
  const navigate = useNavigate(); // navegación programática
  const [form, setForm] = useState({ cliente: '', telefono: '', direccion: '' });
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  const cambiar = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const confirmar = async (e) => {
    e.preventDefault();
    setError('');
    setEnviando(true);
    try {
      // Un pedido por cada producto del carrito (POST /api/pedidos)
      await Promise.all(
        items.map((i) =>
          api.post('/pedidos', { ...form, productoId: i.id, cantidad: i.cantidad })
        )
      );
      dispatch({ type: 'VACIAR' });
      navigate('/gracias');
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo registrar el pedido.');
    } finally {
      setEnviando(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="contenedor">
        <div className="vacio vacio-grande">
          <span>🛒</span>
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos del catálogo para empezar tu pedido.</p>
          <Link to="/" className="btn">Ver catálogo</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="contenedor">
      <h1 className="titulo-pag">Tu carrito</h1>
      <ol className="pasos">
        <li className="hecho"><i>1</i> Carrito</li>
        <li className="actual"><i>2</i> Datos de entrega</li>
        <li><i>3</i> Confirmación</li>
      </ol>

      <div className="carrito-layout">
        <div className="carrito-items">
          {items.map((i) => (
            <article key={i.id} className="item">
              <div className="item-art"><ProductArt producto={i} /></div>
              <div className="item-info">
                <Link to={`/producto/${i.id}`}>{i.nombre}</Link>
                <small>{i.categoria} · {formatoCOP(i.precio)} c/u</small>
                <div className="stepper stepper-peq">
                  <button onClick={() => dispatch({ type: 'CAMBIAR_CANTIDAD', id: i.id, cantidad: i.cantidad - 1 })} disabled={i.cantidad <= 1}>−</button>
                  <span>{i.cantidad}</span>
                  <button onClick={() => dispatch({ type: 'CAMBIAR_CANTIDAD', id: i.id, cantidad: i.cantidad + 1 })} disabled={i.cantidad >= i.stock}>+</button>
                </div>
              </div>
              <div className="item-der">
                <b>{formatoCOP(i.precio * i.cantidad)}</b>
                <button className="link-quitar" onClick={() => dispatch({ type: 'QUITAR', id: i.id })}>Quitar</button>
              </div>
            </article>
          ))}
        </div>

        <aside className="resumen">
          <h2>Resumen</h2>
          <div className="fila"><span>Unidades</span><b>{cantidadTotal}</b></div>
          <div className="fila"><span>Subtotal</span><b>{formatoCOP(total)}</b></div>
          <div className="fila"><span>Envío</span><b>Se acuerda por WhatsApp</b></div>
          <div className="fila total"><span>Total</span><b>{formatoCOP(total)}</b></div>

          <form onSubmit={confirmar} className="formulario">
            <h3>Datos de entrega</h3>
            <label>Nombre completo<input name="cliente" placeholder="Ej: Laura Gómez" value={form.cliente} onChange={cambiar} required /></label>
            <label>Teléfono / WhatsApp<input name="telefono" placeholder="Ej: 300 000 0000" value={form.telefono} onChange={cambiar} required /></label>
            <label>Dirección y ciudad<input name="direccion" placeholder="Ej: Calle 10 #5-20, El Banco" value={form.direccion} onChange={cambiar} required /></label>
            {error && <p className="mensaje error">{error}</p>}
            <button className="btn btn-grande" disabled={enviando}>
              {enviando ? 'Enviando…' : 'Confirmar pedido'}
            </button>
            <small className="nota">Al confirmar, el stock se actualiza y te contactamos por WhatsApp.</small>
          </form>
        </aside>
      </div>
    </div>
  );
}
