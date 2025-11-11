// components/ContactSection.jsx
export default function ContactSection({
  email = "smk2@alamoaluminios.com",
  phone = "3336380401",
}) {
  const mailHref = `mailto:${email}`;
  const telHref = `tel:${phone.replace(/\s+/g, "")}`;

  return (
    <section id="contact" className="bg-black/90 text-white py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-5 text-center">
        <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          CONTÁCTANOS
        </h2>
        <p className="mt-4 text-lg md:text-xl">
          Si tienes alguna pregunta, puedes llamarnos o enviarnos un mensaje.
        </p>

        <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8">
          {/* Send a message */}
          <a
            href={mailHref}
            aria-label="Send a message"
            className="inline-flex items-center gap-3 rounded-md border border-white px-6 py-3 text-white transition hover:bg-white hover:text-black"
          >
            {/* Mail icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M22 6 12 13 2 6" />
            </svg>
            <span className="text-lg font-medium">Enviar mensaje</span>
          </a>

          <span className="text-white/90 text-lg">o</span>

          {/* Call us */}
          <a
            href={telHref}
            aria-label="Call us"
            className="inline-flex items-center gap-3 rounded-md border border-white px-6 py-3 text-white transition hover:bg-white hover:text-black"
          >
            {/* Phone icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 27"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 3h3a2 2 0 0 1 2 1.6l.6 2.6a2 2 0 0 1-.5 1.8l-1.4 1.4a16 16 0 0 0 7.4 7.4l1.4-1.4a2 2 0 0 1 1.8-.5l2.6.6A2 2 0 0 1 21 20v3a2 2 0 0 1-2 2h-1C8.268 25 1 17.732 1 8V7a2 2 0 0 1 2-2Z" />
            </svg>
            <span className="text-lg font-medium">Llamar ahora</span>
          </a>
        </div>
      </div>
    </section>
  );
}
