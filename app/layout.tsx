import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";

const display = Archivo({
  variable: "--font-display",
  subsets: ["latin"],
  axes: ["wdth"],
});

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // TODO: pending from client — confirm final domain (suggested: alcocercastro.mx)
  metadataBase: new URL("https://alcocercastro.mx"),
  title: "Consultoría Alcocer Castro | Asesoría legal y contable en línea",
  description:
    "Derecho, fiscalidad y contabilidad bajo un mismo techo. Atención personalizada en todo México, sin burocracia y con respuesta en menos de 24 horas.",
  openGraph: {
    title: "Consultoría Alcocer Castro",
    description:
      "Despacho de asesoría legal y contable integral. Atención 100% en línea con cobertura nacional.",
    locale: "es_MX",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
