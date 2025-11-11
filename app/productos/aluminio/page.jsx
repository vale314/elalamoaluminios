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
          title="Aluminio"
          location="Grupo El Álamo"
          subtitle="Industrial, Eurovent, Tradicional, Euroalum"
          href="#detalles"
          img="/images/aluminio/aluminio001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Aluminio"
        description="En El Álamo conocemos las exigencias arquitectónicas y urbanísticas actuales: energía, seguridad y automatización, por lo que brindamos soluciones integrales de aluminio. Contamos con aluminio en todas las líneas y colores."
        stats={[
          {
            label: "Líneas:",
            value: "Industrial, Eurovent, Tradicional, Euroalum",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/aluminio/aluminio03.jpg"
          imgAlt="Línea de aluminio El Álamo"
          description="Soluciones arquitectónicas de la línea tradicional para diferentes usos, aplicaciones y fachadas integrales."
          items={["Industrial", "Eurovent", "Tradicional", "Euroalum"]}
        />
      </section>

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
        heading="Descargas"
        actions={[
          {
            label: "Línea Industrial",
            href: "/docs/aluminio-Industrial-ALAMO.pdf",
          },
          { label: "Eurovent", href: "/docs/aluminio-Eurovent.pdf" },
          { label: "Euroalum", href: "/docs/aluminio-Alamo-Euroalum.pdf" },
          {
            label: "Euroalum - Herrajes",
            href: "/docs/aluminio-Euroalum-herrajes.pdf",
          },
          {
            label: "Tradicional",
            href: "/docs/aluminio-Tradicional-INDALUM.pdf",
          },
          { label: "Folleto", href: "/docs/aluminio-Euroalum-folleto.pdf" },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
