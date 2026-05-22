import { productos } from "@/data/productos"; // Importa la lista de productos
import Image from "next/image"; // Componente optimizado de imágenes
import Link from "next/link"; // Componente para navegar entre páginas
import BotonCarrito from "./BotonCarrito"; // Importa el botón del carrito

export default async function ProductoDetalle({ params }: { params: Promise<{ id: string }> }) {

  const { id } = await params; // Espera y extrae el id de la URL

  const producto = productos.find((p) => p.id === Number(id)); // Busca el producto por id

  // Si no encuentra el producto muestra pantalla de error
  if (!producto) {
    return (
      <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        {/* flex items-center justify-center: centra el contenido vertical y horizontalmente */}
        
        <h1 className="text-2xl font-bold text-gray-700">Producto no encontrado</h1>
        <Link href="/" className="mt-6 bg-black text-white px-6 py-3 rounded-xl font-semibold hover:bg-gray-800">
          ← Regresar al catálogo
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50">

      {/* Barra de navegación superior */}
      <nav className="bg-white shadow-sm px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <Link
          href="/"
          className="bg-gray-100 text-gray-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-200 transition-colors"
        >
          ← Regresar al catálogo
        </Link>

        {/* Categoría del producto en la barra */}
        <span className="text-sm font-semibold text-gray-400 uppercase tracking-wide">
          {producto.categoria}
        </span>
      </nav>

      <div className="max-w-lg mx-auto px-8 py-6"> {/* Contenedor centrado */}

        {/* Imagen del producto */}
        <div className="relative w-full h-80 rounded-2xl overflow-hidden shadow-md">
          {/* rounded-2xl: esquinas muy redondeadas */}
          {/* overflow-hidden: recorta la imagen dentro del contenedor */}
          {/* shadow-md: sombra mediana */}
          <Image
            src={producto.imagen} // Ruta de la imagen
            alt={producto.nombre} // Texto alternativo
            fill // Llena todo el contenedor
            className="object-cover" // Recorta sin deformar
          />
        </div>

        {/* Tarjeta de información */}
        <div className="bg-white rounded-2xl shadow-sm p-6 mt-6">

          {/* Categoría */}
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">
            {producto.categoria}
          </span>

          {/* Nombre del producto */}
          <h1 className="text-3xl font-bold text-gray-900 mt-1">{producto.nombre}</h1>

          {/* Precio */}
          <p className="text-green-600 text-3xl font-bold mt-3">${producto.precio}</p>

          {/* Divisor */}
          <hr className="my-4" />

          {/* Botón para agregar al carrito */}
          <BotonCarrito producto={producto} />
        </div>

      </div>
    </main>
  );
}