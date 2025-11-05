// components/Differentiators.jsx
import Image from "next/image";

const ITEMS = [
  {
    title: "Calidad",
    icon: "/images/icons/calidad.png", // pon tus PNG en //publicimages/icons/
    text: "Llevamos para ti productos que son fabricados con los más altos estándares de calidad, por lo que somos los únicos en brindarte el respaldo a través de nuestra Garantía de por vida.",
  },
  {
    title: "Innovación",
    icon: "/images/icons/inovacion.png",
    text: "Queremos generar confianza y bienestar en tus espacios, por lo que siempre estamos en la búsqueda de las últimas tendencias en diseño, tecnología y fabricación de los pisos y azulejos cerámicos.",
  },
  {
    title: "Servicio",
    icon: "/images/icons/servicio.png",
    text: "Inspiramos los mejores espacios y damos las herramientas para volverlos realidad a través de nuestras más de 400 tiendas a nivel nacional para materializar tus ideas y hacer realidad tus sueños.",
  },
];

export default function Differentiators() {
  return (
    <section className="bg-white pt-20 pb-25">
      <div className="mx-auto w-full max-w-7xl px-4">
        {/* Título */}
        <h2 className="mb-6 text-2xl font-semibold tracking-tight text-gray-500 md:mb-8">
          Lo que nos diferencia
        </h2>

        {/* Grid de 3 columnas en desktop, 1 en móvil */}
        <div className="grid grid-cols-1 gap-6 md:gap-8 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <article
              key={item.title}
              className="border border-gray-300 bg-white p-6 md:p-8"
            >
              {/* Encabezado con icono + título */}
              <header className="mb-6 flex items-center gap-4">
                <div className="shrink-0">
                  <Image
                    src={item.icon}
                    alt=""
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain opacity-70"
                    priority={false}
                  />
                </div>
                <h3 className="text-2xl font-semibold text-gray-500">
                  {item.title}
                </h3>
              </header>

              {/* Texto descriptivo */}
              <p className="text-base leading-relaxed text-gray-500">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
