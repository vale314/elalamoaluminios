// components/ContactSection.jsx
// Server Component (no "use client" necesario)

export default function ContactSection2({
  phones = ["33 3638 0401"],
  address = "C. Pablo Valdez 1363, Mirador, 44370 Guadalajara, Jal.",
  hours = [
    "Lun – Vie: 8:30 am – 6:00 pm",
    "Sáb: 8:30 am – 2:00 pm",
    "Dom: Cerrado",
  ],
  // Pega aquí tu URL de *Embed* de Google Maps (la encuentras en: Compartir → Insertar un mapa → Copiar HTML → tomar sólo el src)
  mapEmbedSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3732.719305714483!2d-103.31976180000001!3d20.680995700000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8428b19b3f7e293b%3A0x299f0b51c5d99fc0!2sConstru%20Alamo!5e0!3m2!1ses!2smx!4v1762884759123!5m2!1ses!2smx",
}) {
  return (
    <section id="contact" className="bg-white text-black py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-6 grid gap-12 md:grid-cols-2">
        {/* Columna izquierda: datos */}
        <div className="space-y-10">
          {/* CALL US */}
          <div className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-black/10">
              {/* ícono teléfono */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.86.31 1.7.57 2.5a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.58-1.08a2 2 0 0 1 2.11-.45c.8.26 1.64.45 2.5.57A2 2 0 0 1 22 16.92z" />
              </svg>
            </span>
            <div>
              <h3 className="text-lg font-extrabold uppercase tracking-wide">
                Llamanos
              </h3>
              <div className="mt-2 space-y-1 text-black/90">
                {phones.map((p, i) => (
                  <div key={i}>
                    <a
                      href={`tel:${p.replace(/\s+/g, "")}`}
                      className="hover:underline"
                    >
                      {p}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* LOCATION */}
          <div className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-black/10">
              {/* ícono pin */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M12 22s8-4.5 8-12a8 8 0 1 0-16 0c0 7.5 8 12 8 12z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <div>
              <h3 className="text-lg font-extrabold uppercase tracking-wide">
                Ubicación
              </h3>
              <p className="mt-2 text-black/80">{address}</p>
            </div>
          </div>

          {/* BUSINESS HOURS */}
          <div className="flex items-start gap-4">
            <span className="mt-1 inline-flex h-9 w-9 items-center justify-center rounded-full ring-1 ring-black/10">
              {/* ícono reloj */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </span>
            <div>
              <h3 className="text-lg font-extrabold uppercase tracking-wide">
                Horarios
              </h3>
              <ul className="mt-2 space-y-1 text-black/80">
                {hours.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Columna derecha: mapa */}
        <div className="rounded-xl overflow-hidden ring-1 ring-black/10 shadow-sm">
          <iframe
            src={mapEmbedSrc}
            className="w-full h-[320px] md:h-[520px] border-0"
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Map"
          />
        </div>
      </div>
    </section>
  );
}
