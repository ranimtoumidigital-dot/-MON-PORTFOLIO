import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ranim Toumi | Développeuse Web & Marketing Digital",
  description:
    "Portfolio de Ranim Toumi — Technicienne Supérieure en Multimédia et Marketing Digital (Ariana, Tunis). Développement web (Next.js, TypeScript, Laravel, WordPress), marketing digital, SEO bilingue FR/AR, design RTL/LTR et montage vidéo.",
  openGraph: {
    title: "Ranim Toumi | Développeuse Web & Marketing Digital",
    description:
      "De la réalisation technique au lancement produit : développement web accessible (WCAG 2.1 AA), SEO bilingue FR/AR, identité visuelle RTL/LTR et vidéo.",
    type: "website",
    locale: "fr_FR",
  },
  icons: {
    icon: "/images/ranim-logo-icon.png",
    apple: "/images/ranim-logo-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&display=swap"
        />
      </head>
      <body className="antialiased selection:bg-[#7869af] selection:text-white">
        {children}
      </body>
    </html>
  );
}
