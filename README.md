# Les Murmures du Viroin · maquette

Maquette du site du gîte Les Murmures du Viroin (Treignes, Belgique), version 1.
Adresse prévue : https://murmures-du-viroin-maquette.vercel.app

Direction « La roue de l'année » : blanc lin, vert Viroin, brique de la maison ; Petrona (titres) et Nunito Sans (texte),
deux polices libres (SIL Open Font License), hébergées avec le site.

## Pages

- Accueil : l'ouverture sur le verger et le vieux pont, la maison, **la roue de l'année** (le moment : douze vraies photos,
  la saison, le prix du week-end et ce qui se passe autour, mois par mois), pour qui, à pied du gîte, les hôtes, l'appel final.
- Le gîte : rez-de-chaussée, étage, dehors, équipements, galerie.
- Tarifs et réservation : saisons, formules, suppléments, calendrier (démonstration), demande de séjour en trois étapes avec
  estimation, conditions.
- Autour du gîte : 22 lieux filtrables par envie et par distance (filtres gardés dans l'adresse), le train à vapeur, le terroir.
- Contact : adresse, plan de situation dessiné, formulaire de question, commerces à deux pas.
- 404.

Pages du site actuel non reprises en v1 (possibles en v2) : Nos atouts et ses six pages (familles, cyclistes, randonneurs,
pêcheurs, animaux, écologie ; leur contenu est résumé dans « Pour qui » sur l'accueil), Infos pratiques, Équipement détaillé,
Règlement complet, FAQ, Galerie photos complète (25 photos), et les versions anglaise et néerlandaise.

## Commandes

- `node outils/generer.mjs` : régénère les pages depuis `donnees/` et `source/` (ne jamais modifier les .html à la main).
- `node _biblio/images/partage.mjs` : images de partage (avec la bibliothèque des maquettes).
- `node _audit/audit.mjs` : audit standard ; `--complet` pour la version finale.

## Images

Toutes les images sont de vraies photos du site actuel du client. Aucune illustration générée.

## Ce que le client doit fournir (à compléter)

**Mentions et légal**
- Mentions légales : nom de l'exploitant, adresse, numéro d'entreprise (BCE) ou statut, contact. À compléter.
- Politique de confidentialité (formulaires de contact et de demande de séjour, RGPD). À compléter.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 16 décembre 2026 sur les documents légaux de Vercel). À confirmer à la mise en ligne.
- Numéro d'agrément ou de classement Gîtes de Wallonie (trois épis), si le client veut l'afficher. À compléter.

**Retiré ou remplacé par une phrase d'attente, faute d'information**
- Prix du week-end en moyenne saison : « Sur demande » (accueil, roue de l'année ; Tarifs). Le tableau « Tarifs 2027 » du site actuel n'est pas lisible en texte : merci de fournir les prix (week-end et semaine, par saison).
- Prix à la semaine (haute saison) : non affichés, « le prix exact vous est confirmé ».
- Disponibilités : le calendrier de la page Tarifs est une démonstration (nuits « réservé » d'exemple). À brancher sur le vrai calendrier ou l'outil de réservation du gîte.
- Noms des hôtes : la section « Une famille installée dans la vallée » ne les donne pas. À fournir si le client le souhaite.
- Photos : il n'y a pas de belle photo de la façade de la maison (la carte « À vélo » montre une maison de brique avec des cyclistes : à confirmer que c'est le gîte) ; les photos des chambres et de la salle de bain sont un peu floues. Merci de fournir, si possible : la façade côté rue et côté jardin, chaque chambre en lumière du jour, la salle de bain, le garage, l'escalier du verger jusqu'à l'eau.
- Légendes de la galerie : les 25 photos de la galerie actuelle n'ont aucune légende ; les mois de la roue ont reçu une légende descriptive (« Perce-neige au bord du chemin »), à vérifier.

**Incohérences du site actuel, à trancher par le client**
- Linge : 15 € le set de lit et 10 € par personne pour le bain (page Tarifs), contre 10 € et 5 € par personne (Règlement). La maquette reprend la page Tarifs.
- Capacité : « jusqu'à 8 personnes » (FAQ) contre « 8 couchages + 1 lit bébé, soit 9 personnes maximum » (Règlement). La maquette dit 9 personnes au plus.
- Répartition des couchages (accueil, « Où chacun dort ») : 2 dans la chambre 1, 4 dans la chambre familiale (deux lits de 90 et le superposé), 2 sur le canapé convertible du salon, plus le lit bébé. Déduite des 8 couchages annoncés : à confirmer par le client.
- Permis de pêche : à la supérette du village (page Pêcheurs) ou à l'ASBL La Treignoise (page Loisirs). La maquette dit « au village ».
- Parc naturel Viroin-Hermeton (plusieurs pages) contre « Parc national de l'Entre-Sambre-et-Meuse » (FAQ). La maquette dit parc naturel Viroin-Hermeton.
- Distances : « 15 ou 20 minutes » selon les versions du texte d'accueil.

## À la mise en ligne définitive

- Retirer : la consigne noindex (gabarit `source/gabarits/commun.mjs` et `vercel.json`), le calendrier de démonstration, les formulaires simulés, les mentions « à compléter » du pied de page.
- Brancher : le vrai calendrier des disponibilités et l'envoi des formulaires.
