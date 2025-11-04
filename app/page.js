// app/page.jsx
import MenuNav from "@/components/MenuNav";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import PeoplePowered from "@/components/PeoplePowered";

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
        titleLeft="PEOPLE"
        titleRight="POWERED"
        brandHex="#00A65A" // pon aquí el verde de tu logo
        ctaLabel="Conoce nuestra nueva identidad"
        ctaHref="/brand"
      />

      {/* Resto del contenido */}
      <WhySection />
    </main>
  );
}
