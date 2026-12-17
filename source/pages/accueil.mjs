/* Accueil · Les Murmures du Viroin. Plan : ouverture (le verger) · la maison · la roue de l'année (le moment) ·
   pour qui · à pied du gîte · les hôtes · appel final. Le moment remplace le bloc « tarifs et saisons ». */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouverture-1280.webp' };

/* Arcs de saison sur l'anneau : un segment par mois, couleur de la saison. Angles en degrés depuis le haut. */
function arc(i, r = 39.5) {
  const a0 = (i * 30 - 13) * Math.PI / 180, a1 = (i * 30 + 13) * Math.PI / 180;
  const p = (a) => `${(50 + Math.sin(a) * r).toFixed(2)} ${(50 - Math.cos(a) * r).toFixed(2)}`;
  return `M ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)}`;
}
const graduations = Array.from({ length: 60 }, (_, i) => {
  const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 34.6 : 33.4, r2 = 36;
  return `M ${(50 + Math.sin(a) * r1).toFixed(2)} ${(50 - Math.cos(a) * r1).toFixed(2)} L ${(50 + Math.sin(a) * r2).toFixed(2)} ${(50 - Math.cos(a) * r2).toFixed(2)}`;
}).join(' ');

const pourqui = [
  { cle: 'familles', titre: 'En famille', photo: 'pq-familles', points: ['Lit de voyage, chaise haute, baignoire, chauffe-biberon', 'Deux barrières d’escalier, jardin fermé', 'Porte-bébé jusqu’à 18 kg, jeux et DVD'] },
  { cle: 'velo', titre: 'À vélo', photo: 'pq-velo', cadrage: '50% 92%', points: ['Label Bienvenue vélo, garage fermé', 'Pompe, rustines, clés, tuyau pour laver', 'La Ronde du Viroin passe devant la porte'] },
  { cle: 'rando', titre: 'À pied', photo: 'pq-rando', points: ['37 boucles de 4 à 15 km, 250 km balisés', 'Cartes, guides et sac à dos prêtés', 'Boîtes à tartines et gourdes pour le pique-nique'] },
  { cle: 'peche', titre: 'Pour la pêche', photo: 'pq-peche', points: ['Un escalier du verger jusqu’à l’eau', 'Truite arc-en-ciel, fario et omble', 'Matériel au garage, grand congélateur'] },
  { cle: 'chiens', titre: 'Avec votre chien', photo: 'pq-chiens', points: ['Jusqu’à deux chiens, 20 € le séjour', 'Tapis retirés, fauteuils couverts', 'Les chambres restent sans animaux'] },
];

/* Pictogrammes des cartes « pour qui » : chacun a une petite partie qui bouge (classe pq-bouge). */
const pictos = {
  familles: '<circle cx="16" cy="13" r="4"/><circle cx="31" cy="17" r="3"/><path d="M10 38v-9a6 6 0 0 1 12 0v9"/><path class="pq-bouge" d="M27 38v-6a4 4 0 0 1 8 0v6"/>',
  velo: '<g class="pq-bouge"><circle cx="13" cy="30" r="7"/><path d="M13 23v14M6 30h14"/></g><circle cx="35" cy="30" r="7"/><path d="M13 30l7-12h10l5 12M20 18l-2-4h-4M30 18l-2-5h5"/>',
  rando: '<path d="M6 40l12-20 7 10 5-6 12 16z"/><path class="pq-bouge" d="M33 12a3 3 0 1 1 0 .1"/>',
  peche: '<path d="M4 34c6-4 10-4 16 0s10 4 16 0 6-2 8-2"/><g class="pq-bouge"><path d="M14 22c4-5 12-5 16 0-4 5-12 5-16 0z"/><path d="M30 22l5-4v8z"/></g>',
  chiens: '<path d="M10 36V24l-4-6 5 1 3-5 2 6h12a6 6 0 0 1 6 6v10"/><path d="M14 36v-6M30 36v-6"/><path class="pq-bouge" d="M34 26l6-6"/>',
};

