# Mes candidatures

[![Tests](https://github.com/AimanMerouania/candidatures-angular/actions/workflows/tests.yml/badge.svg)](https://github.com/AimanMerouania/candidatures-angular/actions/workflows/tests.yml)

Petite application Angular pour suivre ses candidatures : ajouter, filtrer par statut, changer le statut, supprimer.
Les données restent dans le navigateur (`localStorage`), sans serveur ni compte.

![Aperçu avec des données d'exemple](docs/apercu.png)

## Ce que le code montre

- Angular 21, composants autonomes (standalone).
- Signaux (`signal`, `computed`) pour l'état.
- Formulaire réactif avec validation.
- Un service unique pour les données : [`candidatures.store.ts`](src/app/candidatures.store.ts).
- Tests avec Vitest, lancés par GitHub à chaque envoi.

## Lancer le projet

Il faut Node.js 22.12 ou plus récent.

```bash
npm ci
npm start                      # http://localhost:4200
npm test -- --watch=false      # tests
npm run build
```

## Limites

Les candidatures ne sont pas synchronisées entre appareils et disparaissent si l'on vide les données du navigateur.
