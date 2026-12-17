/* Le gîte : ouverture scindée (texte et photo de la terrasse), le rez-de-chaussée, l'étage (les lits qui se rapprochent),
   dehors (sur le vert), les équipements, la galerie, une bande courte vers les tarifs. */
import { existsSync } from 'node:fs';
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'le-gite', fichier: 'le-gite', imagePartage: 'gite-ouverture-1280.webp' };

const T = {
  sur: 'Le gîte · trois niveaux au bord de l’eau',
  titre: 'La maison, pièce par pièce',
  texte: 'Une maison de brique rénovée en 2019, lumineuse, ouverte sur la rivière, le vieux pont et la forêt. Tout ce que vous trouverez en arrivant.',
  faits: ['9 personnes au plus', '2 chambres', '1 salle de bain', 'garage fermé'],
  action: 'Voir les tarifs',
  rez: { titre: 'Au rez-de-chaussée, on vit autour du poêle', texte: 'Le hall d’entrée (toilette, lave-linge), le salon et ses trois grands canapés, la grande salle à manger et la cuisine équipée, qui ouvre sur la terrasse couverte.' },
  pieces: [
    { nom: 'maison-salon', titre: 'Le salon', texte: 'Poêle à bois, trois canapés dont un convertible de 140 cm, télévision, wifi, livres et documentation régionale.', alt: 'Le salon : canapés, poêle à bois et grandes fenêtres' },
    { nom: 'gite-salle', titre: 'La salle à manger', texte: 'Une grande table pour tout le monde, les jeux de société à portée de main.', alt: 'La salle à manger et sa grande table en bois' },
    { nom: 'gite-cuisine', titre: 'La cuisine', texte: 'Lave-vaisselle, four, micro-ondes, plaques vitrocéramiques, grand frigo et congélateur séparé.', alt: 'La cuisine équipée, ouverte sur la table' },
  ],
  etage: { titre: 'À l’étage, deux chambres et la douche pluie', texte: 'Quatre lits boxspring de 90 × 200 cm, que l’on rapproche ou que l’on écarte, un lit superposé et une salle de bain avec douche pluie et WC.' },
  chambres: [
    { nom: 'gite-chambre1', titre: 'Chambre 1', texte: 'Deux lits de 90 × 200 cm : un lit double, ou deux lits simples.', alt: 'La chambre 1 : deux lits de 90 rapprochés en lit double' },
    { nom: 'gite-chambre2', titre: 'Chambre familiale', texte: 'Deux lits de 90 × 200 cm et un lit superposé de 90 × 200 cm.', alt: 'La chambre familiale et son lit superposé' },
    { nom: 'gite-douche', titre: 'Salle de bain', texte: 'Douche pluie et WC. Savon et shampoing solides bio fournis.', alt: 'La salle de bain, son lavabo et son miroir rond' },
  ],
  lits: { simples: 'Deux lits simples · 90 × 200 cm', double: 'Un lit double · 180 × 200 cm', legende: 'Les lits de 90 se rapprochent ou s’écartent, selon qui dort là.' },
  total: [['8', 'couchages pour adultes ou enfants'], ['+ 1', 'lit bébé'], ['= 9', 'personnes au plus']],
  dehors: { titre: 'Dehors, le jardin descend jusqu’à l’eau', texte: 'Un jardin clôturé avec un petit potager d’herbes aromatiques, puis le verger qui longe la rivière, et un escalier jusqu’à l’eau. Le jardin est séparé du verger et de la rivière par une barrière.' },
  dehorsListe: ['Terrasse couverte à l’arrière, fermée par un portail', 'Seconde terrasse couverte au rez-de-jardin', 'Barbecue, transats, badminton, mikado géant', 'Garage fermé pour les vélos, les motos et la pêche', 'Une place de parking privée, les autres voitures au grand parking de l’autre côté du pont'],
  equip: { titre: 'Tout est déjà là', texte: 'Il ne reste qu’à apporter un sac de couchage pour le lit de voyage.' },
  colonnes: [
    { titre: 'Cuisine', picto: '<path d="M8 18h28v12a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6z"/><path d="M4 18h36"/><path d="M16 13c0-3 2-3 2-6M22 13c0-3 2-3 2-6M28 13c0-3 2-3 2-6"/>', liste: ['Senseo, bouilloire, cuit-vapeur', 'Mixeur, appareil à croque-monsieur', 'Raclette Tefal pour 8 personnes', 'Huile, sel, poivre et épices de base'] },
    { titre: 'Pour les petits', picto: '<path d="M17 15h10v19a5 5 0 0 1-10 0z"/><path d="M19 15v-4a3 3 0 0 1 6 0v4"/><path d="M17 22h4M17 28h4"/>', liste: ['Lit de voyage, chaise haute, petit pot', 'Baignoire et siège de bain, matelas à langer', 'Chauffe-biberon, Babycook, vaisselle adaptée', 'Barrières d’escalier, cache-prises'] },
    { titre: 'Détente', picto: '<rect x="8" y="8" width="28" height="28" rx="6"/><path d="M16 16h.01M22 22h.01M28 28h.01M28 16h.01M16 28h.01"/>', liste: ['Jeux de société pour tous les âges, puzzles', 'Train en bois, balancelle, football', 'Livres pour enfants, lecteur DVD', 'Wifi et télévision'] },
    { titre: 'Pratique', picto: '<rect x="9" y="6" width="26" height="32" rx="4"/><path d="M9 13h26M13 9.5h4"/><circle cx="22" cy="25" r="7"/>', liste: ['Lave-linge et sèche-linge', 'Trousse de secours, tire-tique', 'Produits d’entretien bio, tri des déchets', 'Sac isotherme et panier pour les courses'] },
  ],
  galerie: { titre: 'Quelques regards de plus', aide: 'Touchez une photo pour l’agrandir.', agrandir: 'Agrandir', prec: 'Photo précédente', suiv: 'Photo suivante', fermer: 'Fermer' },
  photos: [
    ['gite-hall', 'Le hall d’entrée lumineux'], ['gite-fenetre', 'Une fenêtre ouverte sur la vallée'], ['gite-tarte', 'Une tarte et une théière sur la table'],
    ['gite-jeux', 'L’armoire des jeux de société'], ['gite-train', 'Le circuit de train en bois'], ['gite-balcon', 'La vue du balcon sur le jardin et la rivière'],
  ],
  fin: { titre: 'Les dates vous tentent ?', texte: 'Week-end dès 240 €, charges comprises.', action: 'Voir les tarifs et demander vos dates' },
};

