// components/StatsSection.jsx
export default function StatsSection() {
  const items = [
    {
      icon: BuildingIcon(),
      value: "100k",
      suffix: "+",
      title: "Clientes",
    },
    {
      icon: StarIcon(),
      value: "4.9",
      suffix: "-Estrellas",
      title: "Calidad Premium",
    },
    // { icon: ChartIcon(), value: "$2.5B", suffix: "", title: "Combined Value" },
    {
      icon: MedalIcon(),
      value: "50",
      suffix: "+",
      title: "Años De Experiencia",
    },
    // { icon: VestIcon(), value: "130", suffix: "+", title: "Infinity Staff" },
    {
      icon: LocationIcon(),
      value: "10",
      suffix: "",
      title: "Sucursales En Mexico",
    },
  ];

  return (
    <section id="stats" className="py-16 md:py-24 bg-white">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14">
          {items.map((item, i) => (
            <article key={i} className="flex items-start gap-4">
              {/* Icono en gris */}
              <div className="shrink-0 pt-1">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-md ring-1 ring-neutral-200">
                  <span className="[&>svg]:h-6 [&>svg]:w-6 [&>svg]:stroke-neutral-500">
                    {item.icon}
                  </span>
                </span>
              </div>

              {/* Texto */}
              <div className="flex-1">
                {/* Número VERDE */}
                <p
                  className="text-4xl font-extrabold leading-none tracking-tight"
                  style={{ color: "var(--text-green)" }}
                >
                  {item.value}
                  {item.suffix && (
                    <span className="align-top text-3xl font-extrabold">
                      {item.suffix}
                    </span>
                  )}
                </p>

                {/* Texto secundario en GRIS */}
                <p className="mt-2 text-base/7 text-neutral-700">
                  {item.title}
                </p>

                {/* Línea divisora VERDE */}
                <div
                  className="mt-4 h-[2px] w-full"
                  style={{ backgroundColor: "var(--text-green)" }}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==== Iconos (outline, gris) ==== */
function BuildingIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M4 20h16M6 20V6l5-3 5 3v14M9 9h2m2 0h2m-6 4h2m2 0h2" />
    </svg>
  );
}
function StarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17l-5.8 3.8 1.1-6.4L2.6 9.8l6.5-.9L12 3z" />
    </svg>
  );
}
function ChartIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M3 20h18M5 16l4-6 4 3 5-7" />
      <path d="M9 10v2m4 1v2" />
    </svg>
  );
}
function RepeatIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M3 11a6 6 0 0 1 9-5.2M21 13a6 6 0 0 1-9 5.2" />
      <path d="M7 6H3V2M17 18h4v4" />
    </svg>
  );
}
function MedalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <circle cx="12" cy="9" r="3.5" />
      <path d="M8 13l-2 7 6-3 6 3-2-7" />
    </svg>
  );
}
function VestIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M9 3h6l2 4v12l-5 2-5-2V7l2-4z" />
      <path d="M12 3v18M9 9h6" />
    </svg>
  );
}
function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function WalletIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.5">
      <path d="M3 7h14a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4H3V7z" />
      <path d="M17 11h3v4h-3a2 2 0 0 1 0-4z" />
    </svg>
  );
}
