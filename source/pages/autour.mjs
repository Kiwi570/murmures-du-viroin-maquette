/* Autour du gîte : ouverture « grand titre puis bandeau », les lieux filtrables par distance et par envie (filtres gardés
   dans l'adresse), le train à vapeur (sa vapeur), le terroir, une bande de fin. Distances telles que le site du client les donne. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'autour', fichier: 'autour-du-gite', imagePartage: 'autour-ouverture-1280.webp' };

const ENVIES = { nature: 'Nature', musees: 'Musées et villages', sport: 'Sport et plein air', terroir: 'Terroir' };
const RAYONS = { pied: 'À pied', r15: '15 min et moins', r35: 'Jusqu’à 35 min' };
const GROUPES = { pied: 'Depuis la porte du gîte', r15: 'À 15 minutes et moins', r35: 'De 20 à 35 minutes' };
/* Pictogramme de chaque envie (cartes sans photo). */
const ICONES = {
  nature: '<path d="M6 18C6 10 11 5 19 5c0 8-5 13-13 13z"/><path d="M6 18l8-8"/>',
  musees: '<path d="M3 9l9-5 9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>',
  sport: '<path d="M3 19l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="5" r="2"/>',
  terroir: '<path d="M12 21V8M12 8c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5zm0 6c-3 0-5-2-5-5 3 0 5 2 5 5zm0 0c3 0 5-2 5-5-3 0-5 2-5 5z"/>',
};

/* rayon : pied (moins de 3 km), r15 (15 min et moins), r35 (jusqu'à 35 min). */
const LIEUX = [
  { nom: 'Réserve naturelle du Moessia', d: '100 m', r: 'pied', e: 'nature', t: 'Une pelouse calcicole à deux pas du gîte : orchidées, papillons et lézards au soleil.' },
  { nom: 'Les musées de Treignes', d: 'Dans le village', r: 'pied', e: 'musees', photo: 'au-ecomusee', t: 'Écomusée du Viroin dans la ferme-château, Musée du Malgré-Tout (préhistoire), Espace Arthur Masson et École d’autrefois.' },
  { nom: 'La villa gallo-romaine', d: '300 m du centre', r: 'pied', e: 'musees', t: 'Fondations, chauffage et bains, en accès libre avec panneaux.' },
  { nom: 'Le parcours découverte de Treignes', d: '3 km', r: 'pied', e: 'musees', photo: 'au-ecole', t: 'Une boucle dans et autour du village, au départ de l’Espace Arthur Masson, avec 11 panneaux. La carte est au gîte.' },
  { nom: 'Randonnée', d: 'Depuis le gîte', r: 'pied', e: 'sport', photo: 'au-pelouses', t: '37 boucles de 4 à 15 km au départ des 8 villages, 250 km balisés, et une quinzaine de parcours de marche nordique.' },
  { nom: 'VTT et vélo', d: 'Devant la porte', r: 'pied', e: 'sport', photo: 'au-vtt', t: '365 km balisés sur cinq communes. Deux circuits VTT passent devant le gîte, la Ronde du Viroin fait plus de 50 km.' },
  { nom: 'Kayak sur le Viroin', d: 'Arrivée au pont', r: 'pied', e: 'sport', photo: 'au-kayak', t: 'Descente de 7, 13 ou 20 km selon le village de départ. Venez avec votre kayak : il n’y a plus de location.' },
  { nom: 'Jardins d’Ô et petit train', d: '10 min', r: 'r15', e: 'nature', t: 'À Nismes : jeux d’eau en accès libre, barques sur les canaux, et le petit train jusqu’au Fondry des Chiens.' },
  { nom: 'Le Fondry des Chiens', d: '10 min', r: 'r15', e: 'nature', photo: 'au-fondry', t: 'Un petit canyon de calcaire aux rochers étranges, unique en Belgique, et sa pelouse fleurie au printemps.' },
  { nom: 'La Montagne-aux-Buis', d: 'Entre Nismes et Dourbes', r: 'r15', e: 'nature', photo: 'au-montagne', t: 'Le buis et une flore aux teintes méditerranéennes, la croix de la Roche-à-Lomme et la vue sur la vallée.' },
  { nom: 'Escalade', d: '10 min', r: 'r15', e: 'sport', t: 'Falaise à Dourbes, salle à Doische (Altitudesport).' },
  { nom: 'Karting des Fagnes', d: '10 min', r: 'r15', e: 'sport', t: 'À Mariembourg, l’un des plus longs circuits d’Europe.' },
  { nom: 'Grottes de Neptune', d: '15 min', r: 'r15', e: 'musees', t: 'À Petigny : une partie de la visite se fait en barque, quand le niveau d’eau le permet.' },
  { nom: 'Givet, citadelle et Meuse', d: '15 min', r: 'r15', e: 'musees', photo: 'au-meuse', t: 'Citadelle avec audioguide, croisière sur la Meuse, petits bateaux électriques et le centre aqualudique Rivéa.' },
  { nom: 'Agimont Adventure', d: '15 min', r: 'r15', e: 'sport', photo: 'au-accro', t: 'Paintball, airsoft et accrobranche.' },
  { nom: 'Haybes et les ardoisières', d: '20 min', r: 'r35', e: 'nature', photo: 'au-foret', t: 'Dans un méandre de la Meuse, un circuit de 6 km sur les anciennes mines d’ardoise (descriptif au gîte).' },
  { nom: 'Le bunker de Brûly-de-Pesche', d: '20 min', r: 'r35', e: 'musees', t: 'Le bunker où Hitler séjourna en juin 1940, et une exposition sur la guerre et la Résistance.' },
  { nom: 'Terraltitude', d: '20 min', r: 'r35', e: 'sport', t: 'À Fumay : accrobranche, tyrolienne et saut à l’élastique.' },
  { nom: 'L’étang de Virelles', d: '30 min', r: 'r35', e: 'nature', photo: 'au-virelles', t: 'Les oiseaux depuis les miradors et les cabanes, l’Aquascope ouvert toute l’année, et des balades en canoë sur réservation.' },
  { nom: 'Rocroi', d: '30 min', r: 'r35', e: 'musees', t: 'La cité en étoile de Vauban : fortifications en accès libre et musée des deux batailles.' },
  { nom: 'Lacs de l’Eau d’Heure', d: '30 min', r: 'r35', e: 'sport', t: 'Baignade, Natura Parc, accrobranche et tyrolienne.' },
  { nom: 'Dinant', d: '35 min', r: 'r35', e: 'musees', t: 'La citadelle, une croisière sur la Meuse et de nombreux musées.' },
];