/* Où chacun dort : 8 couchages (2 + 4 + 2) et un lit bébé, vus d'en haut. Lit de 90 : 18 × 32 ; superposé : deux lits décalés. */
const LIT = (x, c = 'cp-lit') => `<g class="${c}" transform="translate(${x} 0)"><rect x="0" y="2" width="18" height="34" rx="3"/><rect class="cp-oreiller" x="3" y="5" width="12" height="7" rx="2"/><path d="M0 16h18"/></g>`;
const couchages = [
  { nom: 'Chambre 1', n: '2', icones: `<svg viewBox="0 0 44 38">${LIT(2)}${LIT(24)}</svg>` },
  { nom: 'Chambre familiale', n: '4', icones: `<svg viewBox="0 0 70 38">${LIT(2)}${LIT(24)}<g class="cp-lit cp-sup" transform="translate(46 0)"><rect x="4" y="0" width="18" height="34" rx="3"/><rect x="0" y="4" width="18" height="34" rx="3"/><rect class="cp-oreiller" x="3" y="7" width="12" height="7" rx="2"/></g></svg>` },
  { nom: 'Canapé convertible du salon', n: '2', icones: `<svg viewBox="0 0 48 38"><g class="cp-lit"><rect x="2" y="8" width="44" height="26" rx="4"/><path d="M2 16h44M24 16v18"/><rect x="0" y="6" width="6" height="30" rx="3"/><rect x="42" y="6" width="6" height="30" rx="3"/></g></svg>` },
  { nom: 'Lit bébé', n: '+ 1', bebe: true, icones: `<svg viewBox="0 0 30 38"><g class="cp-lit"><rect x="3" y="8" width="24" height="26" rx="3"/><path d="M9 8v26M15 8v26M21 8v26"/></g></svg>` },
];

const apied = [
  { d: '20 m', v: 20, quoi: 'Le vétérinaire' },
  { d: '50 m', v: 50, quoi: 'La réparation de vélos' },
  { d: '100 m', v: 100, quoi: 'La réserve naturelle du Moessia et le restaurant Le Montjoie' },
  { d: '200 m', v: 200, quoi: 'L’épicerie (fermée le lundi) et la pharmacie' },
  { d: '300 m', v: 300, quoi: 'La villa gallo-romaine, en accès libre' },
  { d: '3 km', v: 3000, quoi: 'Le parcours découverte de Treignes et ses 11 panneaux' },
];

