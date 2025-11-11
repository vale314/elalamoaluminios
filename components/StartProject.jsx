// components/StartProject.jsx
"use client";

export default function StartProject() {
  const scrollToContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-black py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 text-center flex flex-col items-center">
        {/* Flecha triple arriba */}
        <div className="mb-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 32 32"
            fill="none"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-10 h-10 mx-auto"
          >
            <path d="M8 10l8 6 8-6" />
            <path d="M8 15l8 6 8-6" />
            <path d="M8 20l8 6 8-6" />
          </svg>
        </div>

        {/* Texto principal */}
        <h2
          className="text-[clamp(36px,8vw,90px)] font-extrabold uppercase leading-[0.9] tracking-tight text-transparent"
          style={{
            WebkitTextStroke: "0px",
            color: "white",
          }}
        >
          Cotizamos tu{" "}
          <strong
            style={{
              WebkitTextStroke: "0px",
              color: "var(--text-green)",
            }}
          >
            proyecto
          </strong>
        </h2>

        {/* Botón con scroll suave */}
        <div className="mt-10">
          <button
            onClick={scrollToContact}
            type="button"
            className="inline-block border-2 border-white bg-transparent px-8 py-3 text-lg font-bold uppercase tracking-wide text-white transition hover:bg-white hover:text-black"
          >
            Contáctanos
          </button>
        </div>
      </div>
    </section>
  );
}
