# Portfolio — Ranim Toumi

Portfolio bilingue / trilingue (**FR / EN / AR** avec support **RTL / LTR**) conçu avec **Next.js**, **TypeScript** et **Tailwind CSS**, aligné avec les bonnes pratiques d’accessibilité **WCAG 2.1 AA**.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Structure

- `src/app/layout.tsx` : polices (`Plus Jakarta Sans`, `JetBrains Mono`, `Cairo`) et métadonnées SEO.
- `src/data/portfolio.ts` : contenu structuré en français, anglais et arabe.
- `src/components/PortfolioApp.tsx` : interface complète (Hero, étude de cas Jawebni, projets filtrables, compétences, parcours, formulaire de contact).
- `public/cv/` : CV téléchargeables en français et en anglais.
