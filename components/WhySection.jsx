// components/WhySection.jsx
import Image from "next/image";

export default function WhySection() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Texto */}
        <div>
          {/* Subtítulo */}
          <p className="uppercase tracking-widest text-sm mb-3">
            ¿Por qué Álamo?
          </p>

          {/* Título principal estilo PEOPLE POWERED */}
          <h2 className="leading-[0.9] mb-6">
            <span className="uppercase block text-[clamp(32px,7vw,80px)] font-extrabold tracking-tight">
              Tenemos los
            </span>
            <span
              className="uppercase block text-[clamp(32px,7vw,80px)] font-extrabold tracking-tight"
              style={{ color: "var(--text-green)" }}
            >
              mejores productos
            </span>
          </h2>

          {/* Línea divisoria */}
          <div className="mt-2 h-px w-full border-b border-white/40" />

          {/* Descripción */}
          <p className="mt-6 max-w-3xl text-[clamp(16px,2.4vw,20px)] leading-relaxed text-white/80">
            Somos una empresa 100% mexicana con más de 50 años en el medio.
            Nuestro amplio catálogo de materiales de construcción contiene las
            mejores marcas de aluminio, herrajes, plásticos, acrílicos y más.
          </p>

          {/* Botón CTA */}
          <div className="mt-10">
            <a
              href="/productos"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3 text-[15px] font-medium text-black shadow-sm ring-1 ring-white/20 transition hover:translate-y-[-2px] hover:bg-zinc-200"
            >
              Ver productos
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M5 12h14" />
                <path d="M13 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>

        {/* Imagen */}
        <div className="overflow-hidden rounded-lg">
          <Image
            src="/images/whyus01.webp"
            alt="Diseño arquitectónico moderno"
            width={800}
            height={600}
            className="rounded-lg object-cover w-full h-auto transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
