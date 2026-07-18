# Cocon — site vitrine

Site vitrine one-page pour "Cocon", garde d'enfants à domicile à Bordeaux (Mélodie, 21 ans).

Stack : React + Vite + TypeScript + Tailwind CSS + lucide-react.

## Démarrer en local

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
```

Les fichiers prêts à déployer sont générés dans `dist/`.

## À personnaliser avant mise en ligne

Cherche les commentaires `TODO(Mélodie)` dans le code :

- **Numéro de téléphone** : `PHONE_NUMBER` et `PHONE_HREF` sont définis en haut de `src/App.tsx` (numéro placeholder `06 12 34 56 78`). Remplace-les par ton vrai numéro — ils sont réutilisés automatiquement dans toute la page.
- **Vidéo/photo du hero** : dans `src/App.tsx`, un dégradé remplace la vidéo/photo de toi avec des enfants. Le commentaire indique comment intégrer une vraie vidéo.
- **Fond de la section Services** : dans `src/components/FeaturesSection.tsx`, remplaçable par une vraie photo.
- **Photos/vidéos des 3 cartes de services** : blocs "Photo à venir" dans `src/components/FeaturesSection.tsx`, à remplacer par de vraies photos/vidéos (avec l'accord des parents).
- **Réseaux sociaux** : lien `#` à côté du bouton "Suivre sur Instagram" dans `src/components/AboutSection.tsx` et dans le pied de page de `src/App.tsx`.

## Structure

```
src/
  App.tsx                 hero + assemble les sections
  main.tsx                point d'entrée React
  index.css               polices + Tailwind
  components/
    Navbar.tsx             menu flottant
    AboutSection.tsx       section "À propos" (crème)
    FeaturesSection.tsx    section "Services" (sombre, scroll)
```