const TERROIR = [
  ['Les Jardins des Hérutis', 'Olloy-sur-Viroin, 6 km', 'Fruits, légumes et plants bio, épicerie bio'],
  ['Le Maz’Pain', 'Mazée, 2,5 km', 'Boulangerie artisanale bio, pain au levain'],
  ['Escavir', 'Olloy-sur-Viroin', 'Escavèche, terrines de saumon, truite fumée'],
  ['Ferme de Saint-Roch', 'Nismes, 11 km', 'Produits laitiers de chèvre et de vache'],
  ['Ferme du Crestia', 'Doische, 10 min', 'Bœuf, porc, veau, agneau, desserts et glaces'],
  ['Ferme Champignol', 'Surice', 'Légumes et fromages, à la ferme et au marché'],
  ['Brasserie des Eaux Vives', 'Romerée, 7 km', 'Dame Bibiche et Monsieur Mouche, ouverte le week-end'],
  ['Brasserie des Fagnes', 'Mariembourg', 'La Super des Fagnes, restaurant et petit musée'],
  ['Brasserie de Franchimont', 'Philippeville', 'Les Chinelles et la Trignolette, visites et dégustation'],
];

const T = {
  sur: 'Autour du gîte · parc naturel Viroin-Hermeton',
  titre: 'Tout ce qui est à portée',
  texte: 'Les distances viennent de nos propres trajets depuis le gîte. Choisissez un rayon, une envie, et partez.',
  info: '37 boucles de randonnée · 4 musées dans le village · le train à vapeur d’avril à octobre',
  action: 'Choisir une envie',
  filtres: 'Filtrer les lieux', toutes: 'Toutes les envies', tous: 'Toutes les distances', aucun: 'Aucun lieu pour ce choix : élargissez le rayon.',
  train: { titre: 'Le train à vapeur passe par Treignes', texte: 'D’avril à octobre, le Chemin de fer à vapeur des 3 vallées relie Treignes à Mariembourg, avec un arrêt dans chaque village. Les horaires sont sur son site.', alt: 'Le train à vapeur dans la vallée du Viroin' },
  terroir: { titre: 'Le terroir, de la ferme à la brasserie', texte: 'Le marché du terroir et de l’artisanat se tient à Nismes les 1er et 3e samedis du mois, le matin.' },
  fin: { titre: 'La farde d’accueil vous attend au gîte', texte: 'Nos plus belles promenades, les cartes, les adresses des réparateurs de vélos et de nos producteurs préférés.', action: 'Demander vos dates' },
};

