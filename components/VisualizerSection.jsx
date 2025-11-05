// components/VisualizerSection.jsx
import Image from "next/image";

export default function VisualizerSection() {
  return (
    <section className="bg-white py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4">
        {/* GRID: 1 col móvil / 2 col escritorio */}
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* ==== Imagen lado izquierdo ==== */}
          <div className="relative">
            <a
              href="javascript:roomvo.startStandaloneVisualizer('floor', 7107);"
              className="block"
            >
              <figure>
                <Image
                  src="/images/banners/2.jpg"
                  alt="Visualiza tu espacio"
                  width={800}
                  height={800}
                  className="w-full h-auto object-contain"
                  priority
                />
              </figure>
            </a>
          </div>

          {/* ==== Texto + botón lado derecho ==== */}
          <div className="text-center md:text-left flex flex-col items-center md:items-start justify-center space-y-6">
            <p className="text-lg md:text-3xl font-light text-gray-600 leading-snug">
              Llamanos y cotiza todo lo necesario al precio mas bajo del mercado
            </p>

            <a
              href="javascript:roomvo.startStandaloneVisualizer('floor', 7380);"
              className="inline-block rounded-sm bg-black px-10 py-3 text-white text-base font-bold hover:bg-gray-700 transition"
            >
              Llamar Ahora
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
