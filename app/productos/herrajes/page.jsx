import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MenuNav from "@/components/MenuNav";
import DetailsSection from "@/components/productos/DetailsSection";
import FeaturesGrid from "@/components/productos/FeaturesGrid";
import ProjectHero from "@/components/productos/ProjectHero";
import ProjectModuleIntro from "@/components/productos/ProjectModuleIntro";
import VisualizerSection from "@/components/VisualizerSection";

export default function Aluminio() {
  return (
    <main>
      <MenuNav />
      <section id="hero">
        <ProjectHero
          title="Herrajes"
          location="Grupo El Alamo"
          subtitle="Avellanadoras, barras, bisagras, escuadras..."
          href="#detalles"
          img="/images/herrajes/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El alamo"
        title="Herrajes"
        description="Encuentra cualquier tipo de herraje: avellanadoras, barras, bisagras, escuadras y más."
        stats={[
          {
            label: "Marcas:",
            value:
              "Burken, Galier, Herrajes Europeos, Herralum, Jackson, Pennsylvania.",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <section id="detalles">
        <DetailsSection
          img="/images/herrajes/03.jpg"
          imgAlt="Casa Doha exterior"
          description="Todo con el estándar de calidad que caracteriza a El Álamo. Marcas como: Burken, Galier, Herrajes Europeos, Herralum, Jackson, Pennsylvania."
          items={["avellanadoras", "barras", "bisagras", "escuadras"]}
        />
      </section>
      <FeaturesGrid
        images={[
          {
            src: "/images/herrajes/04.jpg",
            alt: "Foto A",
          },
          {
            src: "/images/herrajes/02.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/herrajes/05.jpg",
            alt: "Foto C",
          },
        ]}
        heading="DESCARGAS"
        actions={[
          {
            label: "AGM",
            href: "/docs/Herrajes-AGM.pdf",
          },
          { label: "Bruken", href: "/docs/Herrajes-BRUKEN.pdf" },
          {
            label: "Española",
            href: "/docs/Herrajes-Espanola.pdf",
          },
          {
            label: "Eurovent",
            href: "/docs/Herrajes-Eurovent.pdf",
          },
          {
            label: "Galier",
            href: "/docs/Herrajes-Galier.pdf",
          },
          {
            label: "Herralum",
            href: "/docs/Herrajes-HERRALUM.pdf",
          },
          {
            label: "Jackson",
            href: "/docs/Herrajes-Jackson.pdf",
          },
          {
            label: "Pennsylvania",
            href: "/docs/Herrajes-PENNSYLVANIA.pdf",
          },
        ]}
      />

      <VisualizerSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
