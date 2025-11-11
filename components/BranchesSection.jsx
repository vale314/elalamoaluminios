// components/BranchesSection.jsx
// ✅ Listo para Next.js + Tailwind
// Opcional: si usas next/image, cambia <img> por <Image>.

const BRANCHES = [
  {
    id: "mpk6",
    name: "44370 Guadalajara, Jal.",
    imageUrl: "/images/sucursales/06.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/06.jpg",
    addressLines: ["C. Pablo Valdez 1363, Mirador,", "44370 Guadalajara, Jal."],
    mapsLink: "https://maps.app.goo.gl/QkbMDAaWeirNMo1q7",
    phone: "4499773539",
  },
  {
    id: "mpk",
    name: "El Álamo, 45560",
    imageUrl: "/images/sucursales/01.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/01.jpg",
    addressLines: [
      "Calz. Jesús González Gallo 3133",
      "El Álamo, 45560 Guadalajara, Jal.",
    ],
    mapsLink: "https://maps.app.goo.gl/1LYgxdmGrq61czKm6",
    phone: "33 3635 8050",
  },
  {
    id: "mpk5",
    name: "20298 Aguascalientes, Ags.",
    imageUrl: "/images/sucursales/05.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/05.jpg",
    addressLines: [
      "Av. Héroe Inmortal 42, Morelos I,",
      "20298 Aguascalientes, Ags.",
    ],
    mapsLink: "https://maps.app.goo.gl/jPA7PSpYfPyT824h7",
    phone: "4499773539",
  },
  {
    id: "mpk7",
    name: "45180 Zapopan, Jal.",
    imageUrl: "/images/sucursales/08.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/08.jpg",
    addressLines: [
      "Av. Obreros de Cananea 2312, Constitución",
      "45180 Zapopan, Jal.",
    ],
    mapsLink: "https://maps.app.goo.gl/kv36AoB8G2EQx6ff6",
    phone: "3333661977",
  },
  {
    id: "mpk1",
    name: "45850 Ixtlahuacán de los Membrillos",
    imageUrl: "/images/sucursales/02.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/02.jpg",
    addressLines: [
      "Carretera, Carr. Guadalajara - Chapala km 28",
      "45850 Ixtlahuacán de los Membrillos, Jal.",
    ],
    mapsLink: "https://maps.app.goo.gl/yMqvnwzoRzd9nAQ48",
    phone: "3767620140",
  },
  {
    id: "mpk3",
    name: "45640 Santa Cruz del Valle",
    imageUrl: "/images/sucursales/03.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/03.jpg",
    addressLines: [
      "Antigua Carretera a Chapala 8498, Minerales",
      "45640 Santa Cruz del Valle, Jal.",
    ],
    mapsLink: "https://maps.app.goo.gl/nUkNoN3nBWyW6bdP7",
    phone: "3313517229",
  },
  {
    id: "mpk4",
    name: "47870 Ocotlán, Jal.",
    imageUrl: "/images/sucursales/04.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/04.jpg",
    addressLines: ["TORRE PIZZA 144, Las Torrecillas", "47870 Ocotlán, Jal."],
    mapsLink: "https://maps.app.goo.gl/ZcnNYUWAVAzTQJtG7",
    phone: "3929253123",
  },
  {
    id: "mpk7",
    name: "El Mante, 45235 Zapopan, Jal.",
    imageUrl: "/images/sucursales/07.jpg", // foto del negocio (opcional)
    mapImage: "/images/sucursales/07.jpg",
    addressLines: [
      "Av. Adolfo López Mateos Sur 2055",
      "El Mante, 45235 Zapopan, Jal.",
    ],
    mapsLink: "https://maps.app.goo.gl/KJRgd1KtuLZdxaGw5",
    phone: "3331208004",
  },

  // ➕ agrega tantas sucursales como necesites
];

export default function BranchesSection({
  title = "",
  displayMode = "map", // 'map' = usa imagen de mapa; 'photo' = usa foto del negocio si hay
}) {
  return (
    <section className="w-full py-10 bg-white">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="text-3xl font-semibold text-black tracking-tight">
          {title}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BRANCHES.map((b) => {
            const topImage =
              displayMode === "photo" && b.imageUrl
                ? b.imageUrl
                : b.mapImage || b.imageUrl;

            return (
              <article
                key={b.id}
                className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm"
              >
                {/* Imagen superior (mapa o foto) */}
                <div className="overflow-hidden rounded-2xl">
                  <a
                    href={b.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open map for ${b.name}`}
                  >
                    <img
                      src={topImage}
                      alt={`${b.name} map/photo`}
                      className="h-48 w-full object-cover"
                    />
                  </a>
                </div>

                {/* Address */}
                <div className="mt-5 border-t border-black/10 pt-4">
                  <p className="text-lg font-semibold text-black">Dirección</p>
                  <div className="mt-1 flex items-start justify-between gap-4">
                    <div className="text-sm leading-6 text-black/70">
                      {b.addressLines.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                    </div>

                    <a
                      href={b.mapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/5 hover:bg-black/10"
                      aria-label="Cómo llegar"
                      title="Cómo llegar"
                    >
                      {/* ícono pin simple */}
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="black"
                      >
                        <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z" />
                      </svg>
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div className="mt-4 border-t border-black/10 pt-4">
                  <p className="text-lg font-semibold text-black">Teléfono</p>
                  <div className="mt-1 flex items-center justify-between">
                    <span className="text-sm text-black/70">{b.phone}</span>
                    <a
                      href={`tel:${b.phone.replace(/[^+\d]/g, "")}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/5 hover:bg-black/10"
                      aria-label="Llamar"
                      title="Llamar"
                    >
                      {/* ícono teléfono */}
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="black"
                      >
                        <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V21a1 1 0 0 1-1 1C10.07 22 2 13.93 2 3a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.2 2.45.57 3.57a1 1 0 0 1-.24 1.02l-2.2 2.2Z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