export default (c) => {
  const M = c.donnees.mois;
  const sais = M.saisons;
  return html`
<section class="ouv-accueil ecran" id="debut">
  ${c.media({ nom: 'ouverture', alt: c.s('accueil.ouv.titre') + ' : ' + 'le verger du gîte et le vieux pont', priorite: true, classe: 'ouv-accueil-media', sizes: '100vw', cadrage: '62% 60%', cadrageMobile: '58% 60%', attrs: 'data-effet="respiration"' })}
  <canvas class="ouv-feuilles" data-feuilles aria-hidden="true" data-audit-ignorer></canvas>
  <div class="ouv-accueil-texte conteneur">
    <p class="ouv-sur ouv-part">${c.t('accueil.ouv.sur')}</p>
    <h1 class="ouv-titre" data-anime="gsap">${c.t('accueil.ouv.titre')}</h1>
    <p class="ouv-intro ouv-part masque-ecran-bas">${c.t('accueil.ouv.texte')}</p>
    <p class="ouv-actions ouv-part">
      ${c.lien('tarifs', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="ouv-voir masque-ecran-tres-bas" href="#maison">${c.t('accueil.ouv.voir')}</a>
    </p>
  </div>
  <a class="pastille-mois" href="#annee" data-iris-centre="disque" data-info-cle data-pastille data-sans-transition>
    <span class="pastille-mois-nom" data-pastille-nom>Décembre</span>
    <span class="pastille-mois-saison" data-pastille-saison>${sais.b.nom}</span>
    <span class="pastille-mois-prix"><b data-pastille-prix>${sais.b.prix}</b> <span data-pastille-unite>${sais.b.unite}</span></span>
  </a>
</section>

<section class="maison conteneur" id="maison">
  <div class="maison-texte">
    <h2 data-anime="lignes">${c.t('accueil.maison.titre')}</h2>
    <p data-anime>${c.t('accueil.maison.texte')}</p>
    <ul class="maison-chiffres" data-anime="cascade">
      <li><b data-compteur="9">9</b><span>${c.t('accueil.maison.c1')}</span></li>
      <li><b data-compteur="2">2</b><span>${c.t('accueil.maison.c2')}</span></li>
      <li><b data-compteur="8">8</b><span>${c.t('accueil.maison.c3')}</span></li>
      <li><b data-compteur="2">2</b><span>${c.t('accueil.maison.c4')}</span></li>
    </ul>
    <figure class="couchages" data-effet="lits">
      <figcaption class="couchages-titre">${c.t('accueil.maison.lits')}</figcaption>
      <ul class="couchages-pieces">
        ${couchages.map((p, k) => html`<li class="cp${p.bebe ? ' cp--bebe' : ''}" style="--i:${k}"><span class="cp-icones" aria-hidden="true">${brut(p.icones)}</span><b>${p.n}</b><span class="cp-nom">${p.nom}</span></li>`)}
      </ul>
    </figure>
    <p data-anime>${c.lien('le-gite', { classe: 'lien-fleche', texte: c.t('accueil.maison.lien') })}</p>
  </div>
  <div class="maison-photos">
    ${c.media({ nom: 'maison-verger', alt: 'Le verger au bord du Viroin : la grande table de pique-nique, le vieux pont et le clocher', classe: 'maison-p2', sizes: '(max-width: 860px) 100vw, 52vw', attrs: 'data-anime="rideau"' })}
    ${c.media({ nom: 'maison-table', alt: 'La table dressée pour le dîner, la vallée derrière la baie vitrée', classe: 'maison-p1', sizes: '(max-width: 860px) 50vw, 26vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    ${c.media({ nom: 'maison-chambre', alt: 'Une chambre de l’étage, le lit fait et les lampes de chevet allumées', classe: 'maison-p3', sizes: '(max-width: 860px) 50vw, 26vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  </div>
</section>

<section class="annee fond-vert" id="annee" data-moment aria-labelledby="annee-titre">
  <div class="annee-tete">
    <p class="annee-sur">${c.t('accueil.annee.sur')}</p>
    <h2 id="annee-titre" data-anime="lignes">${c.t('accueil.annee.titre')}</h2>
  </div>
  <div class="roue" data-roue role="group" aria-label="${c.s('accueil.annee.region')}">
    <div class="roue-photos">
      ${M.mois.map((m, i) => c.media({ nom: m.photo, alt: m.legende, classe: 'roue-photo' + (i === 11 ? ' est-actif' : ''), sizes: '(max-width: 760px) 70vw, 34vw', attrs: `data-photo="${m.n}"` }))}
    </div>
    <svg class="roue-anneau" viewBox="0 0 100 100" aria-hidden="true" data-effet="roue">
      <g class="roue-tourne">
        <path class="roue-grad" d="${graduations}"/>
        ${M.mois.map((m, i) => html`<path class="roue-arc roue-arc--${m.s}" d="${arc(i)}"/>`)}
      </g>
    </svg>
    <span class="roue-repere" aria-hidden="true"></span>
    <p class="roue-indice" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.7-2.3L4 15.5a1.6 1.6 0 0 1 2.4-2l2.6 2.4"/></svg>${c.t('accueil.annee.indice')}</p>
    <div class="roue-mois-liste">
      ${M.mois.map((m, i) => html`<button type="button" class="roue-mois" data-i="${i}" style="--i:${i}" aria-pressed="${i === 11 ? 'true' : 'false'}" aria-label="${m.nom}">${m.court}</button>`)}
    </div>
  </div>
  <div class="annee-droite">
  <div class="annee-fiches" aria-live="polite">
    ${M.mois.map((m, i) => {
      const s = sais[m.s];
      return html`<article class="mois-fiche${i === 11 ? ' est-actif' : ''}" data-fiche="${m.n}" data-saison="${m.s}">
      <h3 class="mois-nom">${m.nom}</h3>
      <p class="mois-saison"><span class="mois-pastille mois-pastille--${m.s}">${s.nom}</span></p>
      <p class="mois-prix"><b>${s.prix}</b> <span>${s.unite}</span></p>
      <p class="mois-detail">${s.detail} <span class="masque-ecran-bas">${s.note}</span></p>
      <p class="mois-autour-titre masque-ecran-tres-bas">${c.t('accueil.annee.autour')}</p>
      <ul class="mois-autour masque-ecran-tres-bas">${m.autour.map((a) => html`<li>${a}</li>`)}</ul>
      <p class="mois-action">${c.lien('tarifs', { ancre: 'demande', params: `mois=${m.n}`, classe: 'bouton bouton--clair', texte: c.t('accueil.annee.demande', { mois: m.nom.toLowerCase() }) })}</p>
      <p class="mois-legende masque-ecran-bas">${m.legende}</p>
    </article>`;
    })}
  </div>
  <button type="button" class="annee-retour" data-roue-retour hidden>${c.t('accueil.annee.retour')} <span data-roue-retour-mois>décembre</span></button>
  </div>
  <div class="annee-bas">
    <p class="annee-legende" aria-hidden="true"><span class="cle cle--h"></span>${c.t('accueil.annee.haute')} <span class="cle cle--m"></span>${c.t('accueil.annee.moyenne')} <span class="cle cle--b"></span>${c.t('accueil.annee.basse')}</p>
    <p class="visuellement-cache">${c.t('accueil.annee.aide')}</p>
  </div>
</section>

${brut(`<script>/* Mois du jour, à l'heure du gîte (Europe/Bruxelles), posé avant le premier affichage : la pastille de l'ouverture
   et la roue s'ouvrent sur ce mois. Même calcul partout (une seule fonction). */
(function(){var m;try{m=+new Intl.DateTimeFormat('fr-BE',{timeZone:'Europe/Brussels',month:'numeric'}).format(new Date());}catch(e){m=new Date().getMonth()+1;}
if(!(m>=1&&m<=12))m=new Date().getMonth()+1;var i=m-1,M=${JSON.stringify(M.mois.map((x) => [x.nom, x.s]))},S=${JSON.stringify(Object.fromEntries(Object.entries(sais).map(([k, v]) => [k, [v.nom, v.prix, v.unite]])))};
var nb=function(t){return t.replace(/ €/g,'\u00a0€');},s=S[M[i][1]],q=function(x){return document.querySelector(x);};
var p=q('[data-pastille-nom]');if(p){p.textContent=M[i][0];q('[data-pastille-saison]').textContent=s[0];q('[data-pastille-prix]').textContent=nb(s[1]);q('[data-pastille-unite]').textContent=s[2];}
var r=q('[data-roue]');if(r){r.style.setProperty('--rot',-i*30);document.querySelectorAll('.roue-photo').forEach(function(e,k){e.classList.toggle('est-actif',k===i);});
document.querySelectorAll('.mois-fiche').forEach(function(e,k){e.classList.toggle('est-actif',k===i);});document.querySelectorAll('.roue-mois').forEach(function(e,k){e.setAttribute('aria-pressed',k===i?'true':'false');e.classList.toggle('est-ce-mois',k===i);});r.setAttribute('data-ce-mois',i);var t=q('[data-roue-retour-mois]');if(t)t.textContent=M[i][0].toLowerCase();}})();</script>`)}

<section class="pourqui conteneur" id="pour-qui">
  <div class="pourqui-tete">
    <h2 data-anime="lignes">${c.t('accueil.pourqui.titre')}</h2>
    <p data-anime>${c.t('accueil.pourqui.texte')}</p>
  </div>
  <ul class="pourqui-liste" data-anime="cascade" tabindex="0" aria-label="${c.s('accueil.pourqui.liste')}">
    ${pourqui.map((p) => html`<li class="pq pq--${p.cle}">
      ${c.media({ nom: p.photo, alt: '', classe: 'pq-media', sizes: '(max-width: 760px) 80vw, 20vw', cadrage: p.cadrage || '50% 50%' })}
      <svg class="pq-picto" viewBox="0 0 44 44" aria-hidden="true" data-effet="pictos">${brut(pictos[p.cle])}</svg>
      <h3>${p.titre}</h3>
      <ul>${p.points.map((x) => html`<li>${x}</li>`)}</ul>
    </li>`)}
  </ul>
  <p class="pq-points" aria-hidden="true">${pourqui.map((p, k) => html`<span${k === 0 ? brut(' class="est-actif"') : ''}></span>`)}</p>
</section>

<section class="apied fond-sauge" id="a-pied">
  <div class="conteneur apied-grille">
    <div class="apied-tete">
      <h2 data-anime="lignes">${c.t('accueil.apied.titre')}</h2>
      <p data-anime>${c.t('accueil.apied.texte')}</p>
      <p data-anime>${c.lien('autour', { classe: 'lien-fleche', texte: c.t('accueil.apied.lien') })}</p>
      ${c.media({ nom: 'apied-village', alt: 'Le vieux pont de Treignes et l’église, à deux pas du gîte', classe: 'apied-media', sizes: '(max-width: 760px) 100vw, 36vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="apied-chemin" data-effet="marche">
      <span class="apied-marcheur" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="13" cy="4.5" r="2.2"/><path d="M12.5 8l-2 6.5"/><path class="am-bras" d="M8 12l3-3.5 3.5 2.5"/><path class="am-j1" d="M10.5 14.5l-2.5 6"/><path class="am-j2" d="M10.5 14.5l3.5 2.5 1 4"/></svg></span>
      <ol class="apied-liste" data-effet="distances">
        ${apied.map((a, i) => html`<li style="--i:${i}"><span class="apied-d" data-repere>${a.d}</span><span class="apied-quoi">${a.quoi}</span></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="hotes conteneur" id="hotes">
  ${c.media({ nom: 'hotes', alt: 'La famille propriétaire, lors des travaux de rénovation, autour de la table du jardin', classe: 'hotes-media', sizes: '(max-width: 760px) 100vw, 44vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="hotes-texte">
    <h2 data-anime="lignes">${c.t('accueil.hotes.titre')}</h2>
    <p data-anime>${c.t('accueil.hotes.texte')}</p>
    <ol class="frise" data-effet="frise">
      ${[1, 2, 3, 4].map((k) => html`<li style="--i:${k - 1}"><b>${c.t(`accueil.hotes.a${k}`)}</b><span>${c.t(`accueil.hotes.f${k}`)}</span></li>`)}
    </ol>
  </div>
</section>

<section class="appel" id="reserver">
  ${c.media({ nom: 'appel', alt: 'Le vieux pont de Treignes et le Viroin, depuis la berge du jardin', classe: 'appel-media', sizes: '100vw', attrs: 'data-fx="zoom"' })}
  <div class="appel-carte">
    <h2 data-anime="lignes">${c.t('accueil.appel.titre')}</h2>
    <p data-anime>${c.t('accueil.appel.texte')}</p>
    <p class="appel-actions" data-anime>
      ${c.lien('tarifs', { ancre: 'demande', classe: 'bouton', texte: c.t('accueil.appel.action') })}
      <span>${c.t('accueil.appel.ou')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></span>
    </p>
  </div>
</section>
`;
};
