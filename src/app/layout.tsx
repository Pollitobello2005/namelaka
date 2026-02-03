import type { Metadata } from "next";
import { Cormorant_Garamond, Lato } from "next/font/google";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Menú Namelaka | Café & Postres",
  description: "Descubre nuestro delicioso menú de bebidas, pasteles, frapuchinos y más. Café artesanal y postres únicos.",
  keywords: "café, postres, frapuchinos, pasteles, bebidas, hotcakes, crepas",
  openGraph: {
    title: "Menú Namelaka | Café & Postres",
    description: "Descubre nuestro delicioso menú de bebidas, pasteles, frapuchinos y más.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${cormorantGaramond.variable} ${lato.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
