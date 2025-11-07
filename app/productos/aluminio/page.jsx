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
          title="ALUMINIO"
          location="Grupo El Alamo"
          subtitle="Industrial, Eurovent, Trad, Euroalum"
          href="/projects/casa-doha"
          img="/images/aluminio/aluminio001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="ARCCA"
        title="Alumnio"
        description="El Álamo, conocemos las exigencias arquitectónicas y urbanísticas actuales: energía, seguridad y automatización, por lo que brindamos soluciones integrales de aluminio. Contamos con aluminio en todas las líneas y colores."
        stats={[
          {
            label: "Lineas:",
            value: "Industrial, Eurovant, Tradicional, Euroalum",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <DetailsSection
        img="/images/aluminio/aluminio03.jpg"
        imgAlt="Casa Doha exterior"
        description="Soluciones arquitectónicas de la línea tradicional para diferentes usos, aplicaciones y fachada integral."
        items={["Industrial", "Eurovant", "Tradicional", "Euroalum"]}
      />

      <FeaturesGrid
        images={[
          {
            src: "/images/aluminio/aluminio1.jpg",
            alt: "Foto A",
          },
          {
            src: "/images/aluminio/aluminio2.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/aluminio/aluminio3.jpg",
            alt: "Foto C",
          },
        ]}
        heading="DESCARGAS"
        actions={[
          {
            label: "Linea Industrial",
            href: "/docs/aluminio-Industrial-ALAMO.pdf",
          },
          { label: "Eurovent", href: "/docs/aluminio-Eurovent.pdf" },
          { label: "Euroalum", href: "/docs/aluminio-Alamo-Euroalum.pdf" },
          {
            label: "Euroalum-herrajes",
            href: "/docs/aluminio-Euroalum-herrajes.pdf",
          },
          {
            label: "Tradicional",
            href: "/docs/aluminio-Tradicional-INDALUM.pdf",
          },
          { label: "Folleto", href: "/docs/aluminio-Euroalum-folleto.pdf" },
        ]}
        // opcionales:
        // gap="gap-8"
        // aspect="aspect-[3/2]"   // cambia relación de aspecto si lo necesitas
      />

      <VisualizerSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
