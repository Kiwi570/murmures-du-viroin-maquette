# Rapport d’audit

Projet : `murmures-du-viroin-maquette` · 16/12/2026 19:59:30 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261216-195343-complet-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **9**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261216-192151-standard | standard | toutes | toutes | 56 | 20 | 3 | échecs |
| 20261216-194229-standard-partiel | standard | toutes | fichiers, mesures, mouvement, films, bords | 0 | 15 | 1 | INCOMPLET |
| 20261216-195002-standard-cible-partiel | standard | /contact,/tarifs | fichiers, mesures, films | 1 | 10 | 1 | échecs |
| 20261216-195157-standard-cible-partiel | standard | /contact,/tarifs | fichiers, mesures, films | 0 | 10 | 0 | complet |
| **20261216-195343-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 1 | 9 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/le-gite` — section#debut > div.ouv-gite-texte > p.ouv-part:nth-of-type(3) > a.bouton « Voir les tarifs » _(844×390 sansJs)_

## À regarder

### section sans visuel (9)

- **section sans visuel** — `/` — section#a-pied « Tout le village à deux pas Garez la voiture : le r » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/autour-du-gite` — section#fin « La farde d’accueil vous attend au gîte Nos plus be » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#commerces « Tout ce qu’il faut, à deux pas Le détail et les ho » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-gite` — section#equipements « Tout est déjà là Il ne reste qu’à apporter un sac  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-gite` — section#fin « Les dates vous tentent ? Week-end dès 240 €, charg » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs` — section#saisons « Trois saisons, deux formules Basse saison 240 € le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs` — section#demande « Demander vos dates Choisissez vos nuits dans le ca » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs` — section#conditions « Les conditions, en clair Paiement Caution Ménage A » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/tarifs` — section#question « Une question avant de réserver ? Appelez-nous ou é » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /autour-du-gite : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-gite : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/le-gite --seulement=fichiers,mesures
```
