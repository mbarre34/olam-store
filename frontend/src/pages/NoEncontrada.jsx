import { Link } from 'react-router-dom';

export default function NoEncontrada() {
  return (
    <p className="mensaje">
      Página no encontrada. <Link to="/">Volver al inicio</Link>
    </p>
  );
}
