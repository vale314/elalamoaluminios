// components/WhySection.jsx
import Image from "next/image";

export default function WhySection() {
  return (
    <section className="bg-black text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Texto */}
        <div>
          <p className="uppercase tracking-widest text-sm text-gray-400 mb-3">
            Why Álamo?
          </p>
          <h2 className="text-4xl md:text-5xl font-semibold leading-tight mb-6">
            We shape the <br /> essence of living
          </h2>
          <p className="text-gray-300 leading-relaxed mb-8">
            We envision spaces that are not just lived in, but felt — where
            every element has been curated to inspire connection, serenity, and
            a profound sense of belonging. Each project reflects a deep
            understanding of our clients’ evolving lifestyles, blending timeless
            aesthetics with intelligent innovation and sustainable
            craftsmanship.
          </p>

          <a
            href="#projects"
            className="inline-block bg-white text-black font-medium px-8 py-3 rounded-full hover:bg-gray-200 transition"
          >
            Projects
          </a>
        </div>

        {/* Imagen */}
        <div className="overflow-hidden rounded-lg">
          <Image
            src="/images/whyus01.webp"
            alt="Modern architectural design"
            width={800}
            height={600}
            className="rounded-lg object-cover w-full h-auto transition-transform duration-700 hover:scale-105"
          />
        </div>
      </div>
    </section>
  );
}
