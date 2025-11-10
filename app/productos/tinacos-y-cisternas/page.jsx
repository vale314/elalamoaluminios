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
          title="Tinacos y Cisternas"
          location="Grupo El Alamo"
          subtitle="Fabricados con l atecnología más avanzada"
          href="#detalles"
          img="/images/tinacos-y-cisternas/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Alamo"
        title="Tablaroca"
        description="con doble capa de protección gracias a sus resinas de polietileno de la más alta calidad. Proporciona gran resistencia y ligereza, son fáciles de instalar."
        stats={[
          {
            label: "Marcas:",
            value: "Eureka",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <section id="detalles">
        <DetailsSection
          img="/images/tinacos-y-cisternas/02.jpg"
          imgAlt=""
          description=" Diseñados para el almacenamiento seguro y duradero de agua, los tinacos ofrecen gran resistencia a impactos, rayos UV y cambios de temperatura."
          items={[
            "Alta resistencia a impactos",
            "Protección antibacterial",
            "Material con filtro UV",
            "Variedad de capacidades",
            "Diseño hermético y sin filtraciones",
          ]}
        />
      </section>
      <FeaturesGrid
        images={[
          {
            src: "/images/tinacos-y-cisternas/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/tinacos-y-cisternas/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/tinacos-y-cisternas/05.jpg",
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