/* La plus grande taille produite de chaque photo, pour la visionneuse (et le lien sans JavaScript). */
const grande = (n) => `/assets/images/${n}-${[1280, 960, 640].find((w) => existsSync(`assets/images/${n}-${w}.webp`))}.webp`;

export default (c) => html`
<section class="ouv-page ouv-gite" id="debut">
  <div class="ouv-gite-texte">
    <p class="ouv-surtitre ouv-part">${T.sur}</p>
    <h1 data-anime="gsap">${T.titre}</h1>
    <p class="ouv-part masque-ecran-bas">${T.texte}</p>
    <ul class="faits ouv-part" data-info-cle>${T.faits.map((f) => html`<li>${f}</li>`)}</ul>
    <p class="ouv-part">${c.lien('tarifs', { ancre: 'demande', classe: 'bouton', texte: T.action, attrs: 'data-action-principale data-survol="magnetique"' })}</p>
  </div>
  ${c.media({ nom: 'gite-ouverture', alt: 'La terrasse couverte à l’arrière de la maison, avec la vue sur le pont', priorite: true, classe: 'ouv-gite-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<section class="rez conteneur" id="rez">
  <div class="bloc-tete">
    <h2 data-anime="lignes">${T.rez.titre}</h2>
    <p data-anime>${T.rez.texte}</p>
  </div>
  <ul class="pieces" data-anime="cascade">
    ${T.pieces.map((p) => html`<li class="piece">${c.media({ nom: p.nom, alt: p.alt, classe: 'piece-media', sizes: '(max-width: 760px) 90vw, 30vw' })}<h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
  </ul>
</section>

<section class="etage conteneur" id="etage">
  <div class="etage-grille">
    <div>
      <h2 data-anime="lignes">${T.etage.titre}</h2>
      <p data-anime>${T.etage.texte}</p>
      <figure class="lits-rap" data-effet="lits-rapproches" aria-hidden="true">
        <svg class="lr-plan" viewBox="0 0 320 200">
          <rect class="lr-tapis" x="58" y="120" width="204" height="70" rx="6"/>
          <g class="lr-chevet"><rect x="26" y="24" width="28" height="28" rx="4"/><circle class="lr-lampe" cx="40" cy="38" r="7"/></g>
          <g class="lr-chevet"><rect x="266" y="24" width="28" height="28" rx="4"/><circle class="lr-lampe" cx="280" cy="38" r="7"/></g>
          <g class="lr-lit"><rect class="lr-cadre" x="72" y="20" width="72" height="160" rx="6"/><rect class="lr-oreiller" x="80" y="28" width="56" height="24" rx="8"/><rect class="lr-drap" x="72" y="64" width="72" height="116" rx="4"/><path class="lr-pli" d="M72 78h72"/></g>
          <g class="lr-lit"><rect class="lr-cadre" x="176" y="20" width="72" height="160" rx="6"/><rect class="lr-oreiller" x="184" y="28" width="56" height="24" rx="8"/><rect class="lr-drap lr-drap--2" x="176" y="64" width="72" height="116" rx="4"/><path class="lr-pli" d="M176 78h72"/></g>
          <g class="lr-couette"><rect x="86" y="62" width="148" height="120" rx="5"/><path d="M86 78h148"/></g>
        </svg>
        <p class="lr-etiquette lr-etiquette--simples">${T.lits.simples}</p>
        <p class="lr-etiquette lr-etiquette--double">${T.lits.double}</p>
      </figure>
      <p class="lr-legende" data-anime>${T.lits.legende}</p>
      <ul class="total" data-anime="cascade">${T.total.map(([n, t]) => html`<li><b>${n}</b> ${t}</li>`)}</ul>
    </div>
    <ul class="chambres" data-anime="cascade">
      ${T.chambres.map((p) => html`<li class="chambre">${c.media({ nom: p.nom, alt: p.alt, classe: 'chambre-media', sizes: '(max-width: 760px) 90vw, 24vw' })}<div><h3>${p.titre}</h3><p>${p.texte}</p></div></li>`)}
    </ul>
  </div>
