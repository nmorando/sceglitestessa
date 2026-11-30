import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
