# Qika 七卡

Le chinois, une carte après l'autre : une appli pour apprendre et réviser du vocabulaire chinois.

- Les listes HSK 1 à 6 (5 000 mots), à importer en un clic, et tes propres mots
- Révision espacée dans cinq sens, au clavier ou au doigt
- Phrases composées à partir d'une banque de grammaire, à la longueur de ton choix
- Prononciation des mots et des phrases, statistiques, points et série de jours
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

Il faut Docker, nginx, certbot et les deux adresses pointées vers le serveur (« DNS only » chez Cloudflare).
Le certificat vient de Let's Encrypt et se renouvelle seul. Le script choisit un port libre et ne modifie que
son propre fichier nginx. `./deploy.sh --containers` met à jour l'appli sans toucher à nginx.

Avec le proxy Cloudflare activé, place plutôt un certificat d'origine dans `/etc/ssl/cloudflare/`. Son certificat
gratuit ne couvre qu'un niveau de sous-domaine : `./deploy.sh qika.mondomaine.fr qika-app.mondomaine.fr`.

## Développer

| Dossier | Contenu |
|---|---|
| `backend/` | API NestJS, TypeORM, PostgreSQL |
| `frontend/` | Appli React, Vite, React Query |
| `frontend/promo/` | Page de présentation |
| `voice/` | Synthèse vocale, joignable par l'API seulement |
| `docs/` | Maquettes et journal des changements |

```bash
npm test                          # tests unitaires, serveur, interface et voix
npm run test:backend:integration  # tests de l'API, sur une base « chinois_test » à créer
```

En local, la base suit les entités. En production, seules les migrations s'appliquent : après avoir modifié
une entité, lance `npm --prefix backend run migration:generate -- src/modules/database/migrations/NomDuChangement`
avec `DATABASE_URL` pointée sur une base à jour des migrations.

## Licence

[MIT](LICENSE). Les mots viennent de la liste officielle HSK 2012, vérifiée sur [hskhsk.com](https://github.com/glxxyz/hskhsk.com).
La voix est celle de [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M-v1.1-zh) (Apache 2.0), lue par [sherpa-onnx](https://github.com/k2-fsa/sherpa-onnx) (Apache 2.0).