</section>

<section class="dehors fond-vert" id="dehors">
  <div class="conteneur dehors-grille">
    <div class="dehors-texte">
      <h2 data-anime="lignes">${T.dehors.titre}</h2>
      <p data-anime>${T.dehors.texte}</p>
      <ul class="liste-traits" data-anime="cascade">${T.dehorsListe.map((x) => html`<li>${x}</li>`)}</ul>
    </div>
    <div class="dehors-photos">
      ${c.media({ nom: 'dehors-jardin', alt: 'Le jardin clos et sa barrière, la rivière et le vieux pont derrière', classe: 'dehors-p1', sizes: '(max-width: 760px) 90vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
      ${c.media({ nom: 'dehors-pomme', alt: 'Une pomme du verger, au-dessus du Viroin', classe: 'dehors-p2', sizes: '(max-width: 760px) 50vw, 20vw', attrs: 'data-anime="rideau"' })}
    </div>
  </div>
</section>

<section class="equip conteneur" id="equipements">
  <div class="bloc-tete">
    <h2 data-anime="lignes">${T.equip.titre}</h2>
    <p data-anime>${T.equip.texte}</p>
  </div>
  <div class="equip-grille" data-anime="cascade" data-effet="dessins">
    ${T.colonnes.map((col) => html`<div class="equip-col"><svg class="equip-picto" viewBox="0 0 44 44" aria-hidden="true">${brut(col.picto.replace(/\/>/g, ' pathLength="1"/>'))}</svg><h3>${col.titre}</h3><ul>${col.liste.map((x) => html`<li>${x}</li>`)}</ul></div>`)}
  </div>
</section>

<section class="galerie-gite conteneur" id="galerie">
  <h2 data-anime="lignes">${T.galerie.titre}</h2>
  <p class="galerie-aide" data-anime>${T.galerie.aide}</p>
  <ul class="galerie-grille" data-anime="cascade">
    ${T.photos.map(([n, a]) => html`<li><a class="galerie-lien" href="${grande(n)}" data-agrandir data-alt="${a}" aria-label="${T.galerie.agrandir + ' : ' + a}">${c.media({ nom: n, alt: a, classe: 'galerie-media', sizes: '(max-width: 760px) 50vw, 30vw' })}<span class="galerie-loupe" aria-hidden="true"></span></a></li>`)}
  </ul>
  <dialog class="visionneuse" data-visionneuse autofocus aria-label="${T.galerie.titre}">
    <figure class="v-figure"><img alt="${T.photos[0][1]}" src="${grande(T.photos[0][0])}" loading="lazy" decoding="async"><figcaption class="v-legende" data-v-legende></figcaption></figure>
    <p class="v-compte" data-v-compte></p>
    <button type="button" class="v-btn v-prec" data-v-prec aria-label="${T.galerie.prec}">←</button>
    <button type="button" class="v-btn v-suiv" data-v-suiv aria-label="${T.galerie.suiv}">→</button>
    <button type="button" class="v-btn v-fermer" data-v-fermer aria-label="${T.galerie.fermer}">×</button>
  </dialog>
</section>

<section class="bande-fin conteneur" id="fin">
  ${c.media({ nom: 'appel', alt: '', classe: 'bande-fin-media', sizes: '120px', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${T.fin.titre}</h2>
    <p data-anime>${T.fin.texte}</p>
  </div>
  <p data-anime>${c.lien('tarifs', { ancre: 'demande', classe: 'bouton', texte: T.fin.action })}</p>
</section>
`;
