# Journal des changements IA

Historique des modifications de code réalisées avec Claude sur ce projet.
Mis à jour par les workflows `/bug`, `/feature` et `/update`, puis complété par `/apogee-ship` au moment de livrer.
Nouvelle entrée **en haut** du journal (la plus récente en premier).

Format d'une entrée (garder le titre exactement sous cette forme, type entre crochets) :

```md
## AAAA-MM-JJ — [bug|feature|update] Titre court
- **Branche** : nom-de-la-branche
- **Changement** : résumé en 1-3 phrases, orienté comportement.
- **Fichiers** : liste des fichiers modifiés.
- **Tests** : tests ajoutés / mis à jour / vérifiés (ou "aucun" avec raison).
- **Doc** : doc mise à jour (ou "aucune nécessaire").
- **Sécurité** : ajouté par `/apogee-ship` — défauts corrigés et leurs tests `@nr`, risques restants (ou "audit sans défaut").
```

Une entrée par changement, pas par session. Ne jamais y écrire de secret ni de donnée personnelle.

---

## 2026-12-26 — [update] Page promo : cartes à faire défiler
- **Branche** : feat/mobile-redesign
- **Changement** : les sept cartes défilent au clic, au swipe ou au clavier. Accroche courte « Simple, efficace et open source. », bloc « Ordi et mobile (PWA) » à la place de « Au bon moment ». La page s'affiche aussi en local sur `/promo/`.
- **Fichiers** : `frontend/promo/` (index.html, promo.css, promo.js).
- **Tests** : `src/promo.test.ts` (clic, swipe, geste interrompu, CSP) ; clic, swipe, geste court, geste interrompu et clavier vérifiés dans le navigateur.
- **Doc** : aucune.
- **Sécurité** : audit sans défaut. Script statique sans donnée externe, servi par la même origine, conforme à la CSP.

---

## 2026-12-26 — [feature] Paramètres, HSK 1 à 6, déploiement et page de présentation
- **Branche** : feat/mobile-redesign
- **Changement** : page Paramètres (prénom, langue français ou anglais, thème clair, sombre ou système), prénom et niveau affichés en bas de la barre latérale. Menus déroulants dessinés pour l'appli (liste ancrée sur ordinateur, panneau du bas sur téléphone). Listes HSK 1 à 6 complètes (5 001 entrées, version 2.0), avec formes traditionnelles. Page de présentation, images de production et `deploy.sh`. Dépendances à jour, Node 24, dépendances inutilisées retirées. Le démarrage local n'efface plus jamais de données : il vidait mots et révisions dès qu'une catégorie personnalisée existait.
- **Fichiers** : `frontend/src/` (Select, SettingsPage, i18n, store/settings), `frontend/promo/`, `frontend/nginx.conf.template`, `backend/src/` (auth, users, categories, vocabulary, chinese-dictionary/hsk, database, scripts/seed), `docker-compose*.yml`, `deploy.sh`, `README.md`.
- **Tests** : `Select`, `App` (langue, thème, prénom), `hsk.spec` (listes complètes), `config.spec`, et tests d'intégration sur une base séparée obligatoire. Pile de production démarrée et parcourue en local.
- **Doc** : README réécrit, `PROJECT_CONTEXT.md` complété.
- **Sécurité** : corrigés avec tests `@nr` : empreinte du mot de passe non chargée par défaut, secret JWT sans valeur de repli, jeton d'un compte supprimé refusé, catégories et mots cloisonnés par compte, connexions limitées par compte et par adresse, champs bornés. La connexion ignore désormais la casse de l'email, comme l'inscription. Aussi : ports locaux sur 127.0.0.1, Swagger et CORS coupés en production, seed refusé en production. Restent : pas de changement ni d'oubli de mot de passe, l'inscription révèle si un email est déjà utilisé, une alerte `npm audit` haute limitée aux tests (parse5 via jsdom).

---

## 2026-12-26 — [feature] Qika : nom, logo et design complet
- **Branche** : feat/mobile-redesign
- **Changement** : l'application s'appelle Qika (七卡). Nouveau logo, icônes et manifeste d'installation. Design minimaliste clair et sombre : barre latérale et fiche de mot à droite sur ordinateur, onglets en bas et panneaux glissants sur téléphone, révision au clavier, recherche instantanée, états de chargement, états vides et messages de confirmation. L'accueil et le tableau de bord ne font plus qu'un ; nouvelle page Compte.
- **Fichiers** : `frontend/src/` (index.css, App, components, hooks, pages, store/toast, utils/format), `frontend/public/`, `frontend/index.html`, `docs/design/qika-maquettes.pdf`.
- **Tests** : `App`, `LoginPage`, `ReviewPage`, `WordPages`, `CategoriesPage`, `api`, `useIsMobile`. Centrage, débordement et zones tactiles mesurés dans le navigateur en 1440 × 900, 1280 × 720, 375 × 812 et 375 × 667.
- **Doc** : maquettes dans `docs/design/`.
- **Sécurité** : couvert par l'audit complet de la branche, voir l'entrée « Paramètres, HSK 1 à 6, déploiement ».

---

## 2026-12-26 — [feature] Écrans fonctionnels sans habillage
- **Branche** : feat/mobile-redesign
- **Changement** : casino et ancienne interface retirés, puis tous les écrans reconstruits en HTML brut : connexion/inscription, accueil, tableau de bord, révision, dictionnaire, ajout et modification d'un mot, catégories, statistiques. Corrigé au passage : modification d'un mot refusée par l'API, ancien jeton encore envoyé après un changement de compte, liste de mots coupée à 200 (plafond porté à 2000), série de jours jamais démarrée.
- **Fichiers** : `frontend/src/` (App, pages, components, hooks, services, types, index.css), `backend/src/modules/` (casino supprimé ; auth, users, stats, review, vocabulary), `backend/src/scripts/seed.ts`.
- **Tests** : `App`, `LoginPage`, `ReviewPage`, `WordPages`, `api` côté front ; `review.service`, `stats.service`, `vocabulary.service` côté back. Parcours complet vérifié dans le navigateur en 375 px.
- **Doc** : aucune autre nécessaire.
- **Sécurité** : couvert par l'audit complet de la branche, voir l'entrée « Paramètres, HSK 1 à 6, déploiement ».
