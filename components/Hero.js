// components/Hero.jsx
"use client";
import { useRef, useEffect } from "react";

export default function Hero({
  videoSrc = "https://res.cloudinary.com/dgmlvyi81/video/upload/videoExample01_x2zpyp.mp4",
  poster = "",
  onGetInTouch = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  },
}) {
  const videoRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const tryPlay = () => v.play().catch(() => {});
    tryPlay();

    const obs = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => (e.isIntersecting ? tryPlay() : v.pause())),
      { threshold: 0.25 }
    );
    obs.observe(v);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="relative min-h-[100svh] md:min-h-screen w-full overflow-hidden">
      {/* Video de fondo */}
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="none"
      />

      {/* Overlay para legibilidad */}
      <div className="absolute inset-0 bg-black/45 md:bg-black/35" />

      {/* HEADLINE centrado exacto */}
      <div className="absolute left-4 right-4 md:left-8 md:right-8 top-1/2 -translate-y-1/2 mx-auto max-w-7xl">
        <h1 className="grid grid-cols-1 text-white md:grid-cols-3 md:gap-4">
          <span className="text-[2.5rem] leading-none font-semibold tracking-tight md:text-[3.9rem] lg:text-[5rem] md:text-left">
            CONSTRU
          </span>
          <span className="text-[2.5rem] leading-none font-semibold tracking-tight md:text-[3.5rem] lg:text-[5rem] md:text-left">
            ÁLAMO
          </span>
          {/* <span className="text-[2.25rem] leading-none font-semibold tracking-tight md:text-[3.5rem] lg:text-[5rem] md:text-right">
            ALUMINIOS
          </span> */}
        </h1>
      </div>

      {/* TEXTO + CTA anclados abajo-izquierda */}
      <div
        className="absolute left-4 right-4 md:left-8 md:right-8"
        style={{ bottom: "max(env(safe-area-inset-bottom), 1.5rem)" }}
      >
        <div className="mx-auto max-w-7xl">
          <p className="max-w-xl text-white/90 text-sm md:text-base leading-relaxed">
            Un amplio catálogo de materiales de construcción, con las mejores
            marcas de aluminio, herrajes, plásticos y acrílicos.
          </p>

          <div className="mt-4">
            <button
              onClick={onGetInTouch}
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Contáctanos
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
