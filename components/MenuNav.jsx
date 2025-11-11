"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

export default function MenuNav({
  logo = "el alamo",
  links = [
    { name: "Inicio", href: "/" },
    { name: "Productos", href: "/productos" },
    { name: "Tienda Online", href: "/online" },
    { name: "Visión", href: "/vision" },
    { name: "Misión", href: "/mision" },
    { name: "Sucursales", href: "/sucursales" },
    { name: "Contacto", href: "/contacto" },
  ],
  socials = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/materialesconstrualamo",
      label: "F",
    },
    { name: "Instagram", href: "#", label: "IG" },
    { name: "LinkedIn", href: "#", label: "in" },
    { name: "YouTube", href: "#", label: "▶" },
  ],
  legals = [
    { name: "Políticas de privacidad", href: "/politicas-de-privacidad" },
    { name: "Términos y condiciones", href: "/terminos-y-condicione" },
    { name: "Términos de uso", href: "/terminos-de-uso" },
  ],
  onContactClick,
}) {
  const [open, setOpen] = useState(false);
  const [overHero, setOverHero] = useState(true); // transparente sobre el hero

  // bloquear scroll del body cuando está abierto el panel
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  // ✅ Detectar si el header aún está sobre #hero (sin depender de IO)
  useEffect(() => {
    const calc = () => {
      const hero = document.getElementById("hero");
      const header = document.getElementById("site-header");
      if (!hero || !header) {
        setOverHero(false); // si no hay hero, fondo negro
        return;
      }
      const headerH = header.offsetHeight || 80;
      const rect = hero.getBoundingClientRect();
      // Si la parte inferior del hero está por debajo de la altura del header,
      // significa que seguimos "encima" del hero.
      setOverHero(rect.bottom > headerH);
    };

    calc();
    window.addEventListener("scroll", calc, { passive: true });
    window.addEventListener("resize", calc);
    window.addEventListener("load", calc);
    return () => {
      window.removeEventListener("scroll", calc);
      window.removeEventListener("resize", calc);
      window.removeEventListener("load", calc);
    };
  }, []);

  const close = () => setOpen(false);
  const toggle = () => setOpen((v) => !v);

  const ContactButton = (
    <button
      onClick={() => {
        if (onContactClick) onContactClick();
        else window.location.href = "/contacto";
        close();
      }}
      className="w-full rounded-md bg-white px-6 py-4 text-center text-sm font-semibold tracking-wide text-black transition hover:bg-white/90 cursor-pointer"
    >
      Contáctanos
    </button>
  );

  return (
    <>
      {/* HEADER FIXED con fondo dinámico */}
      <header
        id="site-header"
        className={`fixed left-0 top-0 z-[60] w-full transition-colors duration-300 ${
          overHero ? "bg-transparent" : "bg-black/90 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2 text-white">
          <Link href="/" className="text-2xl font-light tracking-tight">
            <Image
              src="/logo-menu4k.png"
              alt="el alamo"
              width={200}
              height={60}
              className="h-auto w-[100px] md:w-[120px]"
              priority
            />
          </Link>

          {/* Botón hamburguesa */}
          <button
            aria-label="Open menu"
            onClick={toggle}
            className="group relative h-6 w-6 cursor-pointer"
          >
            <span className="absolute left-0 top-1 block h-[2px] w-full bg-white transition group-hover:opacity-90" />
            <span className="absolute left-0 top-1/2 block h-[2px] w-full -translate-y-1/2 bg-white transition group-hover:opacity-90" />
            <span className="absolute bottom-1 left-0 block h-[2px] w-full bg-white transition group-hover:opacity-90" />
          </button>
        </div>
      </header>

      {/* OVERLAY + PANEL */}
      <AnimatePresence>
        {open && (
          <>
            <motion.button
              aria-label="Close menu"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-black cursor-pointer"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="fixed right-0 top-0 z-[75] h-svh w-svw max-w-none bg-black text-white md:h-screen md:w-[42vw] lg:w-[38rem] flex flex-col"
            >
              <div className="flex items-center justify-between px-6 pt-5">
                <span className="text-sm text-white">El Álamo</span>
                <div className="flex items-center gap-5">
                  <span className="text-xl opacity-80">
                    <a className="mr-5" href="/contacto">
                      ☎️
                    </a>
                    <a href="/sucursales">📍</a>
                  </span>
                  <button
                    onClick={close}
                    className="grid h-10 w-10 place-items-center rounded-full border-2 border-white/90 cursor-pointer"
                    aria-label="Close"
                    title="Close"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 6l12 12M18 6L6 18"
                        stroke="#ffffffff"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="no-scrollbar relative flex-1 overflow-y-auto px-6 pb-40 pt-6">
                <nav className="space-y-7">
                  {links.map((l) => (
                    <div key={l.name}>
                      <Link
                        href={l.href}
                        onClick={close}
                        className="text-3xl font-semibold tracking-tight md:text-[1.8rem] lg:text-[2rem] hover:opacity-90"
                      >
                        {l.name}
                      </Link>
                    </div>
                  ))}
                </nav>

                <div className="mt-12">
                  <div className="mb-4 text-sm text-white/70">Social</div>
                  <div className="flex flex-wrap gap-3">
                    {socials.map((s) => (
                      <a
                        key={s.name}
                        href={s.href}
                        target="_blank"
                        className="inline-flex h-9 min-w-9 items-center justify-center rounded-sm bg-white px-2 text-sm font-semibold text-black"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-10 text-xs leading-relaxed text-white/80">
                  {legals.map((l, idx) => (
                    <span key={l.name}>
                      <a href={l.href} className="hover:text-white">
                        {l.name}
                      </a>
                      {idx !== legals.length - 1 && (
                        <span className="mx-2 opacity-60">|</span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[80] bg-black/92 p-4">
                <div className="mx-auto max-w-[680px] pointer-events-auto">
                  {ContactButton}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
