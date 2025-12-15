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
          title="Lamina desplegada y mosquitero"
          location="Grupo El Álamo"
          subtitle="Calidad, resistencia y facilidad de acabado"
          href="#detalles"
          img="/images/lamina-desplegada-y-mosquiteros/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Lamina desplegada y mosquitero"
        description="El Álamo te da acceso a todas las bondades de la lamina desplegada y mosquitero: calidad, resistencia, facilidad de acabado y rapidez de instalación. Siempre al mejor precio."
        stats={[
          {
            label: "",
            value: "",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/lamina-desplegada-y-mosquiteros/02.jpg"
          imgAlt=""
          description="En la elaboración de la Malla Mosquitera el balance entre material, calibre, medidas de los cortes y su diseño es cuidadosamente calculado para optimizar su resistencia."
          items={[
            "Más fáciles de cortar y atornillar",
            "Alta resistencia",
            "Buena Calidad",
            "Facil de instalar",
          ]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/lamina-desplegada-y-mosquiteros/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/lamina-desplegada-y-mosquiteros/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/lamina-desplegada-y-mosquiteros/05.jpg",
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
