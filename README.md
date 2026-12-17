# Portfolio — Ranim Toumi

Portfolio trilingue (**FR / EN / AR** avec support **RTL / LTR**) conçu avec **Next.js**, **TypeScript** et **Tailwind CSS**, aligné avec les bonnes pratiques d’accessibilité **WCAG 2.1 AA**.

## Lancer en local

```bash
npm install
npm run dev
```

Puis ouvrir http://localhost:3000.

## Formulaire de contact (optionnel)

Par défaut, le formulaire ouvre la messagerie du visiteur (`mailto:ranimtoumi.digital@gmail.com`).  
Pour activer l’envoi direct sans client mail via [Formspree](https://formspree.io/), définis la variable d’environnement suivante (localement dans `.env.local` ou dans les réglages Vercel) :

```bash
NEXT_PUBLIC_FORMSPREE_ID=ton_id_formspree
```

## Structure

- `src/app/layout.tsx` : métadonnées SEO & OpenGraph.
- `src/data/portfolio.ts` : contenu structuré en français, anglais et arabe.
- `src/components/PortfolioApp.tsx` : interface complète (Hero, étude de cas Jawebni, projets filtrables avec visuels, compétences, parcours, formulaire de contact).
- `src/components/JawebniPreview.tsx` : aperçu interactif du chat multilingue Jawebni (FR / Derja / Arabe RTL).
- `public/projects/` : visuels SVG des projets.
- `public/cv/` : CV téléchargeables en français et en anglais.
