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
          title="Vitrales"
          location="Grupo El Álamo"
          subtitle="Disponibles en gran variedad de estructuras, espesores y colores"
          href="#detalles"
          img="/images/vitrales/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Vitrales"
        description="Contamos con diseños exclusivos y marcas reconocidas que garantizan elegancia, precisión y un acabado profesional en cada pieza."
        stats={[
          {
            label: "Marcas:",
            value: "",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/vitrales/02.jpg"
          imgAlt=""
          description="Nuestros vitrales combinan arte y funcionalidad, aportando belleza y luminosidad a cualquier espacio. Están fabricados con vidrios templados y pigmentos de alta resistencia que no se decoloran con el tiempo."
          items={[
            "Amplia variedad de diseños",
            "Transmisión óptima de luz natural",
            "Durabilidad",
            "Colores vivos y permanentes",
            "Instalación versátil",
          ]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/vitrales/03.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/vitrales/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/vitrales/05.jpg",
            alt: "Foto A",
          },
        ]}
        heading="DESCARGAS"
        actions={[
          {
            label: "Catálogo",
            href: "https://drive.google.com/file/d/1Xm948P5C2kpRC9nPHO860AGCpFngnJPi/view?usp=drive_link",
          },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
