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
          title="Lámina plástica para cancel de baño"
          location="Grupo El Álamo"
          subtitle="Para interior, construcción y arquitectura..."
          href="#detalles"
          img="/images/poliestireno/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Lámina plástica para cancel de baño"
        description="Su uso es variado en la decoración interior, construcción y arquitectura, y son ideales para decorar espacios como canceles de baño y lámparas."
        stats={[
          {
            label: "Marcas:",
            value: "Newton",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/poliestireno/02.jpg"
          imgAlt="Lámina plástica para cancel de baño"
          description="Ideales para techos y paredes interiores, las láminas de poliestireno ofrecen una solución ligera, económica y estética."
          items={[
            "Ajedrez",
            "Córdoba",
            "Delfín",
            "Gaviota",
            "Hojas Laurel",
            "Lisos",
            "Otoño",
          ]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/poliestireno/03.jpg",
            alt: "Foto A",
          },
          {
            src: "/images/poliestireno/04.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/poliestireno/05.jpg",
            alt: "Foto C",
          },
        ]}
        heading="Descargas"
        actions={[
          {
            label: "Ajedrez",
            href: "https://drive.google.com/file/d/1YoAQNYgUTUzLF33DHG9mgZhD46ZqtdIZ/view?usp=drive_link",
          },
          {
            label: "Córdoba",
            href: "https://drive.google.com/file/d/11blOTILnHjSWOvuILMEDO-NnKCaGKeOW/view?usp=drive_link",
          },
          {
            label: "Delfín",
            href: "https://drive.google.com/file/d/17Sk6mOzp-bP01a62J9pnAnisjzqJjRAk/view?usp=drive_link",
          },
          {
            label: "Gaviota",
            href: "https://drive.google.com/file/d/1T5K1qxU2AOG7VTVYNYkMzlNgpN-7R5Yc/view?usp=drive_link",
          },
          {
            label: "Hojas Laurel",
            href: "https://drive.google.com/file/d/1k5dkpBnk7fEyy4VmEJTuVOUR7nAfoPmU/view?usp=drive_link",
          },
          {
            label: "Lisos",
            href: "https://drive.google.com/file/d/1yt9pQTjwWQuEBS8DFmejWMJGSzE-YGwq/view?usp=drive_link",
          },
          {
            label: "Otoño",
            href: "https://drive.google.com/file/d/1sL3mWRZM-AqXGvuaT7I33V7H4TBea9Vc/view?usp=drive_link",
          },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
