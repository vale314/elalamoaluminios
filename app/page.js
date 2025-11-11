// app/page.jsx
import MenuNav from "@/components/MenuNav";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import PeoplePowered from "@/components/PeoplePowered";
import StatsSection from "@/components/StatsSection";
import StartProject from "@/components/StartProject";
import MarketSectors from "@/components/MarketSectors";
import BrandsMarquee from "@/components/BrandsMarquee";
import Differentiators from "@/components/Differentiators";
import VisualizerSection from "@/components/VisualizerSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      {/* ✅ Aquí el id va en el contenedor del Hero */}
      <section id="hero">
        <Hero />
      </section>
      {/* ✅ El menú va normal */}
      <MenuNav />

      <PeoplePowered
        titleLeft="EL ÁLAMO"
        titleRight="ONLINE"
        brandHex="#00A65A" // pon aquí el verde de tu logo
        ctaLabel="Conoce nuestro catálogo online"
        ctaHref="/brand"
      />

      {/* Resto del contenido */}
      <WhySection />

      <MarketSectors />

      <StartProject />

      <StatsSection />

      <BrandsMarquee />

      <Differentiators />

      <VisualizerSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
