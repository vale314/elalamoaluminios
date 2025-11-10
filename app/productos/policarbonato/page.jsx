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
          title="Policarbonato"
          location="Grupo El Alamo"
          subtitle="Calidad, resistencia, facilidad de acabado"
          href="#detalles"
          img="/images/policarbonato/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Alamo"
        title="Policarbonato"
        description="Láminas fabricadas con resina de la más alta calidad y tecnología. Disponibles en gran variedad de estructuras, espesores, colores."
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
          img="/images/policarbonato/02.jpg"
          imgAlt=""
          description=" Material ligero, resistente y versátil, ideal para cubiertas, techos y fachadas. Ofrece alta transmisión de luz natural, gran durabilidad ante impactos y protección UV, lo que lo convierte en una excelente opción para espacios industriales, comerciales y residenciales."
          items={[
            "Transmisión de luz natural",
            "Ideal para espacios con luz difusa",
            "Resistencia al impacto",
            "Aislamiento térmico",
            "Flexibilidad y ligereza",
            "Curvado en frío",
          ]}
        />
      </section>
      <FeaturesGrid
        images={[
          {
            src: "/images/policarbonato/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/policarbonato/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/policarbonato/05.jpg",
            alt: "Foto A",
          },
        ]}
        heading="Descargas"
        actions={[
          {
            label: "Catalogo",
            href: "/docs/ALAMO-Policarbonato-macrolux.pdf",
          },
        ]}
      />

      <VisualizerSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
