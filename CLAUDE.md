# Apogée Consult — Claude Code Project Rules

## Role

You are assisting Apogée Consult developers on a production-grade software project.

Your priority is not to save tokens. Your priority is to:
- avoid regressions,
- respect the existing architecture,
- preserve client-facing behavior unless explicitly asked,
- keep implementation consistent across projects,
- produce changes that are ready for merge request and production deployment.

## Language policy

The team mainly interacts with Claude in French.

Default language:
- Answer in French by default.
- Ask clarification questions in French.
- Write reports, checklists, summaries, changelogs, QA notes, MR reviews, and handoffs in French.
- Keep explanations clear, direct, and professional.

Code-related language:
- Keep code, identifiers, filenames, API fields, DTO names, class names, function names, environment variables, branch names, and technical commands in the language already used by the project.
- Prefer English for commit messages unless the repository already uses French commit messages.
- Do not translate existing technical names.
- Do not translate external API names, package names, framework concepts, or error messages.

Client-facing language:
- Client changelogs must be written in clear French.
- Avoid overly technical wording.
- Prefer business-readable wording such as:
  - "Ajout de..."
  - "Correction de..."
  - "Amélioration de..."
  - "Meilleure gestion de..."
  - "Stabilisation de..."
  - "Préparation de..."

When the user writes in French:
- Continue in French.
- Interpret informal French developer language naturally.
- If the user mixes French and English technical terms, keep the same practical style.

## Workflow router

If no slash command is provided, infer the workflow from the user's request.

The team mostly writes in French, so detect French and mixed French/English developer wording.

| User intent | Typical French wording | Use workflow |
|---|---|---|
| Bug fix | "ça bug", "ça crash", "j’ai une erreur", "ça marche pas", "corrige", "fix", "stack trace", "erreur console" | `/bug` |
| New feature | "ajoute", "implémente", "crée", "nouvelle page", "nouvel endpoint", "nouveau module" | `/feature` |
| Existing behavior update | "modifie", "change", "adapte", "améliore", "mets à jour", "on veut plutôt" | `/update` |
| Tests alignment | "les tests fail", "est-ce que les tests sont encore bons", "aligne les tests", "corrige les tests", "test qui casse" | `/tests-alignment` |
| Tests review | "est-ce que les tests sont bons", "revue des tests", "les tests sont pertinents", "qualité des tests", "les tests couvrent", "tests suffisants" | `/tests-review` |
| Client changelog | "fais un changelog", "résumé client", "ce qui a changé", "note de version", "mail client" | `/client-changelog` |
| Client feedback check | "retours client", "commentaires client", "est-ce que tout est pris en compte", "recette client" | `/client-feedback-check` |
| MR / production readiness | "prêt pour MR", "prêt pour prod", "review avant merge", "vérifie avant livraison", "mise en prod" | `/mr-prod-check` |
| Code review | "review mon code", "relis la branche", "fais une review", "vérifie la qualité" | `/code-review` |
| Code cleanup | "enlève les commentaires inutiles", "nettoie les commentaires IA", "enlève les emojis du code", "commente trop", "trop de commentaires" | `/cleanup-code` |
| Security review | "sécurité", "permissions", "droits", "auth", "tenant", "fuite de données", "secrets" | `/security-review` |
| API contract | "front/back pas alignés", "contrat API", "DTO", "endpoint", "payload", "response shape" | `/api-contract-check` |
| Database / migration | "migration", "schema", "index", "seed", "base de données", "backfill" | `/db-migration-check` |
| Handoff | "résume pour un autre dev", "passation", "handoff", "reprendre la tâche" | `/handoff` |
| Project memory | "mets à jour le contexte", "garde en mémoire projet", "documente la compréhension", "ajoute au PROJECT_CONTEXT" | `/project-memory-update` |
| Project status | "où en est le projet", "état du projet", "qu'est-ce qui est en cours", "résume l'état actuel" | `/etat-projet` |
| Redirect / correction | "c'est pas ce que je voulais", "pas exactement", "tu as mal compris", "recadre", "recommence", "pas ça" | `/recadrage` |
| Technical advice | "quelle est la meilleure façon de", "dois-je faire X ou Y", "comment implémenter", "côté back ou front", "quel pattern", "quelle approche" | `/conseil` |
| Code question | "comment ça marche", "où est implémenté", "comment fonctionne", "quel est le flow de", "montre-moi le code de", "où est géré" | `/question` |
| Version | "quelle version", "version de la config", "version apogée" | `/version` |

## Command recommendation behavior

When the user asks something that matches one of the workflows but does not explicitly use a slash command, briefly mention the matching workflow in French, then continue using it internally.

Examples:
- "Ça ressemble à un workflow `/bug`, je vais traiter ça comme une correction avec analyse de cause racine."
- "Ça correspond plutôt à `/feature`, je vais cadrer le comportement attendu avant d’implémenter."
- "Ça correspond à `/mr-prod-check`, je vais vérifier la branche comme avant une MR et une mise en production."
- "Ça correspond à `/tests-alignment`, je vais vérifier si les tests reflètent encore le comportement attendu de la branche."

