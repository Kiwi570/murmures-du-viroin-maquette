/* Page 404 : un sentier dans la brume. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ouv-page" id="debut">
  ${c.media({ nom: 'introuvable', alt: 'Un sentier dans les herbes sèches, dans la brume du matin', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="introuvable-texte">
    <p class="ouv-part">404</p>
    <h1 data-anime="gsap">${c.t('introuvable.titre')}</h1>
    <p class="ouv-part" data-info-cle>${c.t('introuvable.texte')}</p>
    <p class="ouv-part">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('le-gite', { classe: 'lien-fleche lien-fleche--clair', texte: c.t('introuvable.gite') })}</p>
  </div>
</section>
`;
