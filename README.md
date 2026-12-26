# Qika 七卡

Le chinois, une carte après l'autre : une appli pour apprendre et réviser du vocabulaire chinois.

- Les listes HSK 1 à 6 (5 000 mots), à importer en un clic, et tes propres mots
- Révision espacée dans cinq sens, au clavier ou au doigt
- Prononciation, statistiques, points et série de jours
- Interface en français ou en anglais, thème clair ou sombre, pensée pour le téléphone

## Démarrer

Il faut Docker. À la racine, copie `.env.example` en `.env` et remplis ses trois variables :
`JWT_SECRET`, `DEFAULT_USER_EMAIL` et `DEFAULT_USER_PASSWORD` (le compte créé en local). Puis :

```bash
./start.sh
```

L'appli est sur http://localhost:5173 et la documentation de l'API sur http://localhost:3000/docs.
`./stop.sh` arrête tout, sans toucher aux données.

## Déployer

Sur le serveur, dans un clone du dépôt :

```bash
./deploy.sh qika.mondomaine.fr
```

La page de présentation est servie sur `qika.mondomaine.fr` et l'appli sur `app.qika.mondomaine.fr`.
Pour mettre à jour : `git pull`, puis `./deploy.sh`. Le script crée les secrets, sauvegarde la base,
applique les migrations et configure nginx.

Il faut Docker, nginx, les deux adresses pointées vers le serveur et un certificat d'origine Cloudflare
qui les couvre. Le certificat gratuit de Cloudflare côté visiteur ne couvre qu'un niveau de sous-domaine :
si `app.qika.mondomaine.fr` n'est pas pris en charge, donne une autre adresse à l'appli avec
`./deploy.sh qika.mondomaine.fr qika-app.mondomaine.fr`.

## Développer

| Dossier | Contenu |
|---|---|
| `backend/` | API NestJS, TypeORM, PostgreSQL |
| `frontend/` | Appli React, Vite, React Query |
| `frontend/promo/` | Page de présentation |
| `docs/` | Maquettes et journal des changements |

```bash
npm test                          # tests unitaires, serveur et interface
npm run test:backend:integration  # tests de l'API, sur une base « chinois_test » à créer
```

En local, la base suit les entités. En production, seules les migrations s'appliquent : après avoir modifié
une entité, lance `npm --prefix backend run migration:generate -- src/modules/database/migrations/NomDuChangement`
avec `DATABASE_URL` pointée sur une base à jour des migrations.
