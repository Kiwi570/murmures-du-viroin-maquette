/* Tarifs et réservation : ouverture « prix en très grand » (le tampon se pose), les trois saisons, le calendrier
   (démonstration), la demande de séjour en trois étapes avec récapitulatif, les conditions, une carte d'appel. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'tarifs', fichier: 'tarifs', imagePartage: 'tarifs-ouverture-640.webp' };

const T = {
  sur: 'Tarifs 2027 · charges et taxes comprises',
  titre: 'Tarifs et réservation',
  prix: '240 €', prixUnite: 'le week-end en basse saison', tampon: 'Charges comprises',
  texte: 'Haute saison : 290 € le week-end. En juillet et août, la semaine passe d’abord. Dites-nous vos dates, nous vous répondons avec le prix exact.',
  info: 'Week-end dès 240 € · 290 € en haute saison',
  action: 'Demander vos dates',
  saisonsTitre: 'Trois saisons, deux formules',
  saisons: [
    { cle: 'b', nom: 'Basse saison', mois: 'Janvier, février, mars, novembre, décembre, hors vacances scolaires', prix: '240 €', unite: 'le week-end' },
    { cle: 'm', nom: 'Moyenne saison', mois: 'Avril, mai, juin, septembre, octobre, hors vacances scolaires', prix: 'Sur demande', unite: 'le week-end' },
    { cle: 'h', nom: 'Haute saison', mois: 'Juillet, août, vacances scolaires et week-ends de fête', prix: '290 €', unite: 'le week-end' },
  ],
  formules: [
    ['Le week-end', 'Du vendredi 17 h au dimanche 14 h, ou à convenir.'],
    ['La semaine', 'En haute saison, du samedi 17 h au samedi 10 h. En juillet et août, elle passe avant les week-ends.'],
    ['Le milieu de semaine', 'Et les séjours hors semaines complètes : sur demande.'],
  ],
  barre: { titre: 'L’année en un coup d’œil', note: 'Touchez un mois : son premier week-end se met dans la demande. Les vacances scolaires et les week-ends de fête passent en haute saison, quel que soit le mois.' },
  supplTitre: 'Suppléments, à la carte',
  suppl: [['60 €', 'Nettoyage de fin de séjour'], ['20 €', 'Par séjour, jusqu’à deux chiens'], ['15 €', 'Par set de linge de lit (draps, housse, taie)'], ['10 €', 'Par personne, linge de bain (2 serviettes, 1 gant)']],
  demandeTitre: 'Demander vos dates',
  demandeTexte: 'Choisissez vos nuits dans le calendrier ou directement dans le formulaire. Vous recevez ensuite une réponse avec le prix, puis le contrat par e-mail.',
  demo: 'Démonstration : les nuits marquées « réservé » sont des exemples ; les vraies disponibilités viendront du calendrier du gîte.',
  etapes: ['Votre séjour', 'Vous serez', 'Vos coordonnées'],
  conditionsTitre: 'Les conditions, en clair',
  conditions: [
    ['Paiement', 'Un acompte de 30 % à la réservation, non remboursable en cas d’annulation. Le solde et la caution au plus tard 30 jours avant l’arrivée, par virement bancaire uniquement.'],
    ['Caution', '250 €, rendus au plus tard 10 jours après le départ si aucun dégât n’est constaté. Pas de caution quand la réservation en ligne est garantie par carte bancaire.'],
    ['Ménage', 'Le gîte se rend propre. Nettoyage demandé à la réservation : 60 €. Dans tous les cas, la cuisine (lave-vaisselle, frigo, fours) et le tri des poubelles sont à votre charge.'],
    ['Animaux', 'Bienvenus, à annoncer à la réservation : deux chiens au plus, 20 € par séjour, jamais dans les chambres.'],
    ['Tabac, feu et calme', 'On ne fume pas dans la maison ni au garage. Pas de feu au jardin ni au verger (le barbecue est là pour ça), pas de friteuse, et pas de bruit pour les voisins.'],
    ['À l’arrivée', 'Un souci dans le gîte ? Prévenez-nous par e-mail ou par SMS dans les 3 heures qui suivent votre arrivée.'],
  ],
  question: { titre: 'Une question avant de réserver ?', texte: 'Appelez-nous ou écrivez-nous : nous connaissons chaque sentier de la vallée.' },
};

export default (c) => html`
<section class="ouv-page ouv-tarifs" id="debut">
  <div class="ouv-tarifs-texte">
    <p class="ouv-surtitre ouv-part">${T.sur}</p>
    <h1 data-anime="gsap">${T.titre}</h1>
    <div class="grand-prix ouv-part">
      <p class="grand-prix-chiffre" data-prix><span data-compteur="240">240</span>&nbsp;€</p>
      <p class="grand-prix-unite" data-info-cle>${T.prixUnite}</p>
      <span class="tampon" data-effet="tampon">${T.tampon}</span>
    </div>
    <p class="ouv-part masque-ecran-bas">${T.texte}</p>
    <p class="ouv-part ouv-tarifs-actions"><a class="bouton" href="#demande" data-action-principale data-sans-transition>${T.action}</a><span class="ouv-info">${T.info}</span></p>
  </div>
  ${c.media({ nom: 'tarifs-ouverture', alt: 'La table de la salle à manger du gîte, devant la baie vitrée', priorite: true, classe: 'ouv-tarifs-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-iris-centre' })}
</section>

<section class="saisons conteneur" id="saisons">
  <h2 data-anime="lignes">${T.saisonsTitre}</h2>
  <ul class="saisons-liste" data-anime="cascade">
    ${T.saisons.map((s) => html`<li class="saison saison--${s.cle}"><p class="saison-nom">${s.nom}</p><p class="saison-prix" data-prix><b>${s.prix}</b> <span class="saison-unite">${s.unite}</span></p><p class="saison-mois">${s.mois}</p></li>`)}
  </ul>
  <div class="annee-barre-bloc">
    <p class="annee-barre-titre" data-anime>${T.barre.titre}</p>
    <ol class="annee-barre" data-effet="barre-saisons">
      ${c.donnees.mois.mois.map((m, i) => html`<li class="ab ab--${m.s}" style="--i:${i}">${c.lien('tarifs', { ancre: 'demande', params: `mois=${m.n}`, classe: 'ab-lien', texte: html`<span class="ab-m" aria-hidden="true">${m.court}</span><span class="visuellement-cache">${m.nom}, ${c.donnees.mois.saisons[m.s].nom.toLowerCase()}</span>`, attrs: `data-mois-lien="${m.n}" data-sans-transition` })}</li>`)}
    </ol>
    <p class="annee-barre-note" data-anime>${T.barre.note}</p>
  </div>
  <dl class="formules" data-anime="cascade">${T.formules.map(([a, b]) => html`<div><dt>${a}</dt><dd>${b}</dd></div>`)}</dl>
  <div class="suppl">
    <h3 data-anime="lignes">${T.supplTitre}</h3>
    <ul data-anime="cascade">${T.suppl.map(([p, t]) => html`<li><b data-prix>${p}</b><span>${t}</span></li>`)}</ul>
  </div>
</section>

<section class="demande fond-vert" id="demande">
  <div class="conteneur demande-grille">
    <div class="demande-gauche">
      <h2 data-anime="lignes">${T.demandeTitre}</h2>
      <p data-anime>${T.demandeTexte}</p>
      <div class="calendrier" data-calendrier data-effet="calendrier">
        <div class="cal-nav"><button type="button" class="cal-btn" data-cal-prec aria-label="Mois précédent">←</button><p class="cal-titre" data-cal-titre aria-live="polite"></p><button type="button" class="cal-btn" data-cal-suiv aria-label="Mois suivant">→</button></div>
        <div class="cal-grille" data-cal-grille></div>
        <p class="cal-cle"><span class="cal-k cal-k--libre"></span>libre <span class="cal-k cal-k--pris"></span>réservé (exemple) <span class="cal-k cal-k--choix"></span>vos nuits</p>
        <noscript><p>${'Le calendrier demande JavaScript : indiquez vos dates dans le formulaire.'}</p></noscript>
      </div>
      <p class="demo-note">${T.demo}</p>
    </div>
    <form class="formulaire etapes" data-formulaire data-etapes action="#" novalidate>
      <ol class="etapes-fil" aria-label="Étapes de la demande">${T.etapes.map((e, i) => html`<li data-etape-fil="${i}"${i === 0 ? ' aria-current="step"' : ''}><span>${i + 1}</span>${e}</li>`)}</ol>
      <fieldset class="etape" data-etape="0">
        <legend class="visuellement-cache">${T.etapes[0]}</legend>
        <div class="champ-ligne">
          <div class="champ"><label for="f-arrivee">Arrivée</label><input id="f-arrivee" name="arrivee" type="date" required></div>
          <div class="champ"><label for="f-depart">Départ</label><input id="f-depart" name="depart" type="date" required></div>
        </div>
        <div class="champ"><label for="f-formule">Formule</label>
          <select id="f-formule" name="formule"><option value="weekend">${'Week-end (vendredi 17 h → dimanche 14 h)'}</option><option value="semaine">${'Semaine (samedi 17 h → samedi 10 h)'}</option><option value="autre">Autres dates, sur demande</option></select></div>
        <p class="champ-aide" data-mois-choisi hidden></p>
        <button type="button" class="bouton" data-suivant>Continuer</button>
      </fieldset>
      <fieldset class="etape" data-etape="1" hidden>
        <legend class="visuellement-cache">${T.etapes[1]}</legend>
        <div class="champ-ligne champ-ligne--4">
          <div class="champ"><label for="f-adultes">Adultes</label><input id="f-adultes" name="adultes" type="number" min="1" max="9" value="2" inputmode="numeric"></div>
          <div class="champ"><label for="f-enfants">Enfants</label><input id="f-enfants" name="enfants" type="number" min="0" max="8" value="0" inputmode="numeric"></div>
          <div class="champ"><label for="f-bebe">Bébé</label><input id="f-bebe" name="bebe" type="number" min="0" max="1" value="0" inputmode="numeric"></div>
          <div class="champ"><label for="f-chiens">Chiens</label><input id="f-chiens" name="chiens" type="number" min="0" max="2" value="0" inputmode="numeric"></div>
        </div>
        <p class="champ-erreur" data-erreur-capacite role="alert" hidden>${'Le gîte accueille 9 personnes au plus (8 couchages et un lit bébé).'}</p>
        <div class="options">
          <label class="option"><input type="checkbox" name="nettoyage" value="60"> ${'Nettoyage de fin de séjour'} <b>${'60 €'}</b></label>
          <label class="option"><input type="checkbox" name="lit"> ${'Linge de lit'} <b>${'15 € le set'}</b></label>
          <label class="option"><input type="checkbox" name="bain"> ${'Linge de bain'} <b>${'10 € par personne'}</b></label>
        </div>
        <p class="etape-boutons"><button type="button" class="bouton bouton--contour" data-precedent>Retour</button><button type="button" class="bouton" data-suivant>Continuer</button></p>
      </fieldset>
      <fieldset class="etape" data-etape="2" hidden>
        <legend class="visuellement-cache">${T.etapes[2]}</legend>
        <div class="champ"><label for="f-nom">Nom</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ-ligne">
          <div class="champ"><label for="f-email">E-mail</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="f-tel">Téléphone</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
        </div>
        <div class="champ"><label for="f-message">Un mot pour nous</label><textarea id="f-message" name="message" rows="3"></textarea></div>
        <p class="mention-donnees">Vos coordonnées servent seulement à vous répondre. ${c.t('commun.confidentialite')}&nbsp;: ${c.t('commun.aCompleter')}.</p>
        <p class="etape-boutons"><button type="button" class="bouton bouton--contour" data-precedent>Retour</button><button type="submit" class="bouton">Envoyer la demande</button></p>
        <p data-message-envoi role="status" tabindex="-1" hidden></p>
      </fieldset>
      <aside class="recap" aria-live="polite" data-recap>
        <p class="recap-titre">Votre demande</p>
        <dl>
          <div><dt>Dates</dt><dd data-r="dates">À choisir</dd></div>
          <div><dt>Saison</dt><dd data-r="saison">·</dd></div>
          <div><dt>Séjour</dt><dd data-r="base">·</dd></div>
          <div><dt>Suppléments</dt><dd data-r="suppl">0 €</dd></div>
          <div class="recap-total"><dt>Estimation</dt><dd data-r="total">·</dd></div>
        </dl>
        <p class="recap-note">${'Acompte de 30 % à la réservation, caution de 250 € ensuite. Le prix exact vous est confirmé par e-mail.'}</p>
      </aside>
    </form>
  </div>
</section>

<section class="conditions conteneur" id="conditions">
  <h2 data-anime="lignes">${T.conditionsTitre}</h2>
  <div class="conditions-liste" data-anime="cascade">
    ${T.conditions.map(([q, r]) => html`<details class="faq-item"><summary>${q}</summary><p>${r}</p></details>`)}
  </div>
</section>

<section class="carte-appel conteneur" id="question">
  <div class="carte-appel-boite">
    ${c.media({ nom: 'hotes', alt: 'La famille propriétaire du gîte, autour de la table du jardin', classe: 'carte-appel-media', sizes: '160px', attrs: 'data-anime="rideau"' })}
    <h2 data-anime="lignes">${T.question.titre}</h2>
    <p data-anime>${T.question.texte}</p>
    <p class="carte-appel-actions" data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a><a class="lien-fleche" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  </div>
</section>
`;
