// components/DetailsSection.jsx
"use client";

export default function DetailsSection({
  img = "https://arccagroup.us/wp-content/uploads/2025/06/Front-scaled.jpg",
  imgAlt = "Project photo",
  description = "A short description for this project. Replace this text with your own.",
  items = ["5 BEDROOMS", "9 FULL BATHS", "1 HALF BATH"], // opcional
}) {
  return (
    <section className="w-full bg-black text-white">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-10 md:py-16">
        {/* Grid responsivo: imagen izq, detalles der */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Imagen */}
          <div className="w-full">
            <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden">
              {/* usa <img> para evitar configurar next/image */}
              <img
                src={img}
                alt={imgAlt}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center">
            <h3 className="text-3xl md:text-4xl font-light tracking-wide mb-6">
              Detalles
            </h3>

            {/* Descripción (param) */}
            <p className="text-white/80 text-base md:text-lg leading-relaxed md:leading-8 mb-8 max-w-[46ch]">
              {description}
            </p>

            {/* Lista con líneas */}
            <ul className="mt-2">
              {items.map((label, i) => (
                <li
                  key={i}
                  className="border-b border-white/30 py-4 capitalize text-lg md:text-2xl tracking-wide"
                >
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
