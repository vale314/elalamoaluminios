// components/MissionSection.jsx
export default function MissionSection({
  eyebrow = "NUESTRA VISIÓN",
  title = "Servicio, Integridad, y Calidad",
  kicker = "Exigencias dinámicas",
  description = `Grupo El Álamo, busca apoyar a la cadena empresarial al buscar productos y servicios de calidad. Lograr responder a los retos que el mercado de la construcción exige para así consolidar su presencia a nivel nacional.`,
  pillars = [
    {
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M12 2l2.09 6.26H20l-5 3.64 1.91 6.1L12 15.77 7.09 18l1.91-6.1-5-3.64h5.91L12 2z" />
        </svg>
      ),
      title: "Competitividad",
      text: "Nos esforzamos por superar los estándares del mercado ofreciendo innovación, eficiencia y precios justos. Buscamos ser los mejores, sin perder la calidad ni el compromiso con nuestros clientes.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M12 21s-7-4.35-7-10a7 7 0 1114 0c0 5.65-7 10-7 10z" />
          <path d="M9.5 12a2.5 2.5 0 105 0 2.5 2.5 0 00-5 0z" />
        </svg>
      ),
      title: "Empatía",
      text: "Escuchamos y entendemos las necesidades de cada cliente. Nuestro objetivo es ofrecer soluciones que realmente se adapten a sus expectativas, creando relaciones basadas en comprensión y confianza.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="h-6 w-6">
          <path d="M12 3a9 9 0 100 18 9 9 0 000-18zM7 12h10M12 7v10" />
        </svg>
      ),
      title: "Respeto",
      text: "Tratamos a cada persona con dignidad y consideración. Valoramos las ideas, el tiempo y la confianza de nuestros clientes, colaboradores y aliados en cada proyecto que realizamos.",
    },
  ],
}) {
  return (
    <section className="relative">
      {/* Fondo color cálido + esquinas redondeadas tipo tarjeta grande */}
      <div
        className={`relative mx-auto bg-gradient-to-br bg-white px-4 py-14 sm:px-6 lg:px-10`}
      >
        <div className="mb-3 text-xs font-semibold tracking-widest text-neutral-600">
          {eyebrow}
        </div>
        {/* Card blanca interior */}
        {/* Eyebrow */}

        {/* Kicker opcional */}
        {kicker && (
          <p className="mb-2 text-sm font-medium text-[#00a65a]">{kicker}</p>
        )}

        {/* Título principal */}
        <h2 className="text-3xl font-semibold leading-tight text-neutral-900 sm:text-4xl">
          {title}
        </h2>

        {/* Descripción */}
        <p className="mt-4 max-w-3xl text-sm leading-6 text-neutral-600 sm:text-base">
          {description}
        </p>

        {/* Grid de 3 tarjetas */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
          {pillars.map((p, i) => (
            <div
              key={i}
              className="rounded-2xl bg-neutral-50 p-6 shadow-sm ring-1 ring-black/5 transition hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#f6e3d6]">
                <span className="text-[#1f3b66]">{p.icon}</span>
              </div>
              <h3 className="text-lg font-semibold text-neutral-900">
                {p.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-600">
                {p.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorativos suaves opcionales (esquinas redondeadas) */}
      <div className="pointer-events-none absolute -left-10 bottom-8 hidden h-24 w-24 rounded-2xl bg-white/20 sm:block" />
      <div className="pointer-events-none absolute -right-8 top-8 hidden h-20 w-20 rounded-xl bg-white/20 sm:block" />
    </section>
  );
}
