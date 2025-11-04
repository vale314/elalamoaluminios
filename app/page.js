// app/layout.jsx o app/page.jsx
import MenuNav from "@/components/MenuNav";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main>
      <MenuNav
      // opcional: customiza links/socials/legals/CTA
      // onContactClick={() => setOpenContactModal(true)}
      />
      <Hero />
      {/* resto de la página */}
    </main>
  );
}
