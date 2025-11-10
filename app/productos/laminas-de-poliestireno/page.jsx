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
          title="Laminas de Poliestireno"
          location="Grupo El Alamo"
          subtitle="Para interior, construcción y arquitectura..."
          href="#detalles"
          img="/images/poliestireno/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El alamo"
        title="Laminas de Poliestireno"
        description="Su uso es variado en la decoración interior, construcción y arquitectura y son ideales para decorar espacios como canceles de baño y lamparas."
        stats={[
          {
            label: "Marcas:",
            value: "Newton",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <section id="detalles">
        <DetailsSection
          img="/images/poliestireno/02.jpg"
          imgAlt="Casa Doha exterior"
          description="Ideales para techos y paredes interiores, las láminas de poliestireno ofrecen una solución ligera, económica y estética."
          items={[
            "Ajedrez",
            "Cordoba",
            "Delfin",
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
        heading="DESCARGAS"
        actions={[
          {
            label: "Ajedrez",
            href: "/docs/poliestireno01.pdf",
          },
          { label: "Córdoba", href: "/docs/poliestireno02.pdf" },
          {
            label: "Delfín",
            href: "/docs/poliestireno03.pdf",
          },
          {
            label: "Gaviota",
            href: "/docs/poliestireno04.pdf",
          },
          {
            label: "Hojas Laurel",
            href: "/docs/poliestireno05.pdf",
          },
          {
            label: "Lisos",
            href: "/docs/poliestireno06.pdf",
          },
          {
            label: "Otoño",
            href: "/docs/poliestireno07.pdf",
          },
        ]}
      />

      <VisualizerSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
