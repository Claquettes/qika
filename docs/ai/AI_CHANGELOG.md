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

## 2026-12-26 — [feature] Écrans fonctionnels sans habillage
- **Branche** : feat/mobile-redesign
- **Changement** : casino et ancienne interface retirés, puis tous les écrans reconstruits en HTML brut : connexion/inscription, accueil, tableau de bord, révision, dictionnaire, ajout et modification d'un mot, catégories, statistiques. Corrigé au passage : modification d'un mot refusée par l'API, ancien jeton encore envoyé après un changement de compte, liste de mots coupée à 200 (plafond porté à 2000), série de jours jamais démarrée.
- **Fichiers** : `frontend/src/` (App, pages, components, hooks, services, types, index.css), `backend/src/modules/` (casino supprimé ; auth, users, stats, review, vocabulary), `backend/src/scripts/seed.ts`.
- **Tests** : `App`, `LoginPage`, `ReviewPage`, `WordPages`, `api` côté front ; `review.service`, `stats.service`, `vocabulary.service` côté back. Parcours complet vérifié dans le navigateur en 375 px.
- **Doc** : aucune autre nécessaire.
