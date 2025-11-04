"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";

export default function MenuNav({
  logo = "room",
  links = [
    { name: "Machinery", href: "/machinery" },
    { name: "Parts", href: "/parts" },
    { name: "Solutions", href: "/solutions" },
    { name: "Used Equipment", href: "/used-equipment" },
    { name: "Orange Family", href: "/orange-family" },
    { name: "Careers", href: "/careers" },
    { name: "Contact Us", href: "/contact" },
  ],
  socials = [
    { name: "Facebook", href: "#", label: "F" },
    { name: "Instagram", href: "#", label: "IG" },
    { name: "LinkedIn", href: "#", label: "in" },
    { name: "YouTube", href: "#", label: "▶" },
    { name: "Twitter", href: "#", label: "𝕏" },
  ],
  legals = [
    { name: "Legal", href: "#" },
    { name: "Privacy Policy", href: "#" },
    { name: "Terms of Sale", href: "#" },
    { name: "Terms of Purchase", href: "#" },
    { name: "Machine Data Share Terms and Conditions", href: "#" },
  ],
  onContactClick, // opcional: si quieres abrir modal; si no, navega a /contact
}) {
  const [open, setOpen] = useState(false);

  // bloquear scroll del body
  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const close = () => setOpen(false);
  const toggle = () => setOpen((v) => !v);

  const ContactButton = (
    <button
      onClick={() => {
        if (onContactClick) onContactClick();
        else window.location.href = "/contact";
        close();
      }}
      className="w-full rounded-md bg-white px-6 py-4 text-center text-sm font-semibold tracking-wide text-black transition hover:bg-white/90"
    >
      CONTACT US
    </button>
  );

  return (
    <>
      {/* HEADER TRANSPARENTE */}
      <header className="pointer-events-none fixed left-0 top-0 z-[60] w-full">
        <div className="pointer-events-auto mx-auto flex max-w-7xl items-center justify-between px-5 py-4 text-white">
          <Link href="/" className="text-2xl font-light tracking-tight">
            {logo}
          </Link>

          {/* Botón hamburguesa (=) */}
          <button
            aria-label="Open menu"
            onClick={toggle}
            className="group relative h-6 w-6"
          >
            {/* 3 rayas finas como "=" (arriba/centro/abajo) */}
            <span className="absolute left-0 top-1 block h-[2px] w-full bg-white transition group-hover:opacity-90" />
            <span className="absolute left-0 top-1/2 block h-[2px] w-full -translate-y-1/2 bg-white transition group-hover:opacity-90" />
            <span className="absolute bottom-1 left-0 block h-[2px] w-full bg-white transition group-hover:opacity-90" />
          </button>
        </div>
      </header>

      {/* OVERLAY + PANEL (desktop: panel derecho) */}
      <AnimatePresence>
        {open && (
          <>
            {/* Overlay clickable */}
            <motion.button
              aria-label="Close menu"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[70] bg-black"
            />

            {/* Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="
                fixed right-0 top-0 z-[75] h-svh w-svw max-w-none
                bg-black text-white
                md:h-screen md:w-[42vw] lg:w-[38rem]
                flex flex-col
              "
            >
              {/* TOP BAR dentro del panel */}
              <div className="flex items-center justify-between px-6 pt-5">
                <span className="text-sm text-orange-400">Home Page</span>

                {/* Fila de iconos + botón X */}
                <div className="flex items-center gap-5">
                  {/* Íconos simples (placeholders) */}
                  <span className="text-xl opacity-80">🌐</span>
                  <span className="text-xl opacity-80">📍</span>
                  <span className="text-xl opacity-80">🔍</span>

                  {/* Botón X circular con borde blanco y X naranja */}
                  <button
                    onClick={close}
                    className="grid h-10 w-10 place-items-center rounded-full border-2 border-white/90"
                    aria-label="Close"
                    title="Close"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M6 6l12 12M18 6L6 18"
                        stroke="#ff7a00"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* CONTENIDO SCROLLEABLE */}
              <div className="no-scrollbar relative flex-1 overflow-y-auto px-6 pb-40 pt-6">
                <nav className="space-y-7">
                  {links.map((l, i) => (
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

                {/* Social */}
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

                {/* Legales */}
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

              {/* CTA pegado abajo (mobile y desktop) */}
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
