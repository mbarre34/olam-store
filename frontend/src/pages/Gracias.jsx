import { Link } from 'react-router-dom';

export default function Gracias() {
  return (
    <div className="contenedor">
      <section className="gracias">
        <svg className="check" viewBox="0 0 52 52" width="84" height="84">
          <circle cx="26" cy="26" r="24" fill="none" stroke="#1f6f5c" strokeWidth="3" />
          <path d="M14 27l8 8 16-17" fill="none" stroke="#1f6f5c" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h1>¡Gracias por tu compra!</h1>
        <p>Tu pedido fue registrado correctamente. Te contactaremos por WhatsApp para coordinar la entrega.</p>
        <Link to="/" className="btn btn-grande">Seguir comprando</Link>
      </section>
    </div>
  );
}
