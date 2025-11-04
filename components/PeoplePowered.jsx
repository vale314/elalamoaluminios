"use client";
import Link from "next/link";

export default function PeoplePowered({
  titleLeft = "PEOPLE",
  titleRight = "POWERED",
  copy = `For over 80 years, we have turned our professions into drivers of progress for our employees, partners, and clients. At every step, we take care of your goods and handle all types of flows. What if every movement became an opportunity to positively transform the world around us?`,
  ctaLabel = "Discover our new identity",
  ctaHref = "#",
  brandHex = "#00A65A", // cambia este valor al verde exacto de tu logo
}) {
  return (
    <section className="bg-white text-black" style={{ "--brand": brandHex }}>
      <div className="mx-auto w-full max-w-6xl px-5 py-16 md:py-24">
        {/* Encabezado */}
        <h1 className="leading-[0.9]">
          <span className="block text-[clamp(32px,7vw,80px)] font-extrabold tracking-tight">
            {titleLeft}
          </span>
          <span
            className="block text-[clamp(32px,7vw,80px)] font-extrabold tracking-tight"
            style={{ color: "var(--brand)" }}
          >
            {titleRight}
          </span>
        </h1>

        {/* Línea divisoria */}
        <div className="mt-4 h-px w-full border-b border-black/60" />

        {/* Párrafo */}
        <p className="mt-6 max-w-4xl text-[clamp(16px,2.4vw,20px)] leading-relaxed text-black/90">
          {copy}
        </p>

        {/* Botón CTA */}
        <div className="mt-10">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-3 rounded-xl bg-zinc-200 px-5 py-3 text-[15px] font-medium text-black shadow-sm ring-1 ring-black/10 transition hover:translate-y-[-2px] hover:bg-zinc-100"
          >
            {ctaLabel}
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
          </Link>
        </div>
      </div>
    </section>
  );
}
