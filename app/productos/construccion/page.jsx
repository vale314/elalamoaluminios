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
          title="CONSTRUCCION"
          location="Grupo El Alamo"
          subtitle="Cemento Holcim, Panel de malla, Clavos"
          href="#detalles"
          img="/images/construccion/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Alamo"
        title="Construccion"
        description="En El Álamo ofrecemos una amplia gama de materiales para construcción que garantizan calidad, durabilidad y desempeño en cada proyecto. Atendemos las necesidades de obras residenciales, comerciales e industriales con productos confiables y certificados."
        stats={[
          {
            label: "Marcas:",
            value: "Holcim, Cruz Azul, Fuerte, Maestro, Supremoh",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <section id="detalles">
        <DetailsSection
          img="/images/construccion/02.jpg"
          imgAlt="Casa Doha exterior"
          description="Soluciones arquitectónicas de la línea tradicional para diferentes usos, aplicaciones y fachada integral."
          items={[
            "Cemento, Varilla",
            "Panel 3D",
            "Alambre recocido y clavos",
            "Mortero y adhesivos",
          ]}
        />
      </section>
      <FeaturesGrid
        images={[
          {
            src: "/images/construccion/05.jpg",
            alt: "Foto C",
          },
          {
            src: "/images/construccion/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/construccion/03.jpg",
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
