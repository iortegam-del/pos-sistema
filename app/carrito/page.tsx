"use client"; // Necesario porque usa hooks interactivos

import { useCarrito } from "@/app/context/CarritoContext"; // Importa el hook del carrito
import Image from "next/image"; // Componente optimizado de imágenes
import Link from "next/link"; // Componente para navegar entre páginas

export default function CarritoPage() {
  const carrito = useCarrito(); // Obtiene el carrito global

  if (!carrito) return null; // Si el carrito no está disponible no muestra nada

  const { carrito: productos, quitarProducto, vaciarCarrito } = carrito;
  // productos: lista de productos en el carrito
  // quitarProducto: función para quitar un producto
  // vaciarCarrito: función para vaciar todo el carrito

  // Calcula el total sumando precio * cantidad de cada producto
  const total = productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  // Calcula cuántos productos hay en total
  const totalArticulos = productos.reduce((acc, p) => acc + p.cantidad, 0);

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Barra de navegación superior */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">🛒 Mi Carrito</h1>
          {/* Muestra cuántos artículos hay en el carrito */}
          <p className="text-sm text-gray-500">{totalArticulos} artículo{totalArticulos !== 1 ? "s" : ""}</p>
        </div>

        {/* Botón para regresar al catálogo */}
        <Link
          href="/"
          className="bg-gray-100 text-gray-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
        >
          ← Regresar al catálogo
        </Link>
      </nav>

      <div className="px-8 py-6 max-w-2xl mx-auto"> {/* Contenedor centrado */}

        {/* Si el carrito está vacío muestra un mensaje */}
        {productos.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🛒</p>
            <p className="text-xl font-semibold text-gray-700">Tu carrito está vacío</p>
            <p className="text-gray-400 mt-2">Agrega productos desde el catálogo</p>
            <Link
              href="/"
              className="inline-block mt-6 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800 transition-colors"
            >
              Ver catálogo
            </Link>
          </div>
        ) : (
          <>
            {/* Lista de productos en el carrito */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-6">
              {productos.map((producto, index) => (
                <div
                  key={producto.id}
                  className={`flex items-center gap-4 p-4 ${index !== productos.length - 1 ? "border-b" : ""}`}
                  // Agrega borde inferior a todos menos al último
                >
                  {/* Imagen del producto */}
                  <div className="relative w-20 h-20 flex-shrink-0">
                    <Image
                      src={producto.imagen} // Ruta de la imagen
                      alt={producto.nombre} // Texto alternativo
                      fill // Llena el contenedor
                      className="object-cover rounded-xl" // Recorta sin deformar
                    />
                  </div>

                  {/* Información del producto */}
                  <div className="flex-1">
                    <h2 className="font-bold text-gray-900">{producto.nombre}</h2>
                    <p className="text-gray-400 text-sm">{producto.categoria}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm text-gray-500">Cantidad: {producto.cantidad}</span>
                      <span className="text-gray-300">•</span>
                      <span className="text-sm text-gray-500">${producto.precio} c/u</span>
                    </div>
                  </div>

                  {/* Subtotal y botón quitar */}
                  <div className="text-right">
                    <p className="text-green-600 font-bold text-lg">${producto.precio * producto.cantidad}</p>
                    <button
                      onClick={() => quitarProducto(producto.id)} // Quita el producto del carrito
                      className="text-red-400 hover:text-red-600 text-sm font-semibold mt-1 transition-colors"
                    >
                      Quitar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Resumen del total */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">${total}</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b">
                <span className="text-gray-500">Artículos</span>
                <span className="font-semibold">{totalArticulos}</span>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="text-xl font-bold">Total</span>
                <span className="text-2xl font-bold text-green-600">${total}</span>
              </div>

              {/* Botón para vaciar el carrito */}
              <button
                onClick={vaciarCarrito} // Vacía todo el carrito
                className="mt-6 w-full border-2 border-red-400 text-red-400 py-3 rounded-xl font-semibold hover:bg-red-50 transition-colors"
              >
                 Vaciar carrito
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}