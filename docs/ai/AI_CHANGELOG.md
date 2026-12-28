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

## 2026-12-28 — [update] Réglages d'outils locaux hors du dépôt
- **Branche** : main, feat/mobile-redesign, feat/vocabulary
- **Changement** : les réglages d'outils locaux sont ignorés par git et retirés de l'historique. Les identifiants de commit changent : une ancienne copie du dépôt doit être reclonée.
- **Fichiers** : `.gitignore`.
- **Tests** : aucun changement de code.
- **Sécurité** : audit complet le 2026-12-28, aucun défaut. Aucun secret ni adresse de serveur trouvé dans l'historique.

---

## 2026-12-28 — [update] Lecture automatique de la réponse, avec un réglage
- **Branche** : main
- **Changement** : quand la réponse est en chinois, elle est lue dès qu'on la révèle ; « Lire la réponse à voix haute » dans les paramètres permet de le couper (activé par défaut). Un son que l'iPhone refuse de lancer seul, comme la question de la première carte, part à l'appui suivant.
- **Fichiers** : `frontend/src/components/ReviewCard.tsx`, `frontend/src/services/speech.ts`, `frontend/src/store/settings.ts`, `frontend/src/pages/SettingsPage.tsx`, `frontend/src/i18n/en.ts`.
- **Tests** : `ReviewPage.test.tsx` (le silence à la révélation, voulu au départ, dépend maintenant du réglage), `speech.test.ts` (son refusé puis joué à l'appui, oublié si la carte change). Vérifié dans Safari sur iPhone simulé.
- **Doc** : `PROJECT_CONTEXT.md`.
- **Sécurité** : audit complet le 2026-12-28, aucun défaut. Interface seulement : aucune route, donnée ni dépendance nouvelle.

---

## 2026-12-28 — [bug] Son sur iPhone : la voix vient du serveur
- **Branche** : main
- **Changement** : la voix intégrée de Safari restait muette sur iPhone. Les mots et les phrases sont maintenant lus par un service vocal du serveur et joués comme un fichier audio, chargé avant l'appui (carte en cours et deux suivantes). Le bouton pulse tant que le son n'est pas prêt. La voix de l'appareil sert de secours.
- **Fichiers** : `voice/`, `backend/src/modules/speech/`, `backend/src/app.module.ts`, `frontend/src/services/speech.ts`, `frontend/src/components/`, `frontend/src/pages/ReviewPage.tsx`, `frontend/security-headers.conf`, `docker-compose.yml`, `docker-compose.prod.yml`, `deploy.sh`, `package.json`.
- **Tests** : `voice/*.test.js` (file d'attente, mémoire, tailles, panne), `app.e2e-spec.ts` (sans compte, textes refusés, limite de débit, voix en panne), `speech.test.ts` (lecture dans l'appui, dernier texte demandé, attente, secours). Lecture contrôlée dans Safari sur iPhone simulé avec la CSP de production.
- **Doc** : README, `PROJECT_CONTEXT.md`.
- **Sécurité** : audit complet le 2026-12-28. Un défaut corrigé avant livraison : une panne de la voix aurait été gardée un mois en cache par le téléphone (test `@nr` sur `Cache-Control`). Service vocal sans port publié, sur un réseau interne, sans droits, limité en mémoire et en processeur ; accès réservé aux comptes, texte chinois de 60 caractères au plus, 60 demandes par minute (tests `@nr`). Restent des alertes modérées de `npm audit` : typeorm côté serveur (déjà connues) et outils de test.

---

## 2026-12-27 — [update] Licence MIT et dépôt public
- **Branche** : feat/mobile-redesign, fusionnée dans main
- **Changement** : ajout de la licence MIT avant l'ouverture du dépôt.
- **Fichiers** : `LICENSE`, `README.md`, `backend/package.json`.
- **Tests** : aucun changement de code.
- **Doc** : README.
- **Sécurité** : tout l'historique git contrôlé le 2026-12-27 (fichiers, emails, adresses IP, clés, mots de passe) : aucun secret réel, seulement d'anciennes valeurs de développement, refusées en production.

---

## 2026-12-27 — [update] Page promo : phrases et lien GitHub
- **Branche** : feat/mobile-redesign
- **Changement** : nouveau bloc « Des mots aux phrases », lien vers le dépôt GitHub dans l'en-tête et sur « open source ». La page est revalidée à chaque visite, pour ne pas mélanger une nouvelle page et un ancien style.
- **Fichiers** : `frontend/promo/`, `frontend/nginx.conf.template`, `README.md`.
- **Tests** : `promo.test.ts` (liens, aucun script ni style en ligne).
- **Doc** : README.
- **Sécurité** : audit complet le 2026-12-27, aucun défaut. En-têtes de sécurité conservés sur la page promo avec la consigne de cache.

---

## 2026-12-27 — [feature] Révision par phrases et son sur téléphone
- **Branche** : feat/mobile-redesign
- **Changement** : la révision propose « Mots » ou « Phrases ». Les phrases sont composées à partir d'une banque de grammaire, avec un curseur de 4 à 20 caractères et le filtre HSK ; une phrase ratée revient en fin de session, sans effet sur les révisions. La réponse n'est plus lue à voix haute quand on la révèle. Son : voix chinoise choisie explicitement, délai après une interruption, mode silencieux de l'iPhone pris en compte, message quand aucune voix n'est disponible.
- **Fichiers** : `frontend/src/sentences/`, `components/` (ReviewCard, SentenceSession, PronunciationButton, controls), `pages/ReviewPage.tsx`, `services/speech.ts`, `store/settings.ts`, `i18n/en.ts`, `index.css`.
- **Tests** : `generate.test.ts` (longueur, niveau, accords, particules), `speech.test.ts` et `ReviewPage.test.tsx`, dont `@nr` sur le son. 83 000 phrases contrôlées par script. Son vérifié dans Safari sur simulateur iOS 26 ; le mode silencieux reste à confirmer sur un vrai téléphone.
- **Doc** : `PROJECT_CONTEXT.md`.
- **Sécurité** : audit complet le 2026-12-27, aucun défaut. Aucun endpoint ni donnée envoyée ; textes affichés par React, sans HTML brut ; longueur relue de `localStorage` bornée.

---

## 2026-12-27 — [update] Déploiement sur un serveur partagé
- **Branche** : feat/mobile-redesign
- **Changement** : `deploy.sh` choisit un port libre, obtient un certificat Let's Encrypt quand il n'y a pas de certificat d'origine Cloudflare, règle le nombre de proxys en conséquence et construit les images l'une après l'autre. Option `--containers` pour ne toucher ni à nginx ni aux droits administrateur.
- **Fichiers** : `deploy.sh`, `README.md`, `docs/ai/PROJECT_CONTEXT.md`.
- **Tests** : script joué sur un faux serveur (ports occupés, second passage, aucune commande root), puis `--containers` sur le serveur réel. Mise en ligne complète le 2026-12-27 : certificat, redirections, en-têtes, limite de connexion avec `X-Forwarded-For` falsifié (429 au 21e essai), autres sites du serveur inchangés.
- **Doc** : README, section déploiement.
- **Sécurité** : audit complet le 2026-12-27, aucun défaut. Port publié sur 127.0.0.1 seulement, `.env` créé en mode 600. Reste : 3 vulnérabilités modérées dans les dépendances du serveur, déjà présentes.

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
