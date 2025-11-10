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
          title="Laminas"
          location="Grupo El Alamo"
          subtitle="Contamos con las mejores marcas en láminas"
          href="#detalles"
          img="/images/laminas/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Alamo"
        title="Laminas"
        description="Su material las hace fáciles de instalar y muy útiles para uso comercial o residencial."
        stats={[
          {
            label: "Marcas:",
            value: "",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <section id="detalles">
        <DetailsSection
          img="/images/laminas/02.jpg"
          imgAlt=""
          description="Fabricadas en materiales como acero galvanizado, fibrocemento o PVC, ofrecen gran durabilidad, resistencia a la intemperie y bajo mantenimiento."
          items={[
            "Alta resistencia a impactos, corrosión",
            "Protección UV",
            "Excelente drenaje pluvial",
            "Fácil instalación",
            "Versatilidad",
          ]}
        />
      </section>
      <FeaturesGrid
        images={[
          {
            src: "/images/laminas/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/laminas/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/laminas/05.jpg",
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
