import { createContext, useContext, useMemo, useReducer } from "react";

const CartContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const p = action.payload;
      const found = state.items.find((i) => i.id === p.id);
      if (found) {
        return {
          ...state,
          items: state.items.map((i) =>
            i.id === p.id ? { ...i, qty: i.qty + 1 } : i
          ),
        };
      }
      return { ...state, items: [{ ...p, qty: 1 }, ...state.items] };
    }

    case "INC":
      return {
        ...state,
        items: state.items.map((i) =>
          i.id === action.payload ? { ...i, qty: i.qty + 1 } : i
        ),
      };

    case "DEC":
      return {
        ...state,
        items: state.items
          .map((i) =>
            i.id === action.payload ? { ...i, qty: i.qty - 1 } : i
          )
          .filter((i) => i.qty > 0),
      };

    case "REMOVE":
      return { ...state, items: state.items.filter((i) => i.id !== action.payload) };

    case "CLEAR":
      return { ...state, items: [] };

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { items: [] });

  const value = useMemo(() => {
    const count = state.items.reduce((sum, i) => sum + i.qty, 0);
    const total = state.items.reduce((sum, i) => sum + i.price * i.qty, 0);

    return {
      items: state.items,
      count,
      total,
      add: (p) => dispatch({ type: "ADD", payload: p }),
      inc: (id) => dispatch({ type: "INC", payload: id }),
      dec: (id) => dispatch({ type: "DEC", payload: id }),
      remove: (id) => dispatch({ type: "REMOVE", payload: id }),
      clear: () => dispatch({ type: "CLEAR" }),
    };
  }, [state.items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}