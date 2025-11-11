import BranchesSection from "@/components/BranchesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import MenuNav from "@/components/MenuNav";
import MissionSection from "@/components/MissionSection";
import ProjectHero from "@/components/productos/ProjectHero";
import VisualizerSection from "@/components/VisualizerSection";

export default function ProductosPage() {
  return (
    <main className="min-h-screen">
      <MenuNav />
      <section id="hero">
        <ProjectHero
          title="Sucursales"
          location="Grupo El Alamo"
          subtitle=""
          href="#detalles"
          img="/images/sucursales/001.jpg"
        />
      </section>

      <MenuNav />

      <ContactSection />

      <VisualizerSection />

      <Footer />
    </main>
  );
}
