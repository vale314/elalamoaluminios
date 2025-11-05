// components/MarketSectors.jsx
import Image from "next/image";

const ITEMS = [
  {
    href: "/productos/aluminio/",
    src: "/images/aluminio-industrial-4-vigas-de-construccion-scaled.jpg",
    title: "Aluminio",
    subtitle: "Línea Española, Eurovent, Euroalum y la Tradicional",
  },
  {
    href: "/productos/acero/",
    src: "/images/acero-comerciales-1-venta-de-productos-para-construccion.jpg",
    title: "Acero",
    subtitle: "El acero para construcción en áreas de diseño y decoración",
  },
  {
    href: "/productos/herrajes/",
    src: "/images/herrajes-bruken-11-herrajes-vidrio-templado.jpg",
    title: "Herrajes",
    subtitle: "Avellanadoras, barras, arañas, bisagras, escuadras",
  },
  {
    href: "/productos/material-para-construccion/",
    src: "/images/materialconstruccion-materiales-1-cemento-distribuidora-de-materiales.jpg",
    title: "Materiales Para Construccion",
    subtitle:
      "Todo lo que necesitas para tu proyecto de construcción, decoración o remodelación",
  },
  {
    href: "/productos/tablaroca/",
    src: "/images/WhatsApp-Image-2025-06-20-at-20.21.53.jpeg",
    title: "Tablaroca",
    subtitle:
      "Tablaroca: calidad, resistencia, facilidad de acabado y rapidez de instalación",
  },
  {
    href: "/productos/policarbonato/",
    src: "/images/pcarbonato-3-colores-laminas-policarbonato.jpg",
    title: "Policarbonato",
    subtitle:
      "Láminas fabricadas con resina de la más alta calidad y tecnología",
  },
  {
    href: "/productos/tinacos-y-cisternas/",
    src: "/images/tinacos-1-tinacos-cisternas-para-casa.jpg",
    title: "Tinacos y Cisternas",
    subtitle:
      "Con doble capa de protección gracias a sus resinas de polietileno de alta calidad",
  },
  {
    href: "/productos/laminas/",
    src: "/images/lamina-8-tejas-para-techos-precios.jpg",
    title: "Laminas",
    subtitle:
      "Las mejores marcas en láminas de todo tipo: tradicionales y modernas",
  },
  {
    href: "/productos/vitrales/",
    src: "/images/vitrales.jpg",
    title: "Vitrales",
    subtitle: "Disponibles en gran variedad de estructuras, espesores, colores",
  },
  {
    href: "/productos/laminas-de-poliestireno",
    src: "/images/Acrílico-sólido-verde.jpg",
    title: "Láminas de poliestireno",
    subtitle: "Son ideales para espacios como canceles de baño y lamparas",
  },
];

export default function MarketSectors() {
  return (
    <section className="py-[75px] pb-5" style={{ backgroundColor: "#f3f3f3" }}>
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item) => (
            <Card key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Card({ href, src, title, subtitle }) {
  return (
    <article className="text-center">
      <a
        href={href}
        className="group relative block overflow-hidden rounded-xl"
      >
        {/* Imagen */}
        <Image
          src={src}
          alt={title}
          width={800}
          height={420}
          className="h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 767px) 100vw, (max-width: 1150px) 33vw, 383px"
          priority={false}
        />
        {/* Overlay con icono (usa tu verde) */}
        <div
          className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "color-mix(in oklab, var(--text-green) 60%, transparent)",
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-10 w-10"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 1 1 7 7l-4 4H3v-10l4-4" />
            <path d="M14 19v-6M10 15h6" />
          </svg>
        </div>
      </a>

      {/* Título */}
      <h3 className="mt-4 text-[20px] font-medium leading-tight text-neutral-800">
        <a href={href} className="underline">
          {title}
        </a>
        <br />
        <a href={href} className="mt-0 text-[70%] font-medium leading-tight">
          ver mas →
        </a>
      </h3>

      {/* Subtítulo */}
      <p className="mt-2 text-[16px] text-neutral-500">{subtitle}</p>
    </article>
  );
}
