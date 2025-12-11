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
          location="Grupo El Álamo"
          subtitle="Fabricados con la tecnología más avanzada"
          href="#detalles"
          img="/images/tinacos-y-cisternas/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Tinacos y Cisternas"
        description="Con doble capa de protección gracias a sus resinas de polietileno de la más alta calidad. Proporcionan gran resistencia y ligereza, y son fáciles de instalar."
        stats={[
          {
            label: "Marcas:",
            value: "Suplast",
          },
          {
            label: "Medidas:",
            value: "450 lts, 600 lts, 750 lts, 1100 lts, 5000 lts, 10000 lts",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/tinacos-y-cisternas/02.jpg"
          imgAlt=""
          description="Diseñados para el almacenamiento seguro y duradero de agua, los tinacos ofrecen gran resistencia a impactos, rayos UV y cambios de temperatura."
          items={[
            "Alta resistencia a impactos",
            "Protección antibacterial",
            "Material con filtro UV",
            "Variedad de capacidades",
            "Diseño hermético y sin filtraciones",
          ]}
        />
      </section>

      {/* <FeaturesGrid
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
      /> */}

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
