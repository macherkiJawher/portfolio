# Portfolio — Jawher Macherki

Portfolio personnel monopage développé avec React 18, TypeScript, Vite et Tailwind CSS.

## Démarrage

```bash
npm install
npm run dev
```

## Production

```bash
npm run build
npm run preview
```

Les fichiers de production sont générés dans `dist/`.

## CV

Copiez le PDF dans `public/CV_JawherMacherki.pdf`. Les boutons de téléchargement et d'aperçu utiliseront ce fichier.

## Déploiement

- **Vercel** : importez le dépôt, utilisez `npm run build` comme commande de build et `dist` comme dossier de sortie. Vite est détecté automatiquement.
- **Netlify** : créez un nouveau site depuis le dépôt, définissez la commande `npm run build` et le dossier de publication `dist`.

Les informations éditables (profil, expériences, projets, compétences et formation) sont centralisées dans `src/data/portfolio.ts`. Le contenu est actuellement en français et est structuré pour faciliter l'ajout ultérieur d'une traduction.
