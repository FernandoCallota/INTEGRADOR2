import { createContext, useContext, useState } from "react";

interface ItemCarrito {
  productoId: number;
  nombre: string;
  variante: string;
  precio: number;
  cantidad: number;
}

interface CartContextType {
  items: ItemCarrito[];
  agregar: (item: ItemCarrito) => void;
  quitar: (productoId: number, variante: string) => void;
  limpiar: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);

  const agregar = (item: ItemCarrito) => {
    setItems((prev) => {
      const existe = prev.find(
        (i) => i.productoId === item.productoId && i.variante === item.variante
      );
      if (existe) {
        return prev.map((i) =>
          i.productoId === item.productoId && i.variante === item.variante
            ? { ...i, cantidad: i.cantidad + item.cantidad }
            : i
        );
      }
      return [...prev, item];
    });
  };

  const quitar = (productoId: number, variante: string) => {
    setItems((prev) =>
      prev.filter(
        (i) => !(i.productoId === productoId && i.variante === variante)
      )
    );
  };

  const limpiar = () => setItems([]);

  return (
    <CartContext.Provider value={{ items, agregar, quitar, limpiar }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de un CartProvider");
  return ctx;
}