import { useEffect, useState } from 'react';
// Ilustraciones vectoriales propias para cada tipo de producto (sin imágenes externas).
const PALETAS = {
  Electrónicos: ['#0e3550', '#2f86b3'],
  Perfumes: ['#4a1f45', '#c0609c'],
  Accesorios: ['#6b3f0e', '#e0ae52'],
};

export const paleta = (cat) => PALETAS[cat] || ['#14503f', '#3aa386'];

function Dibujo({ nombre, id }) {
  const n = (nombre || '').toLowerCase();
  if (n.includes('proyector')) {
    return (
      <g>
        <polygon points="150,78 196,40 196,124" fill="#fff" opacity=".14" />
        <rect x="34" y="62" width="120" height="58" rx="14" fill="#f4f7f6" />
        <rect x="34" y="62" width="120" height="14" rx="7" fill="#fff" opacity=".6" />
        <circle cx="128" cy="91" r="20" fill="#16303b" />
        <circle cx="128" cy="91" r="13" fill="#2f86b3" />
        <circle cx="123" cy="86" r="4" fill="#fff" opacity=".7" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={48 + i * 11} y="88" width="6" height="20" rx="3" fill="#c9d6dc" />)}
        <rect x="52" y="120" width="12" height="8" rx="2" fill="#16303b" />
        <rect x="124" y="120" width="12" height="8" rx="2" fill="#16303b" />
      </g>
    );
  }
  if (n.includes('cámara') || n.includes('camara')) {
    return (
      <g>
        <rect x="40" y="38" width="110" height="26" rx="8" fill="#f4f7f6" />
        <rect x="64" y="60" width="26" height="40" rx="6" fill="#dfe8ec" />
        <circle cx="98" cy="100" r="34" fill="#f4f7f6" />
        <circle cx="98" cy="100" r="25" fill="#16303b" />
        <circle cx="98" cy="100" r="16" fill="#2f86b3" />
        <circle cx="92" cy="94" r="5" fill="#fff" opacity=".75" />
        <circle cx="140" cy="50" r="4" fill="#ff5a5a" />
        <path d="M150 28 q14 10 0 20 M158 22 q22 16 0 32" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" />
      </g>
    );
  }
  if (n.includes('perfume')) {
    const liquido = id % 2 ? '#e9b8d6' : '#d9a05b';
    return (
      <g>
        <rect x="82" y="22" width="36" height="22" rx="5" fill="#2a2a2a" />
        <rect x="92" y="44" width="16" height="12" fill="#cfd6d8" />
        <rect x="56" y="56" width="88" height="86" rx="16" fill="#fff" opacity=".92" />
        <rect x="64" y="86" width="72" height="48" rx="10" fill={liquido} />
        <rect x="76" y="98" width="48" height="24" rx="4" fill="#fff" opacity=".85" />
        <line x1="84" y1="106" x2="116" y2="106" stroke="#999" strokeWidth="2" />
        <line x1="88" y1="113" x2="112" y2="113" stroke="#bbb" strokeWidth="2" />
        <rect x="66" y="62" width="8" height="60" rx="4" fill="#fff" opacity=".7" />
      </g>
    );
  }
  if (n.includes('audífono') || n.includes('audifono')) {
    return (
      <g>
        <path d="M52 100 V86 a48 48 0 0 1 96 0 V100" fill="none" stroke="#f4f7f6" strokeWidth="9" strokeLinecap="round" />
        <rect x="38" y="92" width="26" height="44" rx="13" fill="#f4f7f6" />
        <rect x="136" y="92" width="26" height="44" rx="13" fill="#f4f7f6" />
        <rect x="44" y="100" width="14" height="28" rx="7" fill="#16303b" opacity=".35" />
        <rect x="142" y="100" width="14" height="28" rx="7" fill="#16303b" opacity=".35" />
      </g>
    );
  }
  if (n.includes('soporte')) {
    return (
      <g>
        <rect x="64" y="22" width="72" height="116" rx="14" fill="#16303b" />
        <rect x="70" y="30" width="60" height="100" rx="8" fill="#2f2f3a" />
        <rect x="74" y="40" width="52" height="8" rx="4" fill="#fff" opacity=".25" />
        <circle cx="100" cy="86" r="16" fill="#fff" opacity=".12" />
        <rect x="92" y="138" width="16" height="14" fill="#f4f7f6" />
        <rect x="50" y="150" width="100" height="8" rx="4" fill="#f4f7f6" />
      </g>
    );
  }
  return (
    <g>
      <rect x="54" y="50" width="92" height="76" rx="12" fill="#f4f7f6" />
      <rect x="54" y="50" width="92" height="22" rx="8" fill="#fff" opacity=".7" />
      <rect x="88" y="50" width="24" height="76" fill="#fff" opacity=".5" />
    </g>
  );
}

function Ilustracion({ producto, grande = false }) {
  const [a, b] = paleta(producto.categoria);
  const gid = `g${producto.id}${grande ? 'x' : ''}`;
  return (
    <svg viewBox="0 0 200 160" className={grande ? 'art art-grande' : 'art'} role="img" aria-label={producto.nombre}>
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="200" height="160" fill={`url(#${gid})`} />
      <circle cx="170" cy="20" r="46" fill="#fff" opacity=".08" />
      <circle cx="18" cy="150" r="38" fill="#fff" opacity=".07" />
      <ellipse cx="100" cy="150" rx="60" ry="6" fill="#000" opacity=".18" />
      <Dibujo nombre={producto.nombre} id={producto.id} />
    </svg>
  );
}

// Foto real del producto: productos/<id>.jpg (o .jpeg/.png/.webp). Si no existe, muestra la ilustración.
const EXT = ['jpg', 'jpeg', 'png', 'webp'];

export default function ProductArt({ producto, grande = false }) {
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [producto.id]);
  if (i >= EXT.length) return <Ilustracion producto={producto} grande={grande} />;
  return (
    <img
      key={`${producto.id}-${i}`}
      className={grande ? 'foto foto-grande' : 'foto'}
      src={`productos/${producto.id}.${EXT[i]}`}
      alt={producto.nombre}
      loading="lazy"
      onError={() => setI(i + 1)}
    />
  );
}
