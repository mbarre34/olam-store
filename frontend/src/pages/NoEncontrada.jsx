import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <div className="contenedor">
      <div className="vacio vacio-grande">
        <span>🧭</span>
        <h2>Página no encontrada</h2>
        <p>La dirección que buscas no existe.</p>
        <Link to="/" className="btn">Volver al catálogo</Link>
      </div>
    </div>
  );
}
