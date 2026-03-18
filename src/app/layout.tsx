import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Novasoft | Soluciones Tecnológicas",
  description: "Desarrollo de software de alta calidad. Creamos aplicaciones web, móviles y soluciones tecnológicas que impulsan el crecimiento de tu negocio.",
  keywords: ["desarrollo web", "apps móviles", "software", "tecnología", "Novasoft"],
  authors: [{ name: "Novasoft" }],
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
