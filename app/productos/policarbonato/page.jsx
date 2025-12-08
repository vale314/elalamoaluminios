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
          location="Grupo El Álamo"
          subtitle="10 Años de garantía"
          href="#detalles"
          img="/images/policarbonato/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Policarbonato"
        description="Láminas fabricadas con resina de la más alta calidad y tecnología. Disponibles en gran variedad de estructuras, espesores y colores."
        stats={[
          {
            label: "Marcas:",
            value: "MACROCUX.",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/policarbonato/02.jpg"
          imgAlt=""
          description="Material ligero, resistente y versátil, ideal para cubiertas, techos y fachadas. Ofrece alta transmisión de luz natural, gran durabilidad ante impactos y protección UV, lo que lo convierte en una excelente opción para espacios industriales, comerciales y residenciales."
          items={[
            "Servicio y venta al corte",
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
            label: "Catálogo",
            href: "https://drive.google.com/file/d/1rURQR1VU5q8YUVKFXvI0ruozxajSSz50/view?usp=drive_link",
          },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
