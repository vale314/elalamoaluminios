import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 🧠 METADATOS COMPLETOS PARA SEO Y REDES SOCIALES
export const metadata = {
  metadataBase: new URL("https://alamo-aluminios.vercel.app"), // 🔗 cámbialo si tienes dominio personalizado
  title: {
    default: "Alamo Aluminios | Materiales y Soluciones",
    template: "%s | Alamo Aluminios",
  },
  description:
    "Venta de láminas, policarbonato, acrílico, tinacos y materiales para construcción. Calidad y servicio en cada proyecto.",
  openGraph: {
    type: "website",
    url: "https://alamo-aluminios.vercel.app",
    title: "Alamo Aluminios | Materiales y Soluciones",
    description:
      "Materiales de alta calidad para construcción: láminas, policarbonato, acrílico y más.",
    siteName: "Alamo Aluminios",
    images: [
      {
        url: "/og.jpg", // 🖼️ coloca tu imagen aquí (public/og.jpg)
        width: 1200,
        height: 630,
        alt: "Alamo Aluminios",
      },
    ],
    locale: "es_MX",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alamo Aluminios | Materiales y Soluciones",
    description:
      "Materiales y soluciones para construcción con calidad y confianza.",
    images: ["/og.jpg"],
  },
  alternates: {
    canonical: "https://alamo-aluminios.vercel.app",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
