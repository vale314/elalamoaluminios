import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MenuNav from "@/components/MenuNav";
import DetailsSection from "@/components/productos/DetailsSection";
import FeaturesGrid from "@/components/productos/FeaturesGrid";
import ProjectHero from "@/components/productos/ProjectHero";
import ProjectModuleIntro from "@/components/productos/ProjectModuleIntro";
import VisualizerSection from "@/components/VisualizerSection";

export default function Page() {
  return (
    <main>
      <MenuNav />
      <section id="hero">
        <ProjectHero
          title="Láminas de Poliestireno"
          location="Grupo El Álamo"
          subtitle="Para interior, construcción y arquitectura..."
          href="#detalles"
          img="/images/poliestireno/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Láminas de Poliestireno"
        description="Su uso es variado en la decoración interior, construcción y arquitectura, y son ideales para decorar espacios como canceles de baño y lámparas."
        stats={[
          {
            label: "Marcas:",
            value: "Newton",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/poliestireno/02.jpg"
          imgAlt="Láminas de poliestireno"
          description="Ideales para techos y paredes interiores, las láminas de poliestireno ofrecen una solución ligera, económica y estética."
          items={[
            "Ajedrez",
            "Córdoba",
            "Delfín",
            "Gaviota",
            "Hojas Laurel",
            "Lisos",
            "Otoño",
          ]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/poliestireno/03.jpg",
            alt: "Foto A",
          },
          {
            src: "/images/poliestireno/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/poliestireno/05.jpg",
            alt: "Foto C",
          },
        ]}
        heading="Descargas"
        actions={[
          { label: "Ajedrez", href: "/docs/poliestireno01.pdf" },
          { label: "Córdoba", href: "/docs/poliestireno02.pdf" },
          { label: "Delfín", href: "/docs/poliestireno03.pdf" },
          { label: "Gaviota", href: "/docs/poliestireno04.pdf" },
          { label: "Hojas Laurel", href: "/docs/poliestireno05.pdf" },
          { label: "Lisos", href: "/docs/poliestireno06.pdf" },
          { label: "Otoño", href: "/docs/poliestireno07.pdf" },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
