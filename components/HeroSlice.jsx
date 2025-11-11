"use client";
import { useEffect, useMemo, useState } from "react";

const SLIDES = [
  {
    id: 1,
    // textos
    h1Desktop: (
      <>
        Materiales <strong>de primera calidad</strong> y{" "}
        <strong>al mejor</strong> precio
      </>
    ),
    h1Mobile: (
      <>
        Materiales <strong>de primera calidad</strong> y{" "}
        <strong>al mejor</strong> precio
      </>
    ),
    sub: "Tablaroca",
    body: "Tablaroca precios en Guadalajara con asesoría y un extenso inventario",
    // métricas (solo desktop)
    kpis: [
      // { value: "6,597", unit: "kg", label: "OPERATING WEIGHT" },
      // { value: "6,308", unit: "mm", label: "REACH" },
      // { value: "2,000", unit: "mm", label: "WIDTH" },
    ],
    // fondos
    bgDesktop: "/images/slices/1.jpg",
    bgMobile: "/images/slices/1.jpg",
  },
  {
    id: 2,
    h1Desktop: (
      <>
        Todo lo <strong>necesario</strong> para <strong>tu proyecto</strong>
      </>
    ),
    h1Mobile: (
      <>
        Todo lo <strong>necesario</strong> para <strong>tu proyecto</strong>
      </>
    ),
    sub: "Construcción",
    body: "Todo lo que necesitas para tu proyecto de construcción, decoración o remodelación",
    kpis: [
      // { value: "113", unit: "kw", label: "ENGINE RATED POWER" },
      // { value: "2.0 - 2.5", unit: "m³", label: "BUCKET CAPACITY" },
      // { value: "11,830 - 12,380", unit: "kg", label: "OPERATING WEIGHT" },
    ],
    bgDesktop: "/images/slices/2.jpg",
    bgMobile: "/images/slices/2.jpg",
  },
  {
    id: 3,
    h1Desktop: (
      <>
        <strong>Extenso</strong> catálogo y <strong>capacidad</strong>{" "}
        <strong>de suministro</strong>
      </>
    ),
    h1Mobile: (
      <>
        <strong>Extenso</strong> catálogo y <strong>capacidad</strong>{" "}
        <strong>de suministro</strong>
      </>
    ),
    sub: "Proveedores",
    body: "Aluminio, Acero, Herrajes, Construcción, Tablaroca, Policarbonato, Tinacos y Cisternas...",
    kpis: null, // sin KPIs para este
    bgDesktop: "/images/slices/4.jpg",
    bgMobile: "/images/slices/4.jpg",
  },
];

export default function HeroSlider({ intervalMs = 6000 }) {
  const [index, setIndex] = useState(0);
  const total = SLIDES.length;

  // autoplay + cleanup
  useEffect(() => {
    const t = setInterval(() => {
      setIndex((i) => (i + 1) % total);
    }, intervalMs);
    return () => clearInterval(t);
  }, [intervalMs, total]);

  // para evitar re-render pesado
  const active = useMemo(() => SLIDES[index], [index]);

  return (
    <section
      aria-label="Hero slider"
      className="relative w-full h-[100svh] overflow-hidden"
    >
      {/* Slides (fade) */}
      {SLIDES.map((s, i) => {
        const isActive = i === index;
        return (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out will-change-opacity ${
              isActive
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          >
            {/* Fondo desktop */}
            <div
              className="hidden md:block absolute inset-0 bg-center bg-cover"
              style={{ backgroundImage: `url('${s.bgDesktop}')` }}
            />
            {/* Fondo mobile */}
            <div
              className="md:hidden absolute inset-0 bg-center bg-cover"
              style={{ backgroundImage: `url('${s.bgMobile}')` }}
            />
            {/* overlay para legibilidad */}
            <div className="absolute inset-0 bg-black/40 md:bg-black/35" />

            {/* ====== CONTENIDO DESKTOP ====== */}
            <div className="hidden md:flex relative z-10 h-full w-full">
              <div className="mx-auto max-w-7xl px-10 w-full flex flex-col justify-center gap-10">
                <h2 className="text-white/95 text-6xl xl:text-7xl leading-[1.05] font-light tracking-tight max-w-5xl">
                  {s.h1Desktop}
                </h2>

                <div className="grid grid-cols-[1fr_auto] items-end gap-12">
                  <div>
                    <h5 className="text-[#00a65a] text-2xl font-semibold">
                      {s.sub}
                    </h5>
                    <p className="mt-3 max-w-xl text-white/90 text-lg">
                      {s.body}
                    </p>
                  </div>

                  {s.kpis && (
                    <ul className="flex items-center gap-10 text-white">
                      {s.kpis.map((k, idx) => (
                        <li
                          key={idx}
                          className={`${
                            idx === 1
                              ? "px-10 border-x border-white/30"
                              : idx === 0
                              ? "pr-10"
                              : "pl-10"
                          }`}
                        >
                          <span className="block text-6xl leading-none font-semibold">
                            {k.value}
                            <em className="not-italic align-top text-2xl ml-1">
                              {k.unit}
                            </em>
                          </span>
                          <strong className="block mt-1 text-xs tracking-widest opacity-80">
                            {k.label}
                          </strong>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Dots desktop centrados abajo */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-6 z-10 flex items-center gap-5">
                {SLIDES.map((_, d) => (
                  <button
                    key={d}
                    aria-label={`Go to slide ${d + 1}`}
                    onClick={() => setIndex(d)}
                    className={`grid place-items-center h-8 w-8 rounded-full ring-2 ${
                      d === index ? "ring-white/80" : "ring-white/40"
                    }`}
                  >
                    <span
                      className={`block h-2.5 w-2.5 rounded-full ${
                        d === index ? "bg-white" : "bg-white/60"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* ====== CONTENIDO MÓVIL ====== */}
            <div className="md:hidden relative z-10 h-full w-full flex flex-col justify-between">
              {/* degradados para legibilidad (arriba y abajo) */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 right-0 h-56 bg-gradient-to-b from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 h-80 bg-gradient-to-t from-black/80 to-transparent" />
              </div>

              <div className="px-6 pt-16">
                <h2 className="text-white text-4xl leading-tight font-light tracking-tight">
                  {s.h1Mobile}
                </h2>
              </div>

              <div className="px-6 pb-24">
                <h5 className="text-white text-xl font-semibold">{s.sub}</h5>
                <p className="mt-3 max-w-[32ch] text-zinc-200">{s.body}</p>

                {/* dots mobile */}
                <div className="mt-6 flex items-center gap-4">
                  {SLIDES.map((_, d) => (
                    <button
                      key={d}
                      aria-label={`Ir al slide ${d + 1}`}
                      onClick={() => setIndex(d)}
                      className={`${
                        d === index
                          ? "relative grid place-items-center h-12 w-12 rounded-full ring-2 ring-white/60"
                          : "h-12 w-12 grid place-items-center"
                      }`}
                    >
                      <span
                        className={`block rounded-full ${
                          d === index
                            ? "h-3 w-3 bg-[#00a65a]"
                            : "h-2 w-2 bg-white/60"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
