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
          title="Ferretería y herramientas"
          location="Grupo El Álamo"
          subtitle="Calidad, resistencia y facilidad de acabado"
          href="#detalles"
          img="/images/ferreteria-y-herramientas/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Ferretería y herramientas"
        description="El Álamo te da acceso a todas las bondades de la Ferretería y herramientas: calidad, resistencia, facilidad de acabado y rapidez de instalación. Siempre al mejor precio."
        stats={[
          {
            label: "",
            value: "",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/ferreteria-y-herramientas/02.jpg"
          imgAlt=""
          description="Contamos con variedad en nuestra parte de Ferretería y herramientas donde encontraras los mejores precios y marcas"
          items={[
            "Alta variedad de marcas",
            "Alta Calidad",
            "Garantizados nuestros productos",
            "Faciles de usar",
          ]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/ferreteria-y-herramientas/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/ferreteria-y-herramientas/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/ferreteria-y-herramientas/05.jpg",
            alt: "Foto A",
          },
        ]}
        heading=""
      />

      <FeaturesGrid
        images={[
          {
            src: "/images/ferreteria-y-herramientas/06.jpg",
            alt: "Foto C",
          },
        ]}
        heading=""
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
