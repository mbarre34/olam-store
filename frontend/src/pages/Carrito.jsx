import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useCart } from '../context/CartContext';
import { formatoCOP } from '../utils';

export default function Carrito() {
  const { items, total, dispatch } = useCart();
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
      <p className="mensaje">
        Tu carrito está vacío. <Link to="/">Ver catálogo</Link>
      </p>
    );
  }

  return (
    <section>
      <h1>Carrito</h1>
      <table className="tabla">
        <thead>
          <tr><th>Producto</th><th>Cantidad</th><th>Subtotal</th><th></th></tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id}>
              <td>{i.nombre}</td>
              <td>
                <input
                  type="number"
                  min="1"
                  max={i.stock}
                  value={i.cantidad}
                  onChange={(e) =>
                    dispatch({ type: 'CAMBIAR_CANTIDAD', id: i.id, cantidad: Number(e.target.value) })
                  }
                />
              </td>
              <td>{formatoCOP(i.precio * i.cantidad)}</td>
              <td>
                <button className="btn btn-claro" onClick={() => dispatch({ type: 'QUITAR', id: i.id })}>
                  Quitar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="total">Total: {formatoCOP(total)}</p>

      <form onSubmit={confirmar} className="formulario">
        <h2>Datos de entrega</h2>
        <input name="cliente" placeholder="Nombre completo" value={form.cliente} onChange={cambiar} required />
        <input name="telefono" placeholder="Teléfono / WhatsApp" value={form.telefono} onChange={cambiar} required />
        <input name="direccion" placeholder="Dirección y ciudad" value={form.direccion} onChange={cambiar} required />
        {error && <p className="mensaje error">{error}</p>}
        <button className="btn" disabled={enviando}>
          {enviando ? 'Enviando...' : 'Confirmar pedido'}
        </button>
      </form>
    </section>
  );
}
