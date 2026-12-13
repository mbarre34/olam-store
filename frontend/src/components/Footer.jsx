import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-in">
        <div>
          <div className="logo logo-pie"><span className="logo-mark">O</span><span>Olam<b>Store</b></span></div>
          <p>Tecnología, perfumes y accesorios. Pedido sencillo y confirmación por WhatsApp.</p>
        </div>
        <div>
          <h4>Tienda</h4>
          <Link to="/">Catálogo</Link>
          <Link to="/carrito">Carrito</Link>
          <a href="api-docs.html">Documentación de la API</a>
        </div>
        <div>
          <h4>Tecnología</h4>
          <span>React 18 · Vite · Axios</span>
          <span>PHP 8 · MySQL (XAMPP)</span>
          <span>API REST con JSON</span>
        </div>
      </div>
      <div className="footer-bottom">
        © 2026 Olam Store · Proyecto académico de Ingeniería de Software, Corporación Universitaria Iberoamericana
      </div>
    </footer>
  );
}
