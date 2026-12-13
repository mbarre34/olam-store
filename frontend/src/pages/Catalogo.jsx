import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios';
import ProductoCard from '../components/ProductoCard';

export default function Catalogo() {
  // useState: datos, estado de carga, error y filtros
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoria, setCategoria] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');
  const [orden, setOrden] = useState('id');

  // useEffect: pide los productos a la API cuando se muestra la página
  useEffect(() => {
    api
      .get('/productos')
      .then((res) => setProductos(res.data))
      .catch(() => setError('No se pudo cargar el catálogo. ¿Están encendidos Apache y MySQL en XAMPP?'))
      .finally(() => setCargando(false));
  }, []);

  const categorias = useMemo(() => ['Todas', ...new Set(productos.map((p) => p.categoria))], [productos]);
  const conteo = (c) => (c === 'Todas' ? productos.length : productos.filter((p) => p.categoria === c).length);

  const visibles = useMemo(() => {
    const q = busqueda.trim().toLowerCase();
    let lista = productos.filter(
      (p) =>
        (categoria === 'Todas' || p.categoria === categoria) &&
        (!q || `${p.nombre} ${p.descripcion} ${p.categoria}`.toLowerCase().includes(q))
    );
    if (orden === 'menor') lista = [...lista].sort((a, b) => a.precio - b.precio);
    if (orden === 'mayor') lista = [...lista].sort((a, b) => b.precio - a.precio);
    if (orden === 'nombre') lista = [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre));
    return lista;
  }, [productos, categoria, busqueda, orden]);

  return (
    <>
      <section className="hero">
        <div className="hero-in">
          <span className="hero-pill">Nueva colección 2026</span>
          <h1>Tecnología, perfumes y accesorios <em>en un solo lugar</em></h1>
          <p>Elige tus productos, arma tu carrito y confirma el pedido en minutos. Te contactamos por WhatsApp para coordinar la entrega.</p>
          <div className="hero-acciones">
            <a href="#catalogo" className="btn btn-dorado">Ver catálogo</a>
            <a href="api-docs.html" className="btn btn-borde">API REST</a>
          </div>
          <ul className="hero-stats">
            <li><b>{productos.length || '—'}</b><span>productos</span></li>
            <li><b>{categorias.length > 1 ? categorias.length - 1 : '—'}</b><span>categorías</span></li>
            <li><b>24/7</b><span>pedidos en línea</span></li>
          </ul>
        </div>
      </section>

      <section className="beneficios">
        <div><span className="ico">⚡</span><div><b>Pedido rápido</b><small>Carrito y confirmación en pocos pasos</small></div></div>
        <div><span className="ico">📦</span><div><b>Stock en tiempo real</b><small>Se descuenta al confirmar tu pedido</small></div></div>
        <div><span className="ico">💬</span><div><b>Atención por WhatsApp</b><small>Coordinamos la entrega contigo</small></div></div>
      </section>

      <section id="catalogo" className="catalogo">
        <div className="catalogo-cab">
          <div>
            <h2>Catálogo</h2>
            <p className="sub">{cargando ? 'Cargando…' : `${visibles.length} producto${visibles.length === 1 ? '' : 's'}`}</p>
          </div>
          <div className="herramientas">
            <label className="buscador">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
              <input
                type="search"
                placeholder="Buscar producto…"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </label>
            <select value={orden} onChange={(e) => setOrden(e.target.value)} aria-label="Ordenar">
              <option value="id">Ordenar: destacados</option>
              <option value="menor">Precio: menor a mayor</option>
              <option value="mayor">Precio: mayor a menor</option>
              <option value="nombre">Nombre A-Z</option>
            </select>
          </div>
        </div>

        <div className="filtros">
          {categorias.map((c) => (
            <button key={c} className={c === categoria ? 'pill activa' : 'pill'} onClick={() => setCategoria(c)}>
              {c} <span className="n">{conteo(c)}</span>
            </button>
          ))}
        </div>

        {cargando && (
          <div className="grid">
            {[1, 2, 3, 4, 5, 6].map((i) => <div key={i} className="card esqueleto" />)}
          </div>
        )}
        {error && <p className="mensaje error">{error}</p>}
        {!cargando && !error && visibles.length === 0 && (
          <div className="vacio"><span>🔍</span><p>No encontramos productos con ese filtro.</p>
            <button className="btn" onClick={() => { setBusqueda(''); setCategoria('Todas'); }}>Limpiar filtros</button>
          </div>
        )}
        <div className="grid">
          {visibles.map((p) => <ProductoCard key={p.id} producto={p} />)}
        </div>
      </section>
    </>
  );
}
