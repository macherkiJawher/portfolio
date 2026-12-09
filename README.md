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

## Assistant IA

Le chatbot utilise une fonction serverless Vercel et l'API Gemini. La clé reste côté serveur :

- Dans Vercel, ajoutez `GEMINI_API_KEY` dans **Settings → Environment Variables** pour les environnements souhaités.
- `GEMINI_MODEL` est facultatif et vaut `gemini-3.5-flash-lite` par défaut.
- En local, copiez `.env.example` vers `.env.local`, ajoutez votre clé Gemini, puis lancez `npx vercel dev`. `npm run dev` démarre uniquement le frontend Vite et ne fournit pas la route `/api/chat`.

Les questions et un extrait des informations publiques du portfolio/CV sont transmis à Google Gemini pour générer les réponses. Évitez de saisir des informations sensibles. Ne publiez jamais la clé Gemini dans le frontend ou dans le dépôt.

## Déploiement

- **Vercel** : importez le dépôt, utilisez `npm run build` comme commande de build et `dist` comme dossier de sortie. Vite et la fonction `api/chat.ts` sont déployés ensemble.
- **Netlify** : le site statique peut être déployé avec `npm run build` et `dist`, mais la fonction de chat Vercel n'y sera pas disponible sans adaptation.

Les informations éditables (profil, expériences, projets, compétences et formation) sont centralisées dans `src/data/portfolio.ts`. Le contenu est actuellement en français et est structuré pour faciliter l'ajout ultérieur d'une traduction.
