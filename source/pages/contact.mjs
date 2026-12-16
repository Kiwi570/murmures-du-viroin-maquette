/* Contact et accès : ouverture avec l'adresse en grand et le plan de situation dessiné (une onde part du gîte),
   une question par formulaire simulé, les commerces à deux pas. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-village-640.webp' };

/* Plan de situation simplifié : coordonnées en km depuis le coin haut-gauche (4,40° E ; 50,32° N), 14 px par km. */
const VILLES = [
  ['Treignes', 270, 357, 'gite'], ['Nismes', 150, 392, '', 'bas'], ['Mariembourg', 118, 352, '', 'gauche'], ['Couvin', 88, 420, '', 'bas'], ['Philippeville', 140, 202],
  ['Givet', 420, 279], ['Dinant', 510, 93], ['Doische', 330, 248],
];
const COMMERCES = [
  ['En face', 'Maison de santé du Viroin', 'Cabinet médical'], ['20 m', 'Vétérinaire', ''], ['50 m', 'Réparation de vélos', ''],
  ['100 m', 'Le Montjoie', 'Restaurant, un super rapport qualité-prix'], ['200 m', 'Louis Delhaize', 'Alimentation, ouvert tous les jours sauf le lundi'],
  ['200 m', 'Pharmacie', ''], ['2,5 km', 'Le Maz’Pain', 'Boulangerie artisanale bio'], ['6 km', 'Les Jardins des Hérutis', 'Magasin bio à Olloy (et à Mariembourg)'],
  ['10 km', 'Traiteur Akim', 'Couscous à emporter à Nismes, livraison possible'], ['15 km', 'Givet et Couvin', 'Grand centre commercial et commerces'],
];
const T = {
  sur: 'Contact et accès',
  titre: 'Venir au gîte',
  adresse: ['28 rue du Ternia', 'B-5670 Treignes'],
  acces: 'Par la E411 ou la N5, au sud de la province de Namur, près de la Meuse et de la frontière française.',
  info: 'Une place de parking privée, les autres voitures au grand parking de l’autre côté du pont.',
  appeler: 'Appeler', ecrire: 'Écrire un e-mail',
  plan: 'Plan de situation simplifié', planAlt: 'Treignes, au sud de Philippeville et à l’ouest de Givet, au bord du Viroin qui rejoint la Meuse.',
  question: { titre: 'Une question ?', texte: 'Pour une demande de séjour, passez plutôt par le formulaire des tarifs : il calcule une première estimation.' },
  commerces: { titre: 'Tout ce qu’il faut, à deux pas', texte: 'Le détail et les horaires sont dans la farde d’accueil du gîte.' },
};

export default (c) => html`
<section class="ouv-page ouv-contact" id="debut">
  <div class="ouv-contact-texte">
    <p class="ouv-surtitre ouv-part">${T.sur}</p>
    <h1 data-anime="gsap">${T.titre}</h1>
    <p class="adresse-grande ouv-part" data-info-cle>${T.adresse[0]}<br>${T.adresse[1]}</p>
    <p class="ouv-part masque-ecran-bas">${T.acces}</p>
    <p class="ouv-part ouv-contact-actions"><a class="bouton" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${T.appeler} ${c.site.contact.telephone}</a><a class="lien-fleche" href="mailto:${c.site.contact.email}">${T.ecrire}</a></p>
    <p class="ouv-info ouv-part masque-ecran-tres-bas">${T.info}</p>
  </div>
  <figure class="plan" data-iris-centre>
    <svg viewBox="0 0 600 500" role="img" aria-label="${T.planAlt}" data-effet="onde-carte">
      <rect width="600" height="500" fill="#EEF1EC"/>
      <path class="plan-frontiere" d="M0 470 C 80 440 160 470 230 430 S 300 300 360 330 S 400 400 380 500"/>
      <path class="plan-meuse" d="M520 0 C 515 60 500 100 470 140 S 430 230 420 279 S 360 340 322 372 S 300 450 298 500"/>
      <path class="plan-viroin" d="M60 400 C 110 380 150 368 180 360 S 215 376 232 368 S 262 352 280 357 S 305 372 322 372"/>
      <path class="plan-route" d="M100 0 C 120 70 136 140 140 202 S 120 300 118 352 S 95 410 88 500"/>
      <text class="plan-route-nom" x="106" y="120">N5</text>
      <text class="plan-route-nom" x="520" y="250">E411 →</text>
      <text class="plan-pays" x="200" y="485">France</text>
      <text class="plan-pays" x="40" y="40">Belgique</text>
      ${VILLES.map(([n, x, y, g, pos]) => html`<g class="plan-ville${g ? ' plan-ville--gite' : ''}"><circle cx="${x}" cy="${y}" r="${g ? 7 : 4}"/><text x="${pos === 'gauche' ? x - 10 : pos === 'bas' ? x + 8 : x + 10}" y="${pos === 'bas' ? y + 22 : y - 8}"${pos === 'gauche' ? ' text-anchor="end"' : ''}>${n}</text></g>`)}
      <circle class="onde-cercle" cx="270" cy="357" r="4"/><circle class="onde-cercle" cx="270" cy="357" r="4"/><circle class="onde-cercle" cx="270" cy="357" r="4"/>
    </svg>
    <figcaption>${T.plan}</figcaption>
  </figure>
</section>

<section class="question conteneur" id="question">
  <div>
    <h2 data-anime="lignes">${T.question.titre}</h2>
    <p data-anime>${T.question.texte}</p>
    <p data-anime>${c.lien('tarifs', { ancre: 'demande', classe: 'lien-fleche', texte: 'Demander vos dates' })}</p>
    ${c.media({ nom: 'contact-village', alt: 'L’arrivée au village de Treignes', classe: 'question-media', sizes: '(max-width: 760px) 90vw, 36vw', attrs: 'data-fx="zoom"' })}
  </div>
  <form class="formulaire" data-formulaire action="#" novalidate>
    <div class="champ"><label for="q-nom">${'Nom'}</label><input id="q-nom" name="nom" autocomplete="name" required></div>
    <div class="champ"><label for="q-email">${'E-mail'}</label><input id="q-email" name="email" type="email" autocomplete="email" required></div>
    <div class="champ"><label for="q-sujet">${'Sujet'}</label>
      <select id="q-sujet" name="sujet"><option value="question" selected>${'Une question sur le gîte'}</option><option value="groupe">${'Un séjour en milieu de semaine'}</option><option value="peche">${'La pêche ou le vélo'}</option></select></div>
    <div class="champ"><label for="q-message">${'Votre message'}</label><textarea id="q-message" name="message" rows="5" required></textarea></div>
    <p class="mention-donnees">${'Vos coordonnées servent seulement à vous répondre.'} ${c.t('commun.confidentialite')}&nbsp;: ${c.t('commun.aCompleter')}.</p>
    <button type="submit" class="bouton">${'Envoyer'}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
</section>

<section class="commerces fond-vert" id="commerces">
  <div class="conteneur">
    <div class="commerces-tete">
      <h2 data-anime="lignes">${T.commerces.titre}</h2>
      <p data-anime>${T.commerces.texte}</p>
    </div>
    <ul class="commerces-liste" data-anime="cascade">${COMMERCES.map(([d, n, q]) => html`<li><b class="commerce-d">${d}</b><span class="commerce-n">${n}</span>${q ? html`<span class="commerce-q">${q}</span>` : ''}</li>`)}</ul>
  </div>
</section>
`;
