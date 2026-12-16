# Rapport d’audit

Projet : `murmures-du-viroin-maquette` · 16/12/2026 19:51:40 · 2 min · 2 page(s) · audit standard ciblé sur /contact,/tarifs (étapes : fichiers, mesures, films)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-195002-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2), films d’ouverture (3), films de transition (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-192151-standard | standard | toutes | toutes | 56 | 20 | 3 | échecs |
| 20261216-194229-standard-partiel | standard | toutes | fichiers, mesures, mouvement, films, bords | 0 | 15 | 1 | INCOMPLET |
| **20261216-195002-standard-cible-partiel** (celle-ci) | standard | /contact,/tarifs | fichiers, mesures, films | 1 | 10 | 1 | échecs |

## Échecs

### élément recouvert (1)

- **élément recouvert** — `/tarifs` — section#debut > div.ouv-tarifs-texte > div.grand-prix.ouv-part > p.grand-prix-unite:nth-of-type(2) « le week-end en basse saison » — par section#debut > div.ouv-tarifs-texte > div.grand-prix.ouv-part > p.grand-prix-chiffre:nth-of-type(1) « 240 € » _(1366×768 normal, 1920×1080 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `tarifs.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/contact` — section#commerces « Tout ce qu’il faut, à deux pas Le détail et les ho » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#saisons « Trois saisons, deux formules Basse saison 240 € le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#demande « Demander vos dates Choisissez vos nuits dans le ca » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#conditions « Les conditions, en clair Paiement Caution Ménage A » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#question « Une question avant de réserver ? Appelez-nous ou é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### retour arrière : changement brusque (2)

- **retour arrière : changement brusque** — `/contact` — à 83 ms (différence 28 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_
- **retour arrière : changement brusque** — `/contact` — à 62 ms (différence 24 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/le-gite` — à 73 ms (différence 24 %) (films/retour-avant-390.png) _(390×844 retour avant)_

## Non lancé

- **film de l'ouverture /contact 390×844** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 38 min de travail pour 55 min de budget, 154 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /contact, /tarifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture /contact (1366×768) : 2670 ms depuis le premier octet
- Ouverture /tarifs (1366×768) : 2644 ms depuis le premier octet
- Ouverture /tarifs (390×844) : 2629 ms depuis le premier octet

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films
```
