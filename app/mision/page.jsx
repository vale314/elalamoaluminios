import Footer from "@/components/Footer";
import MenuNav from "@/components/MenuNav";
import MissionSection from "@/components/MissionSection";
import ProjectHero from "@/components/productos/ProjectHero";
import ProjectsGrid from "@/components/ProjectsGrid";
import VisualizerSection from "@/components/VisualizerSection";

export default function ProductosPage() {
  return (
    <main className="min-h-screen">
      <MenuNav />
      <section id="hero">
        <ProjectHero
          title="Misíon"
          location="Grupo El Alamo"
          subtitle=""
          href="#detalles"
          img="/images/vitrales/001.jpg"
        />
      </section>

      <MenuNav />

      <MissionSection />

      <VisualizerSection />

      <Footer />
    </main>
  );
}
