// components/ProjectsGrid.jsx
"use client";

const ITEMS = [
  {
    title: "Aluminio",
    location: "Línea Española, Eurovent, Euroalum...",
    status: "VER MÁS", // también puede ser "Sold", "In development", "Coming Soon"
    href: "/productos/aluminio",
    img: "/images/productos/1.jpg",
  },
  {
    title: "Acero",
    location: "Para áreas de diseño y decoración",
    status: "VER MÁS",
    href: "/productos/acero",
    img: "/images/productos/2.jpg",
  },
  {
    title: "Herrajes",
    location: "Avellanadoras, barras, bisagras...",
    status: "VER MÁS",
    href: "/productos/herrajes",
    img: "/images/productos/4.jpg",
  },
  {
    title: "Lámina plástica para cancel de baño",
    location: "Decoración interior, construcción y arquitectura...",
    status: "VER MÁS",
    href: "/productos/laminas-de-poliestireno",
    img: "/images/productos/3.jpg",
  },
  {
    title: "Construcción",
    location: "Todo para tu proyecto: decoración o remodelación...",
    status: "VER MÁS",
    href: "/productos/construccion",
    img: "/images/productos/5.jpg",
  },
  {
    title: "Tablaroca",
    location: "Calidad, resistencia, acabado y rapidez...",
    status: "VER MÁS",
    href: "/productos/tablaroca",
    img: "/images/productos/6.jpg",
  },
  {
    title: "Policarbonato",
    location: "En variedad de estructuras, espesores y colores...",
    status: "VER MÁS",
    href: "/productos/policarbonato",
    img: "/images/productos/7.jpg",
  },
  {
    title: "Tinacos y Cisternas",
    location: "Tecnología de rotomoldeo, doble capa de protección...",
    status: "VER MÁS",
    href: "/productos/tinacos-y-cisternas",
    img: "/images/productos/11.jpg",
  },
  {
    title: "Láminas",
    location: "Láminas de todo tipo: tradicionales y modernas...",
    status: "VER MÁS",
    href: "/productos/laminas",
    img: "/images/productos/9.jpg",
  },
  {
    title: "Ferretería y Herramientas",
    location: "Con todo tipo de herramientas y productos...",
    status: "VER MÁS",
    href: "/productos/ferreteria-y-herramientas",
    img: "/images/productos/12.jpg",
  },
  {
    title: "Lámina desplegada y mosquiteros",
    location: "Ve y siente la calidad en nuestros productos...",
    status: "VER MÁS",
    href: "/productos/lamina-desplegada-y-mosquitero",
    img: "/images/productos/13.jpg",
  },
  // {
  //   title: "Vitrales",
  //   location: "Variedad de estructuras, espesores y colores...",
  //   status: "VER MÁS",
  //   href: "/productos/vitrales",
  //   img: "/images/productos/10.jpg",
  // },
];

export default function ProjectsGrid({ items = ITEMS }) {
  return (
    <section className="bg-white py-10 md:py-16 pt-40 pb-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {items.map((item, idx) => (
            <a
              key={idx}
              href={item.href}
              className="group relative block overflow-hidden rounded-lg"
            >
              {/* Imagen */}
              <div className="relative w-full aspect-[16/9]">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />
                <div className="absolute right-4 top-4">
                  <span className="inline-block rounded-md bg-neutral-900/90 px-4 py-1 text-[13px] tracking-wide text-neutral-100 shadow">
                    {item.status}
                  </span>
                </div>
                <div className="absolute left-6 bottom-6 text-neutral-100">
                  <h3 className="text-3xl bg-black/80 md:text-[34px] font-light leading-tight">
                    {item.title.toUpperCase()}
                  </h3>
                  <p className="mt-1 text-base md:text-lg opacity-90">
                    {item.location}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
