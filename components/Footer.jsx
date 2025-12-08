// components/Footer.jsx
import Link from "next/link";

const quickLinksLeft = [
  { label: "Inicio", href: "/", active: true },
  { label: "Productos", href: "/productos" },
  { label: "Visión", href: "/vision" },
  { label: "Misión", href: "/mision" },
  { label: "Sucursales", href: "/sucursales" },
  { label: "Contacto", href: "/contacto" },
];

const quickLinksRight = [
  { label: "Aluminio", href: "/productos/aluminio" },
  { label: "Acero", href: "/productos/acero" },
  { label: "Herrajes", href: "/productos/herrajes" },
  { label: "Construcción", href: "/productos/construccion" },
  { label: "Tablaroca", href: "/productos/tablaroca" },
  { label: "Policarbonato", href: "/productos/policarbonato" },
];

const conditions = [
  { label: "Políticas de privacidad", href: "/politicas-de-privacidad" },
  { label: "Términos y condiciones", href: "/terminos-y-condiciones" },
  { label: "Términos de uso", href: "/terminos-de-uso" },
];

const socials = [
  {
    label: "Facebook",
    href: "https://www.facebook.com/materialesconstrualamo",
    abbr: "f",
  },
  { label: "Instagram", href: "#", abbr: "ig" },
  { label: "LinkedIn", href: "#", abbr: "in" },
  { label: "YouTube", href: "#", abbr: "yt" },
];

export default function Footer({
  brandHref = "/",
  brandImg = "/images/logo2.png",
  brandAlt = "Constru Alamo",
  employeePortalHref = "tel:3336380401",
  copyright = "© 2025 Constru Alamo",
  accent = "#00a65a", // rojo para “active” como en la referencia
}) {
  return (
    <footer className="bg-black text-white">
      {/* Top bar: Employee Portal / Logo */}
      <div className="mx-auto max-w-7xl px-5 pt-10 pb-6">
        <div className="flex items-center justify-between">
          <Link
            href={employeePortalHref}
            className="inline-block border-b border-white/60 pb-1 text-sm tracking-wide hover:text-white/90"
          >
            Trabaja con nosotros
          </Link>

          {/* Logo del footer (más grande y responsivo) */}
          <Link href={brandHref} aria-label="Brand" className="shrink-0">
            <img
              src={brandImg}
              alt={brandAlt}
              className="h-14 md:h-16 lg:h-20 w-auto opacity-95"
            />
          </Link>
        </div>

        <div className="mt-6 h-px w-full bg-white/30" />
      </div>

      {/* Middle grid */}
      <div className="mx-auto max-w-7xl px-5 pb-10">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Quick Links (2 columnas internas) */}
          <div>
            <h4 className="text-xl font-semibold">Links</h4>
            <div className="mt-4 grid grid-cols-2 gap-x-10">
              <ul className="space-y-2">
                {quickLinksLeft.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-neutral-300 hover:text-white"
                      style={l.active ? { color: accent } : undefined}
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {quickLinksRight.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      className="text-neutral-300 hover:text-white"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Conditions */}
          <div>
            <h4 className="text-xl font-semibold">Condiciones</h4>
            <ul className="mt-4 space-y-2">
              {conditions.map((c) => (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    className="text-neutral-300 hover:text-white"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guadalajara */}
          <div>
            <h4 className="text-xl font-semibold">
              Pablo Valdez - Guadalajara
            </h4>
            <address className="mt-4 not-italic text-neutral-300">
              C. Pablo Valdez 1363,
              <br />
              Mirador, 44370
              <br />
              Guadalajara, Jal.
              <br />
              <br />
              T:{" "}
              <a href="tel:3336380401" className="hover:text-white">
                (33) 3638 0401
              </a>
            </address>
          </div>

          {/* Más sucursales */}
          <a href="/sucursales">
            <h4 className="text-xl font-semibold">Ver más sucursales →</h4>
          </a>
        </div>

        <div className="mt-10 h-px w-full bg-white/30" />

        {/* Bottom row: copyright / social */}
        <div className="mt-10 pb-5 flex flex-col-reverse items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="text-neutral-300 text-sm">{copyright}</p>

          <div className="flex items-center gap-3">
            <span className="mr-2 text-lg font-semibold">Conectado</span>
            {/* Iconos en círculo gris — puedes cambiar por SVGs de marcas si quieres */}
            <ul className="flex items-center gap-3">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={s.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-500/60 bg-neutral-500/30 text-xs font-semibold uppercase text-white/90 hover:bg-white hover:text-black transition"
                  >
                    {s.abbr}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <a
          href="https://valentinruiz.com" // cambia por tu enlace final
          target="_blank"
          rel="nofollow"
          className="group flex items-center gap-2 text-sm text-gray-500 hover:text-white transition"
        >
          <span className="opacity-80 group-hover:opacity-100">Website by</span>
          <img
            src="/images/valentincodeworkslogo.png"
            alt="Valentín CodeWorks"
            width={90}
            height={20}
            className="opacity-80 group-hover:opacity-100 transition"
          />
        </a>
      </div>
    </footer>
  );
}
