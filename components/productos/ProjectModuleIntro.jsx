// components/ProjectModule.jsx
"use client";

export default function ProjectModuleIntro({
  // Parámetros (todos opcionales)
  iconSrc = "/images/logo2.png",
  iconAlt = "Brand mark",
  title = "PROJECT",
  description = `A masterpiece of contemporary design, this residence seamlessly
  blends modernity with refined elegance. Its well-defined spaces and top-quality
  finishes create the perfect setting for both comfort and exclusivity.`,
  stats = [
    { label: "TOTAL FOOTAGE", value: "12,570 SQFT" },
    { label: "AC FOOTAGE", value: "7,909 SQFT" },
  ],
  // Estilos opcionales
  bgClass = "bg-white", // beige similar al ejemplo
  maxWidthClass = "max-w-[1400px]", // ancho del contenedor
  withBottomBorder = true, // línea inferior
}) {
  return (
    <section
      className={[
        "w-full",
        bgClass,
        withBottomBorder ? "border-b border-black/10" : "",
      ].join(" ")}
    >
      <div
        className={[
          "mx-auto px-6 md:px-10 py-12 md:py-16",
          maxWidthClass,
          "grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8",
          "items-start md:items-center",
        ].join(" ")}
      >
        {/* Columna Izquierda: Logo + Título */}
        <div>
          {/* Usa <img> para evitar configurar next/image */}
          {iconSrc ? (
            <img
              src={iconSrc}
              alt={iconAlt}
              className="h-16 w-28 object-contain mb-6 opacity-90"
              loading="lazy"
            />
          ) : null}
          <h2 className="text-black text-5xl md:text-7xl font-light tracking-[0.02em]">
            {title}
          </h2>
        </div>

        {/* Columna Centro: Descripción */}
        <div className="text-black/80 capitalize text-base md:text-lg leading-relaxed md:leading-8 max-w-2xl md:mx-auto">
          {description}
        </div>

        {/* Columna Derecha: Stats */}
        <div className="flex flex-col gap-6 md:items-end">
          {stats?.map((item, idx) => (
            <div key={idx} className="text-left md:text-right">
              <div className="uppercase tracking-wide font-extrabold text-[15px] md:text-[18px] text-black">
                {item.label}
              </div>
              <div className="text-[18px] md:text-[22px] text-black/80 mt-1">
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
