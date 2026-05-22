"use client";

import { createContext, useContext, useState, useEffect } from "react";

interface ProductoCarrito {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
  cantidad: number;
}

interface CarritoContextType {
  carrito: ProductoCarrito[];
  agregarProducto: (producto: ProductoCarrito) => void;
  quitarProducto: (id: number) => void;
  vaciarCarrito: () => void;
}

const CarritoContext = createContext<CarritoContextType | null>(null);

export function CarritoProvider({ children }: { children: React.ReactNode }) {

  const [carrito, setCarrito] = useState<ProductoCarrito[]>([]); // Empieza vacío siempre
  const [listo, setListo] = useState(false); // Controla si el navegador ya cargó

  useEffect(() => {
    // Este código solo corre en el navegador, nunca en el servidor
    const guardado = localStorage.getItem("carrito"); // Lee el carrito guardado
    if (guardado) setCarrito(JSON.parse(guardado)); // Si existe lo carga
    setListo(true); // Marca que el navegador ya está listo
  }, []); // Solo se ejecuta una vez al montar el componente

  useEffect(() => {
    if (!listo) return; // No guarda hasta que el navegador esté listo
    localStorage.setItem("carrito", JSON.stringify(carrito)); // Guarda el carrito
  }, [carrito, listo]); // Se ejecuta cuando carrito o listo cambian

  function agregarProducto(producto: ProductoCarrito) {
    setCarrito((prev) => {
      const existe = prev.find((p) => p.id === producto.id);
      if (existe) {
        return prev.map((p) =>
          p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
        );
      }
      return [...prev, { ...producto, cantidad: 1 }];
    });
  }

  function quitarProducto(id: number) {
    setCarrito((prev) => prev.filter((p) => p.id !== id));
  }

  function vaciarCarrito() {
    setCarrito([]);
  }

  return (
    <CarritoContext.Provider value={{ carrito, agregarProducto, quitarProducto, vaciarCarrito }}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  return useContext(CarritoContext);
}