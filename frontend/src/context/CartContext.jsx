import { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

// useReducer: todas las acciones del carrito en un solo lugar.
function cartReducer(state, action) {
  switch (action.type) {
    case 'AGREGAR': {
      const n = action.cantidad || 1;
      const existe = state.find((i) => i.id === action.producto.id);
      if (existe) {
        return state.map((i) =>
          i.id === action.producto.id
            ? { ...i, cantidad: Math.min(i.cantidad + n, i.stock) }
            : i
        );
      }
      return [...state, { ...action.producto, cantidad: Math.min(n, action.producto.stock) }];
    }
    case 'QUITAR':
      return state.filter((i) => i.id !== action.id);
    case 'CAMBIAR_CANTIDAD':
      return state.map((i) =>
        i.id === action.id
          ? { ...i, cantidad: Math.max(1, Math.min(action.cantidad, i.stock)) }
          : i
      );
    case 'VACIAR':
      return [];
    default:
      return state;
  }
}

// Context API: el carrito queda disponible para toda la aplicación.
export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, []);
  const total = items.reduce((suma, i) => suma + i.precio * i.cantidad, 0);
  const cantidadTotal = items.reduce((suma, i) => suma + i.cantidad, 0);

  return (
    <CartContext.Provider value={{ items, total, cantidadTotal, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart debe usarse dentro de CartProvider');
  return ctx;
}