export default (c) => html`
<section class="ouv-page ouv-autour" id="debut">
  <div class="conteneur ouv-autour-texte">
    <p class="ouv-surtitre ouv-part">${T.sur}</p>
    <h1 data-anime="gsap">${T.titre}</h1>
    <div class="ouv-autour-bas ouv-part">
      <p class="masque-ecran-bas">${T.texte}</p>
      <p><a class="bouton" href="#lieux" data-action-principale data-sans-transition>${T.action}</a></p>
      <p class="ouv-info" data-info-cle>${T.info}</p>
    </div>
  </div>
  ${c.media({ nom: 'autour-ouverture', alt: 'La vallée du Viroin vue des hauteurs d’Olloy, le village dans les forêts', priorite: true, classe: 'ouv-autour-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<section class="lieux conteneur" id="lieux">
  <div class="lieux-tete">
    <h2 data-anime="lignes">${'Nature, musées, sport'}</h2>
    <div class="filtres" role="group" aria-label="${T.filtres}" data-filtres>
      <div class="filtres-rangee"><button type="button" class="filtre" data-filtre-envie="" aria-pressed="true">${T.toutes}</button>${Object.entries(ENVIES).map(([k, v]) => html`<button type="button" class="filtre" data-filtre-envie="${k}" aria-pressed="false">${v}</button>`)}</div>
      <div class="filtres-rangee"><button type="button" class="filtre" data-filtre-rayon="" aria-pressed="true">${T.tous}</button>${Object.entries(RAYONS).map(([k, v]) => html`<button type="button" class="filtre" data-filtre-rayon="${k}" aria-pressed="false">${v}</button>`)}</div>
    </div>
  </div>
  <div class="lieux-corps" data-lieux>
    <span class="sentier" data-effet="sentier" aria-hidden="true"></span>
    ${Object.entries(GROUPES).map(([r, titre]) => html`<div class="lieux-groupe" data-groupe="${r}">
      <h3 class="lieux-groupe-titre"><span class="lg-point" aria-hidden="true"></span>${titre}</h3>
      <ul class="lieux-liste">
      ${LIEUX.filter((l) => l.r === r).map((l) => html`<li class="lieu${l.photo ? ' lieu--photo' : ' lieu--texte'}" data-envie="${l.e}" data-rayon="${l.r}">
        ${l.photo ? c.media({ nom: l.photo, alt: '', classe: 'lieu-media', sizes: '(max-width: 760px) 40vw, 30vw' }) : ''}
        <div class="lieu-corps">
          <p class="lieu-d">${l.d}</p>
          <h4>${l.nom}</h4>
          <p class="lieu-t">${l.t}</p>
          <p class="lieu-e"><svg class="lieu-ico" viewBox="0 0 24 24" aria-hidden="true">${brut(ICONES[l.e])}</svg>${ENVIES[l.e]}</p>
        </div>
      </li>`)}
      </ul>
    </div>`)}
    <p class="lieux-vide" data-lieux-vide hidden>${T.aucun}</p>
  </div>
</section>

<section class="train fond-vert" id="train">
  <div class="conteneur train-grille">
    ${c.media({ nom: 'au-train', alt: T.train.alt, classe: 'train-media', sizes: '(max-width: 760px) 90vw, 50vw', attrs: 'data-fx="zoom"' })}
    <div>
      <svg class="loco" viewBox="0 0 120 70" aria-hidden="true" data-effet="vapeur"><circle class="vapeur-b" cx="30" cy="14" r="7"/><circle class="vapeur-b" cx="30" cy="14" r="7"/><circle class="vapeur-b" cx="30" cy="14" r="7"/><path d="M22 24h16v12H22zM14 36h70v18H14zM84 26h22v28H84zM8 54h104"/><circle cx="30" cy="58" r="8"/><circle cx="56" cy="58" r="8"/><circle cx="94" cy="58" r="8"/></svg>
      <h2 data-anime="lignes">${T.train.titre}</h2>
      <p data-anime>${T.train.texte}</p>
    </div>
  </div>
</section>

<section class="terroir conteneur" id="terroir">
  <div class="terroir-tete">
    <h2 data-anime="lignes">${T.terroir.titre}</h2>
    <p data-anime>${T.terroir.texte}</p>
  </div>
  <div class="terroir-grille">
    <div class="terroir-photos">
      ${c.media({ nom: 'au-terroir', alt: 'Fruits et légumes d’une épicerie bio de la région', classe: 'terroir-p1', sizes: '(max-width: 760px) 90vw, 30vw', attrs: 'data-anime="rideau"' })}
      ${c.media({ nom: 'au-biere', alt: 'Un verre de bière des Fagnes', classe: 'terroir-p2', sizes: '(max-width: 760px) 45vw, 15vw', attrs: 'data-anime="rideau"' })}
    </div>
    <ul class="terroir-liste" data-anime="cascade">${TERROIR.map(([n, o, q]) => html`<li><h3>${n}</h3><p class="terroir-ou">${o}</p><p>${q}</p></li>`)}</ul>
  </div>
</section>

<section class="bande-fin conteneur" id="fin">
  ${c.media({ nom: 'fin-promenade', alt: '', classe: 'bande-fin-media', sizes: '120px', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${T.fin.titre}</h2>
    <p data-anime>${T.fin.texte}</p>
  </div>
  <p data-anime>${c.lien('tarifs', { ancre: 'demande', classe: 'bouton', texte: T.fin.action })}</p>
</section>
`;
