// components/ThreeImagesWithActions.jsx
"use client";

export default function FeaturesGrid({
  images = [
    { src: "https://picsum.photos/1200/800?1", alt: "Foto 1" },
    { src: "https://picsum.photos/1200/800?2", alt: "Foto 2" },
    { src: "https://picsum.photos/1200/800?3", alt: "Foto 3" },
  ],
  actions = [
    // { label: "Ficha técnica", href: "/docs/ficha.pdf" },
    // { label: "Manual", href: "/docs/manual.pdf", target: "_blank" },
  ],
  heading, // opcional (ej. "MAIN FEATURES")
  gap = "gap-6", // opcional (espaciado entre fotos)
  aspect = "aspect-[16/10]", // opcional (relación de aspecto de las fotos)
}) {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10 py-10 md:py-14">
        {/* 3 fotos responsivas */}
        <div className={`grid grid-cols-1 md:grid-cols-3 ${gap}`}>
          {images.slice(0, 3).map((img, i) => (
            <div
              key={i}
              className={`relative w-full overflow-hidden rounded-lg ${aspect}`}
            >
              <img
                src={img.src}
                alt={img.alt || `Image ${i + 1}`}
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Botones debajo (dinámicos) */}
        {(actions?.length ?? 0) > 0 && (
          <div className="mt-8 md:mt-10">
            {heading ? (
              <h3 className="mb-4 text-2xl md:text-3xl font-bold tracking-wide text-black">
                {heading}
              </h3>
            ) : null}

            <div className="flex flex-wrap gap-3 md:gap-4 text-black">
              {actions.map((a, i) => (
                <a
                  key={i}
                  href={a.href}
                  target={a.target || "_self"}
                  rel={
                    a.target === "_blank" ? "noopener noreferrer" : undefined
                  }
                  className="inline-flex items-center justify-center rounded-full border border-zinc-800 px-4 py-2 text-sm md:text-base hover:bg-black hover:text-white transition"
                >
                  {a.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
