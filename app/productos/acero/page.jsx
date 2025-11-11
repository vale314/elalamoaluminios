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
          title="Acero"
          location="Grupo El Álamo"
          subtitle="Comerciales, corrugados, soleras y placas..."
          href="#detalles"
          img="/images/acero/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Acero"
        description="El acero para construcción se utiliza comúnmente en áreas de diseño y decoración. Lo vemos en molduras, marcos, ventanas, cocinas integrales y equipos domésticos, así como en la industria automotriz."
        stats={[
          {
            label: "Líneas:",
            value:
              "Comerciales, corrugados, trefilados, estructurales, planos y perfiles tubulares",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/acero/03.jpg"
          imgAlt="Acero El Álamo"
          description="Contamos con una amplia variedad de perfiles para usos comerciales, de construcción e industriales."
          items={[
            "Comerciales",
            "Corrugados",
            "Trefilados",
            "Estructurales",
            "Planos",
            "Perfiles tubulares",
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
        heading="Descargas"
        actions={[
          {
            label: "Comerciales",
            href: "https://drive.google.com/file/d/1LmTghjBjWasRonx4M3FTHhxsdpM_LgsR/view?usp=drive_link",
          },
          {
            label: "Corrugados",
            href: "https://drive.google.com/file/d/1F_fZJeKexrNP4_HxCjZgrj_0sa2Ox3Z8/view?usp=drive_link",
          },
          {
            label: "Soleras y placas",
            href: "https://drive.google.com/file/d/1ZtwPSgamRgTo8EgUrdIevcqNPFHUBUNr/view?usp=drive_link",
          },
          {
            label: "Tubulares y láminas",
            href: "https://drive.google.com/file/d/13_fbFW83aUWKNjQEqffIWzrxuscZFo9H/view?usp=drive_link",
          },
          {
            label: "Vigas y estructurales",
            href: "https://drive.google.com/file/d/1FK5XjvmRw8_-jPhZsuK42wLOEfzkbciz/view?usp=drive_link",
          },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
