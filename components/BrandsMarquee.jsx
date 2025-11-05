import Image from "next/image";
import styles from "./BrandsMarquee.module.css";

const BRANDS = [
  { name: "Brand 01", src: "/images/brands/brand-01.jpg" },
  { name: "Brand 02", src: "/images/brands/brand-02.jpg" },
  { name: "Brand 03", src: "/images/brands/brand-03.jpg" },
  { name: "Brand 04", src: "/images/brands/brand-04.jpg" },
  { name: "Brand 05", src: "/images/brands/brand-05.jpg" },
  { name: "Brand 06", src: "/images/brands/brand-06.jpg" },
  { name: "Brand 07", src: "/images/brands/brand-07.jpg" },
  { name: "Brand 08", src: "/images/brands/brand-08.jpg" },
];

export default function BrandsMarquee() {
  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl">
        <div className={styles.wrapper}>
          <div className={styles.track}>
            {/* Fila A */}
            <ul className={styles.row} aria-hidden={false}>
              {BRANDS.map((b, i) => (
                <li className={styles.item} key={`a-${i}`}>
                  <Image
                    src={b.src}
                    alt={b.name}
                    width={300}
                    height={300}
                    priority={i < 2} // evita CLS inicial
                    className={styles.logo}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  />
                </li>
              ))}
            </ul>

            {/* Fila B (clon) */}
            <ul className={styles.row} aria-hidden>
              {BRANDS.map((b, i) => (
                <li className={styles.item} key={`b-${i}`}>
                  <Image
                    src={b.src}
                    alt="" // decorativo en el clon
                    width={300}
                    height={300}
                    className={styles.logo}
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
