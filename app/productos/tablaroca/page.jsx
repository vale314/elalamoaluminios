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
          title="Tablaroca"
          location="Grupo El Álamo"
          subtitle="Calidad, resistencia y facilidad de acabado"
          href="#detalles"
          img="/images/tablaroca/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Tablaroca"
        description="El Álamo te da acceso a todas las bondades de la tablaroca: calidad, resistencia, facilidad de acabado y rapidez de instalación. Siempre al mejor precio."
        stats={[
          {
            label: "Marcas:",
            value: "",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/tablaroca/02.jpg"
          imgAlt=""
          description="Los tableros de yeso marca Tablaroca® Ultralight® están elaborados con una nueva formulación que permite que sean hasta un 30% más ligeros y hasta un 40% más resistentes."
          items={[
            "Más fáciles de cortar y atornillar",
            "Baja generación de polvo",
            "Menos pandeo",
            "Fabricados bajo las normas ASTM",
            "Clasificados Clase A",
          ]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/tablaroca/005.jpg",
            alt: "Foto C",
          },
        ]}
        heading=""
      />

      <FeaturesGrid
        images={[
          {
            src: "/images/tablaroca/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/tablaroca/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/tablaroca/05.jpg",
            alt: "Foto A",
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
