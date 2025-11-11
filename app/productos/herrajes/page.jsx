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
          title="Herrajes"
          location="Grupo El Álamo"
          subtitle="Avellanadoras, barras, bisagras, escuadras..."
          href="#detalles"
          img="/images/herrajes/01.jpg"
        />
      </section>

      <ProjectModuleIntro
        iconSrc="/images/logo3.png"
        iconAlt="El Álamo"
        title="Herrajes"
        description="Encuentra cualquier tipo de herraje: avellanadoras, barras, bisagras, escuadras y más."
        stats={[
          {
            label: "Marcas:",
            value:
              "Burken, Galier, Herrajes Europeos, Herralum, Jackson, Pennsylvania.",
          },
        ]}
      />

      <section id="detalles">
        <DetailsSection
          img="/images/herrajes/03.jpg"
          imgAlt="Herrajes El Álamo"
          description="Todo con el estándar de calidad que caracteriza a El Álamo. Marcas como: Burken, Galier, Herrajes Europeos, Herralum, Jackson y Pennsylvania."
          items={["Avellanadoras", "Barras", "Bisagras", "Escuadras"]}
        />
      </section>

      <FeaturesGrid
        images={[
          {
            src: "/images/herrajes/04.jpg",
            alt: "Foto A",
          },
          {
            src: "/images/herrajes/02.jpg",
            alt: "Foto B",
          },
          {
            src: "/images/herrajes/05.jpg",
            alt: "Foto C",
          },
        ]}
        heading="Descargas"
        actions={[
          {
            label: "AGM",
            href: "https://drive.google.com/file/d/1Y-3g_AfE6SuceHmgnqdOj7FzC1qnvrKV/view?usp=drive_link",
          },
          {
            label: "Bruken",
            href: "https://drive.google.com/file/d/1pPlAD1MZOCUZPd88f_eWS1DifqX83c25/view?usp=drive_link",
          },
          {
            label: "Española",
            href: "https://drive.google.com/file/d/1gz14ql4GKRipj6RjimVf9ZSIR7nqzboq/view?usp=drive_link",
          },
          {
            label: "Eurovent",
            href: "https://drive.google.com/file/d/1FihBP0c-XU-XVgeybsnCtNYR_kcr6dJI/view?usp=drive_link",
          },
          {
            label: "Galier",
            href: "https://drive.google.com/file/d/1U6DmMo20uS0qZaSh0wgp2hbYA9GPRpUo/view?usp=drive_link",
          },
          {
            label: "Herralum",
            href: "https://drive.google.com/file/d/1ok93eEKwRoPIZEvHQ95jM3LTXDEF55qI/view?usp=drive_link",
          },
          {
            label: "Jackson",
            href: "https://drive.google.com/file/d/1ZTZoovdv6skKs1K8F9a0DnghnflURtUO/view?usp=drive_link",
          },
          {
            label: "Pennsylvania",
            href: "https://drive.google.com/file/d/1gOM7I_UMwWuL8RHmIPHXW9Lg1OyuuKpS/view?usp=drive_link",
          },
          {
            label: "EuroAlum",
            href: "https://drive.google.com/file/d/17ahzv4reeeaVxvnj5BIld2CpWJct6GEl/view?usp=drive_link",
          },
        ]}
      />

      <VisualizerSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
