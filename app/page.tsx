"use client";

import { useState } from "react";
import { productos } from "@/data/productos";
import Image from "next/image";
import Link from "next/link";
import { useCarrito } from "@/app/context/CarritoContext";

const categorias = ["Todos", "Comida", "Bebidas", "Postres"];

export default function HomePage() {
  const [categoriaActiva, setCategoriaActiva] = useState("Todos");

  // Obtiene el total de productos en el carrito
  const carritoContext = useCarrito();
  const totalProductos = carritoContext?.carrito.reduce((acc, p) => acc + p.cantidad, 0) ?? 0;

  const productosFiltrados =
    categoriaActiva === "Todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaActiva);

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Barra de navegación superior */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        {/* sticky top-0: se queda pegada arriba al hacer scroll */}
        {/* z-10: aparece encima de todo lo demás */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">🍽️ Mi Sistema </h1>
          <p className="text-sm text-gray-500">Selecciona tus productos</p>
        </div>

        {/* Botón del carrito con contador */}
        <Link
          href="/carrito"
          className="relative bg-black text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
        >
          🛒 Carrito
          {/* Contador rojo que solo aparece si hay productos */}
          {totalProductos > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {totalProductos}
            </span>
          )}
        </Link>
      </nav>

      <div className="px-8 py-6">

        {/* Botones de categoría */}
        <div className="flex gap-3 mb-8 overflow-x-auto pb-2">
          {/* overflow-x-auto: permite scroll horizontal en pantallas pequeñas */}
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`px-5 py-2 rounded-full font-semibold border-2 whitespace-nowrap transition-all
                ${categoriaActiva === cat
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 border-gray-200 hover:border-gray-400"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Cuadrícula de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* grid-cols-1: 1 columna en móvil */}
          {/* sm:grid-cols-2: 2 columnas en tablet */}
          {/* lg:grid-cols-3: 3 columnas en pantallas grandes */}
          {productosFiltrados.map((producto) => (
            <Link
              href={`/productos/${producto.id}`}
              key={producto.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow group"
              // group: permite aplicar estilos a hijos cuando el padre tiene hover
            >
              {/* Contenedor de imagen */}
              <div className="relative w-full h-52 overflow-hidden">
                <Image
                  src={producto.imagen}
                  alt={producto.nombre}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  // scale-105: zoom suave al pasar el mouse
                  // duration-300: animación de 300ms
                />
              </div>

              {/* Información del producto */}
              <div className="p-4">
                <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
                  {producto.categoria}
                </span>
                <h2 className="text-lg font-bold text-gray-900 mt-1">{producto.nombre}</h2>
                <div className="flex justify-between items-center mt-3">
                  <p className="text-green-600 text-xl font-bold">${producto.precio}</p>
                  <span className="text-sm text-gray-400 font-medium">Ver detalle →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}