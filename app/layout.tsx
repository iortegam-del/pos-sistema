import type { Metadata } from "next"; // Importa el tipo para definir metadatos de la página (título, descripción)
import { Geist, Geist_Mono } from "next/font/google"; // Importa las fuentes tipográficas de Google
import "./globals.css"; // Importa los estilos globales que aplican a toda la app
import { CarritoProvider } from "@/app/context/CarritoContext"; // Importa el proveedor global del carrito

// Configura la fuente principal de la app
const geistSans = Geist({
  variable: "--font-geist-sans", // Nombre de la variable CSS que usará esta fuente
  subsets: ["latin"], // Solo carga los caracteres latinos (más ligero)
});

// Configura la fuente monoespaciada (para código)
const geistMono = Geist_Mono({
  variable: "--font-geist-mono", // Nombre de la variable CSS para esta fuente
  subsets: ["latin"], // Solo caracteres latinos
});

// Define los metadatos que aparecen en la pestaña del navegador
export const metadata: Metadata = {
  title: "Mi Sistema POS", // Título que aparece en la pestaña del navegador
  description: "Punto de venta", // Descripción para motores de búsqueda
};

// Componente raíz que envuelve TODAS las páginas de la app
export default function RootLayout({
  children, // Representa cualquier página que se esté mostrando
}: Readonly<{
  children: React.ReactNode; // TypeScript: children puede ser cualquier elemento de React
}>) {
  return (
    <html
      lang="en" // Idioma de la página (ayuda a lectores de pantalla)
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      // geistSans.variable: aplica la fuente principal
      // geistMono.variable: aplica la fuente monoespaciada
      // h-full: altura completa de la pantalla
      // antialiased: hace el texto más suave visualmente
    >
      <body className="min-h-full flex flex-col">
        {/* min-h-full: mínimo ocupa toda la pantalla */}
        {/* flex flex-col: acomoda el contenido en columna */}

        <CarritoProvider>
          {/* Envuelve toda la app para que el carrito esté disponible en todas las páginas */}
          {children} {/* Aquí se renderiza la página actual (catálogo, detalle, carrito) */}
        </CarritoProvider>

      </body>
    </html>
  );
}