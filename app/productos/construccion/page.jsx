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
          title="Construcción"
          location="Grupo El Álamo"
          subtitle="Cemento Holcim, panel de malla, clavos"
          href="#detalles"
          img="/images/construccion/001.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Construcción"
        description="En El Álamo ofrecemos una amplia gama de materiales para construcción que garantizan calidad, durabilidad y desempeño en cada proyecto. Atendemos las necesidades de obras residenciales, comerciales e industriales con productos confiables y certificados."
        stats={[
          {
            label: "Marcas:",
            value:
              "Cemex, Pegadomo, Holcim, Cruz Azul, Fuerte, Maestro, Supremoh",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/construccion/02.jpg"
          imgAlt="Materiales de construcción El Álamo"
          description="Soluciones arquitectónicas de la línea tradicional para diferentes usos, aplicaciones y fachadas integrales."
          items={[
            "Cemento y varilla",
            "Panel 3D",
            "Alambre recocido y clavos",
            "Mortero y adhesivos",
            "Arena",
            "Pega Piso",
            "Pega Azulejo",
            "Mortero",
          ]}
        />
      </section>

      <FeaturesGrid
        images={
          [
            // {
            //   src: "/images/construccion/05.jpg",
            //   alt: "Foto C",
            // },
            // {
            //   src: "/images/construccion/04.jpg",
            //   alt: "Foto B",
            // },
            // {
            //   src: "/images/construccion/03.jpg",
            //   alt: "Foto A",
            // },
          ]
        }
        heading=""
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
