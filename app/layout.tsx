import type { Metadata } from "next";
import { Cormorant_Garamond, Nunito_Sans } from "next/font/google";
import "./globals.css";

// I caratteri vengono scaricati in fase di costruzione e serviti dal nostro dominio:
// nessuna richiesta ai server di Google quando una persona visita il sito.
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://alicepanero.com"),
  title: "Scegli Te Stessa | Coaching per Donne",
  description:
    "Aiuto le donne a smettere di perdersi nelle relazioni, costruire indipendenza emotiva e scegliere finalmente se stesse.",
  openGraph: {
    type: "website",
    title: "Scegli Te Stessa | Coaching per Donne",
    description:
      "Aiuto le donne a smettere di perdersi nelle relazioni, costruire indipendenza emotiva e scegliere finalmente se stesse.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${cormorant.variable} ${nunito.variable}`}>
      <body>{children}</body>
    </html>
  );
}
