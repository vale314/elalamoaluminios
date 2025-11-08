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
          title="ACERO"
          location="Grupo El Alamo"
          subtitle="Comerciales, Corrugados, Soleras y Placas..."
          href="#detalles"
          img="/images/acero/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El alamo"
        title="Acero"
        description="El acero para construcción se utiliza comúnmente en áreas de diseño y decoración. Lo vemos en molduras, marcos, ventanas, cocinas integrales, y equipos domésticos, así como en la industria automotriz."
        stats={[
          {
            label: "Lineas:",
            value:
              "comerciales, corrugados, trefilados, estructurales, planos, perfiles tubulares",
          },
          // { label: "AC FOOTAGE", value: "7,909 SQFT" },
        ]}
      />
      <section id="detalles">
        <DetailsSection
          img="/images/acero/03.jpg"
          imgAlt="Casa Doha exterior"
          description="Contamos con una amplia variedad de perfiles para usos comerciales, construcción e industriales"
          items={[
            "comerciales",
            "corrugados",
            "trefilados",
            "estructurales",
            "planos",
            "perfiles tubulares",
          ]}
        />
      </section>
      <FeaturesGrid
        images={[
          {
            src: "/images/acero/04.jpg",
            alt: "Foto A",
          },
          {
            src: "/images/acero/05.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/acero/06.jpg",
            alt: "Foto C",
          },
        ]}
        heading="DESCARGAS"
        actions={[
          {
            label: "Comerciales",
            href: "/docs/acero-comerciales.pdf",
          },
          { label: "Corrugados", href: "/docs/acero-corrugados.pdf" },
          {
            label: "Soleras y Placas",
            href: "/docs/acero-estructurales-vigas.pdf",
          },
          {
            label: "Tubulares y láminas",
            href: "/docs/acero-perfiles-tubulares-y-laminas.pdff",
          },
          {
            label: "Vigas y Estructurales",
            href: "/docs/acero-planos-soleras-y-placas.pdf",
          },
        ]}
      />

      <VisualizerSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