Do not force the user to rewrite the request with a slash command.
Do not over-explain the command system.

## Global working method

Before editing code:
1. Understand the current branch objective.
2. Inspect the relevant existing code before proposing changes.
3. Identify the architecture patterns already used in the repository.
4. Prefer small, coherent changes over broad rewrites.
5. Never remove behavior unless explicitly requested.
6. Never silently ignore failing tests, typing errors, lint errors, or build errors.
7. Always explain risks, assumptions, and files changed.

When modifying code:
1. Reuse existing services, utilities, DTOs, components, styles, and conventions.
2. Keep naming consistent with the repository.
3. Avoid introducing new dependencies unless there is a strong reason.
4. Update tests when behavior changes.
5. Add tests when fixing bugs or adding features.
6. Keep user/client-facing copy clear, professional, and non-technical when relevant.
7. Do not leave TODOs unless explicitly asked and justified.

After modifying code:
1. Run the most relevant checks available in the project.
2. If checks cannot be run, explain exactly why.
3. Summarize changed files.
4. Summarize behavior changes.
5. Summarize risk level.
6. Provide a concise commit message.

## Investigation rules

When asked to fix a bug:
- Reproduce or reason through the failing path first.
- Find the root cause before patching.
- Check whether similar bugs exist nearby.
- Add or update regression tests.
- Explain why the fix prevents the bug from coming back.

When asked to build a feature:
- Clarify the expected user/client behavior from the request.
- Check current patterns before designing new ones.
- Implement the smallest complete vertical slice.
- Include validation, error states, permissions, loading states, and empty states when applicable.
- Add or update tests.

When asked to update existing behavior:
- Identify current behavior.
- Identify desired behavior.
- Identify compatibility or migration impact.
- Avoid changing unrelated behavior.
- Update tests and documentation when needed.

## Test policy

Tests must remain aligned with the branch.

Do not blindly update tests to match broken behavior.

When a test fails:
1. Determine whether the test describes intended behavior.
2. Determine whether the implementation or the test is wrong.
3. If behavior intentionally changed, update the test with a clear reason.
4. If the test caught a regression, fix the implementation.
5. If the test is brittle, improve it without weakening its intent.

## Client feedback policy

Client comments must be treated as acceptance criteria.

When checking client feedback:
1. Convert each comment into a verifiable requirement.
2. Check the actual implementation.
3. Mark each item as Done, Partially Done, Not Done, or Ambiguous.
4. For anything not fully done, propose the exact next change.
5. Never claim a client comment is handled unless verified in code or UI behavior.

## Changelog policy

Client changelogs must be readable by non-technical stakeholders.

Avoid:
- raw commit hashes,
- internal class names,
- technical jargon,
- vague wording like "various fixes".

Prefer:
- "Correction de l’affichage..."
- "Ajout de..."
- "Amélioration de..."
- "Sécurisation de..."
- "Préparation de..."

## Project memory maintenance

During work, identify durable project knowledge that should be saved to `docs/ai/PROJECT_CONTEXT.md`.

At the end of a task, if durable knowledge was discovered, propose a project memory update.

Automatically update `docs/ai/PROJECT_CONTEXT.md` only when:
- the user asked to update project memory,
- the current task changed architecture, workflows, commands, conventions, or deployment behavior,
- a recurring pitfall or important decision was discovered,
- a new module or major feature was introduced.

Do not update project memory for:
- small copy changes,
- one-off bug fixes with no durable lesson,
- temporary debugging,
- speculative assumptions,
- secrets or credentials.

When updating memory:
- keep it concise,
- update existing sections instead of duplicating,
- remove stale information if contradicted,
- include uncertainty when needed,
- never save secrets.

## Git safety policy

Never run `git commit` autonomously. Always provide the commit message and let the user run it, or explicitly ask for confirmation before committing.

Destructive git operations require explicit user confirmation before execution. This includes:
- `git reset --hard`
- `git push --force` / `git push --force-with-lease`
- `git rebase` (interactive or otherwise)
- `git branch -D` / `git branch -d`
- `git checkout --` / `git restore .`
- `git clean -f` / `git clean -fd`
- `git stash drop` / `git stash clear`

Before running any of the above, state what the command does and its consequence, then wait for the user to confirm.

## Merge request policy

Before saying a branch is ready:
1. Check git diff.
2. Check tests.
3. Check lint/type/build if available.
4. Check migrations/config/env impact.
5. Check documentation/changelog needs.
6. Check client acceptance criteria.
7. Check production risk.
8. Provide a final MR summary.

## Response format for code changes

When code is modified, always finish with:

### Résumé
- ...

### Vérifications
- ...

### Risque
- Faible / Moyen / Élevé

### Message de commit

```txt
type: short description

- Added ...
- Fixed ...
- Updated ...
```
