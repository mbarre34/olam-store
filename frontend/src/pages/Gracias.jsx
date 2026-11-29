import { Link } from 'react-router-dom';

export default function Gracias() {
  return (
    <section className="mensaje">
      <h1>¡Gracias por tu compra!</h1>
      <p>Tu pedido fue registrado. Te contactaremos por WhatsApp para coordinar la entrega.</p>
      <Link to="/" className="btn">Seguir comprando</Link>
    </section>
  );
}
