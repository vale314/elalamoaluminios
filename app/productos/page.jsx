import Footer from "@/components/Footer";
import HeroSlice from "@/components/HeroSlice";
import MenuNav from "@/components/MenuNav";
import ProjectsGrid from "@/components/ProjectsGrid";
import VisualizerSection from "@/components/VisualizerSection";

export default function ProductosPage() {
  return (
    <main className="min-h-screen">
      <section id="hero">
        <HeroSlice />
      </section>

      <MenuNav />

      <ProjectsGrid />

      <VisualizerSection />

      <Footer />
    </main>
  );
}
