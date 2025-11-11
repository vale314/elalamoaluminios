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
            href: "https://drive.google.com/file/d/1ynC-BxANJ1cjQEZfGUTjwq7JCFJS0NJr/view?usp=drive_link",
          },
          {
            label: "Eurovent",
            href: "https://drive.google.com/file/d/1jjZbJ-lOZZc93Q0yG6I2_3C2-rwqjhG1/view?usp=drive_link",
          },
          {
            label: "Euroalum",
            href: "https://drive.google.com/file/d/1TiLDZdGVD398gN-sNaBAxCyf5TcIWj6W/view?usp=drive_link",
          },
          {
            label: "Euroalum - Herrajes",
            href: "https://drive.google.com/file/d/1urvBP4eM4m5T5UiHOYBl_CR-0fi78BWq/view?usp=drive_link",
          },
          {
            label: "Tradicional",
            href: "https://drive.google.com/file/d/1OvXFaH0qPTCLZlkeocRa9a9aFhfKePy2/view?usp=drive_link",
          },
          {
            label: "Folleto",
            href: "https://drive.google.com/file/d/1mqCP7TtxbuYNCNtk-Tj-C-jPykCq8ttm/view?usp=drive_link",
          },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
