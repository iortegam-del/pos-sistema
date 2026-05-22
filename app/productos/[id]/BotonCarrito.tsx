"use client"; // Necesario porque usa hooks interactivos

import { useState } from "react"; // Hook para mostrar/ocultar el mensaje
import { useCarrito } from "@/app/context/CarritoContext"; // Importa el hook del carrito

// Define cómo se ve el producto que recibe este componente
interface Producto {
  id: number;
  nombre: string;
  precio: number;
  imagen: string;
  categoria: string;
}

export default function BotonCarrito({ producto }: { producto: Producto }) {
  const carrito = useCarrito(); // Obtiene el carrito global
  const [agregado, setAgregado] = useState(false); // Controla si se muestra el mensaje

  function handleAgregar() {
    if (carrito) {
      carrito.agregarProducto({ ...producto, cantidad: 1 }); // Agrega el producto
      setAgregado(true); // Muestra el mensaje

      // Después de 2 segundos oculta el mensaje
      setTimeout(() => setAgregado(false), 2000);
    }
  }

  return (
    <div>
      <button
        onClick={handleAgregar} // Al hacer click agrega el producto
        className="mt-6 w-full bg-black text-white py-3 rounded-lg font-semibold hover:bg-gray-800"
      >
        🛒 Agregar al carrito
      </button>

      {/* Mensaje que solo aparece cuando agregado es true */}
      {agregado && (
        <p className="mt-3 text-center text-green-600 font-semibold">
           Producto agregado al carrito
        </p>
      )}
    </div>
  );
}