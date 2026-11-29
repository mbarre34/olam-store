import { useEffect, useState } from 'react';
import api from '../api/axios';
import ProductoCard from '../components/ProductoCard';

export default function Catalogo() {
  // useState: datos, estado de carga, error y filtro
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [categoria, setCategoria] = useState('Todas');

  // useEffect: pide los productos a la API cuando se muestra la página
  useEffect(() => {
    api
      .get('/productos')
      .then((res) => setProductos(res.data))
      .catch(() => setError('No se pudo cargar el catálogo. ¿Está encendido el servidor?'))
      .finally(() => setCargando(false));
  }, []);

  const categorias = ['Todas', ...new Set(productos.map((p) => p.categoria))];
  const visibles =
    categoria === 'Todas' ? productos : productos.filter((p) => p.categoria === categoria);

  if (cargando) return <p className="mensaje">Cargando productos...</p>;
  if (error) return <p className="mensaje error">{error}</p>;

  return (
    <section>
      <h1>Catálogo</h1>
      <div className="filtros">
        {categorias.map((c) => (
          <button
            key={c}
            className={c === categoria ? 'btn' : 'btn btn-claro'}
            onClick={() => setCategoria(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid">
        {visibles.map((p) => (
          <ProductoCard key={p.id} producto={p} />
        ))}
      </div>
    </section>
  );
}
