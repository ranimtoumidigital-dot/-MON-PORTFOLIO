import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranim Toumi — Développeuse Web & Marketing Digital",
  description:
    "Portfolio de Ranim Toumi : Développement web (Next.js, TypeScript, Laravel, WordPress), Marketing Digital (SEO bilingue FR/AR, acquisition B2B) et Design RTL/LTR.",
  openGraph: {
    title: "Ranim Toumi — Développeuse Web & Marketing Digital",
    description:
      "Du code au lancement produit : développement web accessible (WCAG 2.1 AA), SEO bilingue FR/AR, design RTL/LTR et montage vidéo.",
    type: "website",
    locale: "fr_FR",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="antialiased selection:bg-teal-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
