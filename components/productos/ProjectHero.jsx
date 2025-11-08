// components/ProjectHero.jsx
"use client";

export default function ProjectHero({
  title = "CASA DOHA",
  location = "PINECREST",
  subtitle = "Spacious Luxury Modern House",
  href = "#",
  img = "https://arccagroup.us/wp-content/uploads/2025/06/Front-scaled.jpg",
}) {
  return (
    <section
      aria-label={title}
      className="relative w-full min-h-[63vh] md:min-h-[80vh] flex items-center justify-start overflow-hidden"
    >
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${img})` }}
      />

      {/* Overlay negro translúcido */}
      <div className="absolute inset-0 bg-black/60" />

      {/* Contenido */}
      <div className="relative z-10 flex flex-col justify-center h-full w-full px-6 md:px-16">
        {/* Texto principal */}
        <div className="max-w-xl text-left text-[#E9E0D1]">
          <h1 className="text-5xl md:text-[6vw] font-light leading-none mb-2">
            {title}
          </h1>
          <h2 className="text-xl md:text-2xl font-light tracking-wider border-b border-white/50 pb-2 mb-3">
            {location}
          </h2>
          <p className="text-base capitalize md:text-lg font-light text-white/90">
            {subtitle}
          </p>
        </div>

        {/* Botón Explore */}
        <div className="mt-8 md:mt-12 flex justify-start md:justify-end">
          <a
            href={href}
            className="group relative inline-flex items-center gap-2 text-white tracking-wide uppercase text-sm md:text-base"
          >
            <span>Ver mas</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-4 w-4 md:h-5 md:w-5 transition-transform duration-300 group-hover:translate-x-1"
            >
              <path d="M13.172 12 6.343 5.172l1.414-1.414L16 10l-8.243 8.243-1.414-1.414L13.172 12z" />
            </svg>
            {/* Línea inferior animada */}
            <span className="absolute -bottom-1 left-0 h-[1px] w-full bg-white transition-transform duration-500 group-hover:scale-x-0 origin-right"></span>
          </a>
        </div>
      </div>
    </section>
  );
}
