/* Les Murmures du Viroin · effets propres au client. Le socle gère l'ouverture, le voile, l'en-tête, les boucles,
   les mesures et la bibliothèque d'effets (data-anime, data-fx) ; ici seulement ce qui est propre au gîte.
   Chaque effet propre porte data-effet="nom-du-plan" dans la page. */
import { demarrer, boucle, versObjet, quand, aller as allerA, bloquerDefilement, debloquerDefilement } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ST = () => window.ScrollTrigger;

/* Déclencheur « une seule fois » : vise la section, garde son ScrollTrigger, drapeau dans onEnter. */
function uneFois(el, fn, start = 'top 78%', declencheur = el) {
  if (!el) return;
  let fait = false;
  const go = () => { if (!fait) { fait = true; fn(); } };
  if (ST()) ST().create({ trigger: declencheur, start, onEnter: go, onRefresh: (s) => { if (s.progress > 0) go(); } });
  else go();
}

/* ——— La roue de l'année (le moment de l'accueil) ——— */
function roueAnnee() {
  const roue = $('[data-roue]');
  if (!roue) return null;
  const section = roue.closest('.annee');
  const boutons = $$('.roue-mois', roue);
  const photos = $$('.roue-photo', roue);
  const fiches = $$('.mois-fiche', section);
  let idx = Math.max(0, boutons.findIndex((b) => b.getAttribute('aria-pressed') === 'true'));
  const ceMois = +(roue.dataset.ceMois ?? idx);
  const retour = $('[data-roue-retour]', section);
  let sortant = null;
  let rot = -idx * 30;
  roue.style.setProperty('--rot', rot);
  let demo = null, demoArretee = false, visible = false, attente = null, tween = null;

  const montrer = (i) => {
    if (i === idx && photos[i].classList.contains('est-actif')) return;
    const avant = photos[idx];
    idx = i;
    /* La nouvelle photo s'ouvre en cercle depuis le repère, par-dessus la précédente qui reste en place le temps de l'ouverture. */
    if (sortant && sortant !== avant) sortant.classList.remove('est-sortant');
    if (avant && avant !== photos[i]) { avant.classList.add('est-sortant'); sortant = avant; clearTimeout(avant.__t); avant.__t = setTimeout(() => avant.classList.remove('est-sortant'), 950); }
    photos[i].classList.remove('est-sortant');
    photos.forEach((p, k) => p.classList.toggle('est-actif', k === i));
    if (retour) retour.hidden = !demoArretee || i === ceMois;
    fiches.forEach((f, k) => f.classList.toggle('est-actif', k === i));
    boutons.forEach((b, k) => b.setAttribute('aria-pressed', k === i ? 'true' : 'false'));
  };
  const viser = (i) => {
    const cible = -i * 30;
    let d = ((cible - rot) % 360 + 540) % 360 - 180; /* chemin le plus court */
    return rot + d;
  };
  const aller = (i, duree = 0.9) => {
    i = (i + 12) % 12;
    montrer(i);
    const fin = viser(i);
    const o = { r: rot };
    if (tween) tween.kill();
    tween = gsap.to(o, { r: fin, duration: duree, ease: 'power3.out', overwrite: true, onUpdate: () => { rot = o.r; roue.style.setProperty('--rot', rot.toFixed(2)); } });
  };
  const arreterDemo = () => { demoArretee = true; clearInterval(demo); demo = null; clearTimeout(attente); roue.classList.add('est-touchee'); };
  if (retour) retour.addEventListener('click', () => { arreterDemo(); aller(ceMois); retour.hidden = true; boutons[ceMois].focus({ preventScroll: true }); });
  const lancerDemo = () => {
    if (demoArretee || demo) return;
    attente = setTimeout(() => { if (!demoArretee && visible && !demo) { aller(idx + 1, 1.1); demo = setInterval(() => { if (visible) aller(idx + 1, 1.1); }, 3200); } }, 1800);
  };

  boutons.forEach((b, i) => {
    b.addEventListener('click', (e) => { if (roue.__glisse) { e.preventDefault(); return; } arreterDemo(); aller(i); });
    b.addEventListener('keydown', (e) => {
      const pas = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!pas) return;
      e.preventDefault(); arreterDemo();
      const n = (idx + pas + 12) % 12; aller(n); boutons[n].focus();
    });
  });

  /* Glisser pour tourner : l'angle du pointeur autour du centre fait tourner la roue, le mois le plus proche s'allume. */
  let dep = null;
  const angle = (e, r) => Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI;
  roue.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    arreterDemo();
    const r = roue.getBoundingClientRect();
    dep = { a: angle(e, r), r, x: e.clientX, y: e.clientY, bouge: false, id: e.pointerId };
    roue.__glisse = false;
  });
  roue.addEventListener('pointermove', (e) => {
    if (!dep || e.pointerId !== dep.id) return;
    if (!dep.bouge && Math.hypot(e.clientX - dep.x, e.clientY - dep.y) < 7) return;
    if (!dep.bouge) { dep.bouge = true; roue.__glisse = true; roue.classList.add('en-main'); try { roue.setPointerCapture(e.pointerId); } catch {} if (tween) tween.kill(); }
    const a = angle(e, dep.r);
    let d = a - dep.a; if (d > 180) d -= 360; if (d < -180) d += 360;
    dep.a = a; rot += d;
    roue.style.setProperty('--rot', rot.toFixed(2));
    montrer(((Math.round(-rot / 30) % 12) + 12) % 12);
  });
  const finir = () => {
    if (!dep) return;
    const bouge = dep.bouge; dep = null; roue.classList.remove('en-main');
    if (bouge) { aller(((Math.round(-rot / 30) % 12) + 12) % 12, 0.6); setTimeout(() => { roue.__glisse = false; }, 50); }
  };
  roue.addEventListener('pointerup', finir);
  roue.addEventListener('pointercancel', finir);

  if (ST()) ST().create({ trigger: section, start: 'top 40%', end: 'bottom 60%', onToggle: (s) => { visible = s.isActive; if (visible) lancerDemo(); } });
  return { aller };
}


/* ——— Accueil : ouverture ——— */
function ouvertureAccueil() {
  const img = $('.ouv-accueil-media img');
  const past = $('.pastille-mois');
  if (img) boucle(img, (dt, t) => { img.style.transform = `translate3d(${(Math.sin(t * 0.35) * 1.4).toFixed(3)}%, 0, 0) scale(${(1.06 + Math.sin(t * 0.5) * 0.03).toFixed(4)})`; });
  /* Feuilles et pétales du verger qui tombent doucement sur l'ouverture. */
  const cv = $('[data-feuilles]');
  if (cv) {
    const ctx = cv.getContext('2d');
    const couleurs = ['#C9D88B', '#E8D27A', '#F4F1E6', '#9DBB6E', '#E9B98C'];
    let W = 0, H = 0, dpr = 1, f = [];
    const taille = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      const n = W < 760 ? 10 : 18;
      f = Array.from({ length: n }, (_, i) => ({ x: Math.random() * W, y: Math.random() * H, v: 18 + Math.random() * 26, a: Math.random() * 6.28, va: (Math.random() - 0.5) * 1.6, s: 6 + Math.random() * 9, ph: Math.random() * 6.28, c: couleurs[i % couleurs.length] }));
    };
    taille(); new ResizeObserver(taille).observe(cv);
    boucle(cv, (dt, t) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      f.forEach((p) => {
        p.y += p.v * dt; p.x += Math.sin(t * 0.8 + p.ph) * 22 * dt + 8 * dt; p.a += p.va * dt;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        if (p.x > W + 20) p.x = -20;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, 0.45 + 0.35 * Math.abs(Math.sin(t * 1.4 + p.ph)));
        ctx.globalAlpha = 0.85; ctx.fillStyle = p.c; ctx.beginPath(); ctx.ellipse(0, 0, p.s, p.s * 0.48, 0, 0, 6.283); ctx.fill(); ctx.restore();
      });
    });
  }
  if (past) boucle(past, (dt, t) => { past.style.setProperty('--tourne', `${(t * 6) % 360}deg`); });
}

/* ——— Accueil : petites animations ——— */
function lits() { const el = $('[data-effet="lits"]'); if (!el) return; uneFois(el, () => el.classList.add('lits-poses'), 'top 85%', el.closest('.maison-texte') || el); }
function distances() { const el = $('[data-effet="distances"]'); if (!el) return; uneFois(el, () => el.classList.add('apied-vu'), 'top 75%', el.closest('section')); }
function frise() { const el = $('[data-effet="frise"]'); if (!el) return; uneFois(el, () => el.classList.add('frise-vue'), 'top 85%', el.closest('.hotes-texte') || el); }
function pictos() {
  $$('[data-effet="pictos"]').forEach((svg, i) => {
    const part = $('.pq-bouge', svg);
    if (!part || !gsap) return;
    const cle = svg.closest('.pq').className.match(/pq--(\w+)/)?.[1];
    const tl = gsap.timeline({ paused: true });
    if (cle === 'velo') tl.fromTo(part, { rotation: 0 }, { rotation: 360, duration: 1.4, ease: 'power2.inOut', transformOrigin: '50% 50%' });
    else if (cle === 'peche') tl.fromTo(part, { y: 6, rotation: 10 }, { y: -8, rotation: -14, duration: 0.45, ease: 'power2.out', yoyo: true, repeat: 1, transformOrigin: '50% 50%' });
    else if (cle === 'chiens') tl.fromTo(part, { rotation: -20 }, { rotation: 20, duration: 0.22, yoyo: true, repeat: 5, ease: 'sine.inOut', transformOrigin: '0% 100%' });
    else if (cle === 'rando') tl.fromTo(part, { y: 10, scale: 0.6 }, { y: 0, scale: 1, duration: 0.8, ease: 'back.out(2)', transformOrigin: '50% 50%' });
    else tl.fromTo(part, { y: 0 }, { y: -6, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' });
    uneFois(svg, () => setTimeout(() => tl.play(0), 300 + i * 160), 'top 85%', svg.closest('.pourqui-liste'));
    svg.closest('.pq').addEventListener('pointerenter', () => tl.play(0));
  });
}

/* Pour qui, sur téléphone : les cartes défilent de côté, les points suivent. */
function pointsPourQui() {
  const l = $('.pourqui-liste'), pts = $$('.pq-points span');
  if (!l || !pts.length) return;
  /* Atteignable au clavier seulement quand la liste défile de côté (téléphone). */
  const clavier = () => { if (l.scrollWidth > l.clientWidth + 2) l.tabIndex = 0; else l.removeAttribute('tabindex'); };
  clavier(); new ResizeObserver(clavier).observe(l);
  let f = 0;
  l.addEventListener('scroll', () => { cancelAnimationFrame(f); f = requestAnimationFrame(() => {
    const cartes = $$('.pq', l);
    let k = Math.round(l.scrollLeft / Math.max(1, (cartes[1]?.offsetLeft ?? 1) - cartes[0].offsetLeft));
    if (l.scrollLeft + l.clientWidth >= l.scrollWidth - 4) k = cartes.length - 1;
    pts.forEach((p, j) => p.classList.toggle('est-actif', j === k));
  }); }, { passive: true });
}
/* À pied : un petit marcheur descend le chemin au fil du défilement, chaque distance s'allume à son passage. */
function marche() {
  const ch = $('[data-effet="marche"]');
  if (!ch || !ST()) return;
  const m = $('.apied-marcheur', ch), items = $$('.apied-liste li', ch);
  let t = 0;
  const poser = (p) => {
    const y = 8 + p * Math.max(0, ch.offsetHeight - 50);
    m.style.setProperty('--y', `${y.toFixed(1)}px`);
    items.forEach((li) => li.classList.toggle('est-atteint', li.offsetTop + 18 <= y + 4));
  };
  ST().create({ trigger: ch, start: 'top 65%', end: 'bottom 55%', onUpdate: (s) => { poser(s.progress); m.classList.add('en-marche'); clearTimeout(t); t = setTimeout(() => m.classList.remove('en-marche'), 220); }, onRefresh: (s) => poser(s.progress) });
}

/* ——— Pages intérieures : petites animations (déclarées ici, chacune ne fait rien si son élément manque) ——— */
function petitesAnimations() {
  lits(); distances(); frise(); pictos(); pointsPourQui(); marche();
  /* Le gîte : deux lits de 90 se rapprochent en un lit double, puis s'écartent. */
  const rap = $('[data-effet="lits-rapproches"]');
  if (rap && gsap) {
    const [g, d] = $$('.lr-lit', rap);
    const tl = gsap.timeline({ paused: true, repeat: -1, repeatDelay: 1.6, yoyo: true });
    tl.fromTo(g, { x: 0 }, { x: 16, duration: 1, ease: 'power2.inOut' }, 0.4)
      .fromTo(d, { x: 0 }, { x: -16, duration: 1, ease: 'power2.inOut' }, 0.4)
      .fromTo($('.lr-couette', rap), { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 1.3)
      .set($('.lr-etiquette--simples', rap), { visibility: 'hidden' }, 0.5)
      .set($('.lr-etiquette--double', rap), { visibility: 'visible' }, 1.3);
    boucle(rap, () => {});
    if (ST()) ST().create({ trigger: rap, start: 'top 85%', end: 'bottom 15%', onToggle: (s) => (s.isActive ? tl.play() : tl.pause()) });
  }
  /* Le gîte : l'ouverture, les repères qui comptent sont gérés par data-compteur ; la photo glisse en place. */
  /* Tarifs : le tampon « charges comprises » se pose sur le prix. */
  const tampon = $('[data-effet="tampon"]');
  if (tampon) uneFois(tampon, () => tampon.classList.add('tampon-pose'), 'top 90%', tampon.closest('section'));
  /* Autour : le sentier pointillé se dessine d'un groupe de distances à l'autre. */
  $$('[data-effet="sentier"]').forEach((el) => {
    if (!gsap || !ST()) return;
    gsap.fromTo(el, { '--trace': 0 }, { '--trace': 1, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top 70%', end: 'bottom 60%', scrub: 0.6 } });
  });
  /* Autour : la vapeur du train. */
  const vap = $('[data-effet="vapeur"]');
  if (vap) boucle(vap, (dt, t) => { $$('.vapeur-b', vap).forEach((b, i) => { const p = ((t * 0.35 + i / 3) % 1); b.style.transform = `translate(${(p * 18).toFixed(1)}px, ${(-p * 34).toFixed(1)}px) scale(${(0.5 + p * 1.1).toFixed(2)})`; b.style.opacity = (Math.sin(p * Math.PI) * 0.9).toFixed(2); }); });
  /* Contact : une onde part du point du gîte sur la carte. */
  const onde = $('[data-effet="onde-carte"]');
  if (onde) boucle(onde, (dt, t) => { $$('.onde-cercle', onde).forEach((c, i) => { const p = ((t * 0.4 + i / 3) % 1); c.setAttribute('r', (4 + p * 70).toFixed(1)); c.style.opacity = (1 - p).toFixed(2); }); });
  /* Le gîte : les pictogrammes des équipements se dessinent. */
  const des = $('[data-effet="dessins"]');
  if (des) uneFois(des, () => des.classList.add('dessine'), 'top 80%', des.closest('section'));
  /* Tarifs : les douze mois se remplissent de leur couleur de saison. */
  const ab = $('[data-effet="barre-saisons"]');
  if (ab) uneFois(ab, () => ab.classList.add('ab-vue'), 'top 85%', ab);
}

/* ——— Le gîte : visionneuse de la galerie (agrandir, précédente, suivante, glisser, Échap) ——— */
function visionneuse() {
  const dlg = $('[data-visionneuse]'), liens = $$('[data-agrandir]');
  if (!dlg || !liens.length || !dlg.showModal) return;
  const img = $('img', dlg), leg = $('[data-v-legende]', dlg), cpt = $('[data-v-compte]', dlg);
  let k = 0, retourFocus = null;
  const montrer = (n, sens = 0) => {
    k = (n + liens.length) % liens.length;
    const a = liens[k];
    img.src = a.getAttribute('href'); img.alt = a.dataset.alt || '';
    leg.textContent = a.dataset.alt || ''; cpt.textContent = `${k + 1} / ${liens.length}`;
    if (gsap && sens) gsap.fromTo(img, { x: sens * 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
  };
  const ouvrir = (n) => {
    retourFocus = liens[n];
    montrer(n);
    dlg.showModal(); bloquerDefilement('visionneuse');
    const r = liens[n].getBoundingClientRect(), f = img.getBoundingClientRect();
    if (gsap && f.width) gsap.fromTo(img, { x: r.left + r.width / 2 - (f.left + f.width / 2), y: r.top + r.height / 2 - (f.top + f.height / 2), scale: r.width / f.width, opacity: 0.6 }, { x: 0, y: 0, scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' });
  };
  const fermer = () => { if (dlg.open) dlg.close(); };
  dlg.addEventListener('close', () => { debloquerDefilement('visionneuse'); if (retourFocus) retourFocus.focus({ preventScroll: true }); });
  liens.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); ouvrir(n); }));
  $('[data-v-prec]', dlg).addEventListener('click', () => montrer(k - 1, -1));
  $('[data-v-suiv]', dlg).addEventListener('click', () => montrer(k + 1, 1));
  $('[data-v-fermer]', dlg).addEventListener('click', fermer);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fermer(); });
  dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') montrer(k + 1, 1); if (e.key === 'ArrowLeft') montrer(k - 1, -1); });
  let x0 = null;
  img.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  img.addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 45) montrer(k + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1); });
}


/* ——— Tarifs : calendrier (démonstration), demande en trois étapes, récapitulatif ——— */
const SAISON_MOIS = ['b', 'b', 'b', 'm', 'm', 'm', 'h', 'h', 'm', 'm', 'b', 'b'];
const NOMS_SAISON = { b: 'Basse saison', m: 'Moyenne saison', h: 'Haute saison' };
const NOMS_MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const euros = (n) => `${n} €`;
function aujourdhuiGite() {
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).map((x) => [x.type, x.value]));
    return new Date(+p.year, +p.month - 1, +p.day);
  } catch { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
}
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const lireIso = (v) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };

function tarifs() {
  const form = $('[data-etapes]');
  if (!form) return;
  const auj = aujourdhuiGite();
  const arr = $('#f-arrivee', form), dep = $('#f-depart', form), formule = $('#f-formule', form);
  arr.min = iso(auj); dep.min = iso(auj);
  const cal = $('[data-calendrier]');
  let vue = new Date(auj.getFullYear(), auj.getMonth(), 1);
  /* Mois choisi sur la roue de l'accueil (?mois=5) ou sur la barre des saisons : premier week-end à venir de ce mois-là. */
  const choisirMois = (m, ou) => {
    let an = auj.getFullYear(); if (m - 1 < auj.getMonth()) an++;
    const d = new Date(an, m - 1, 1);
    while (d.getDay() !== 5 || d < auj) d.setDate(d.getDate() + 1);
    arr.value = iso(d); const fin = new Date(d); fin.setDate(d.getDate() + 2); dep.value = iso(fin);
    const aide = $('[data-mois-choisi]', form);
    aide.textContent = `Mois choisi ${ou}\u00a0: ${NOMS_MOIS[m - 1]}. Premier week-end proposé, à changer si besoin.`; aide.hidden = false;
    return d;
  };
  const mois = +new URLSearchParams(location.search).get('mois');
  if (mois >= 1 && mois <= 12) choisirMois(mois, 'sur la roue');
  $$('[data-mois-lien]').forEach((a) => {
    if (+a.dataset.moisLien === auj.getMonth() + 1) a.closest('li').classList.add('est-ce-mois');
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const d = choisirMois(+a.dataset.moisLien, 'sur la barre des saisons');
      vue = new Date(d.getFullYear(), d.getMonth(), 1); rendre(); recap();
      history.replaceState(history.state, '', `${location.pathname}?mois=${a.dataset.moisLien}#demande`);
      allerA($('#demande'));
    });
  });
  /* Calendrier : nuits « réservées » d'exemple, toujours les mêmes pour une date donnée. */
  const exemplePris = (d) => { const n = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate(); return (n % 11 === 3) || (d.getDay() === 6 && n % 3 === 0) || (d.getDay() === 5 && n % 3 === 0); };
  const rendre = () => {
    if (!cal) return;
    $('[data-cal-titre]', cal).textContent = `${NOMS_MOIS[vue.getMonth()].replace(/^./, (x) => x.toUpperCase())} ${vue.getFullYear()}`;
    const g = $('[data-cal-grille]', cal);
    const a = lireIso(arr.value), b = lireIso(dep.value);
    let h = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((j) => `<span class="cal-j" aria-hidden="true">${j}</span>`).join('');
    const decal = (new Date(vue).getDay() + 6) % 7;
    for (let i = 0; i < decal; i++) h += '<span class="cal-vide"></span>';
    const nb = new Date(vue.getFullYear(), vue.getMonth() + 1, 0).getDate();
    for (let j = 1; j <= nb; j++) {
      const d = new Date(vue.getFullYear(), vue.getMonth(), j);
      const passe = d < auj, pris = !passe && exemplePris(d);
      const choix = a && ((b && d >= a && d <= b) || (!b && +d === +a));
      const cls = ['cal-case', pris && 'est-pris', choix && 'est-choix', +d === +auj && 'est-aujourdhui'].filter(Boolean).join(' ');
      const lib = `${j} ${NOMS_MOIS[d.getMonth()]}${passe ? ', passé' : pris ? ', réservé (exemple)' : ''}${choix ? ', choisi' : ''}`;
      h += `<button type="button" class="${cls}" style="--i:${j}" data-jour="${iso(d)}" aria-label="${lib}"${passe || pris ? ' disabled' : ''}${choix ? ' aria-pressed="true"' : ''}>${j}</button>`;
    }
    g.innerHTML = h;
    $('[data-cal-prec]', cal).disabled = vue <= new Date(auj.getFullYear(), auj.getMonth(), 1);
  };
  if (cal) {
    $('[data-cal-prec]', cal).addEventListener('click', () => { vue = new Date(vue.getFullYear(), vue.getMonth() - 1, 1); rendre(); });
    $('[data-cal-suiv]', cal).addEventListener('click', () => { vue = new Date(vue.getFullYear(), vue.getMonth() + 1, 1); rendre(); });
    $('[data-cal-grille]', cal).addEventListener('click', (e) => {
      const b = e.target.closest('[data-jour]'); if (!b || b.disabled) return;
      const d = lireIso(b.dataset.jour), a = lireIso(arr.value), f = lireIso(dep.value);
      if (!a || f || d <= a) { arr.value = iso(d); dep.value = ''; } else { dep.value = iso(d); }
      rendre(); recap();
    });
    if (mois >= 1) { const a = lireIso(arr.value); if (a) vue = new Date(a.getFullYear(), a.getMonth(), 1); }
    rendre();
    uneFois(cal, () => cal.classList.add('cal-vu'), 'top 85%', cal.closest('section'));
  }
  /* Récapitulatif en direct. */
  const r = (k) => $(`[data-r="${k}"]`, form);
  const nb = (n) => Math.max(0, parseInt($(`[name="${n}"]`, form).value, 10) || 0);
  function recap() {
    const a = lireIso(arr.value), b = lireIso(dep.value);
    const fmt = (d) => `${d.getDate()} ${NOMS_MOIS[d.getMonth()]}`;
    r('dates').textContent = a && b ? `${fmt(a)} → ${fmt(b)}` : a ? `${fmt(a)} → ?` : 'À choisir';
    const s = a ? SAISON_MOIS[a.getMonth()] : null;
    r('saison').textContent = s ? NOMS_SAISON[s] : '·';
    const nuits = a && b ? Math.round((b - a) / 864e5) : 0;
    let base = null;
    if (s && formule.value === 'weekend' && nuits > 0 && nuits <= 3 && s !== 'm') base = s === 'h' ? 290 : 240;
    r('base').textContent = base ? euros(base) : s ? 'Sur demande' : '·';
    const pers = nb('adultes') + nb('enfants');
    let sup = 0;
    if ($('[name="nettoyage"]', form).checked) sup += 60;
    if ($('[name="lit"]', form).checked) sup += 15 * pers;
    if ($('[name="bain"]', form).checked) sup += 10 * pers;
    if (nb('chiens') > 0) sup += 20;
    r('suppl').textContent = euros(sup);
    r('total').textContent = base ? euros(base + sup) : s ? `Sur demande + ${euros(sup)}` : '·';
    const trop = pers > 8 || nb('bebe') > 1 || nb('chiens') > 2;
    $('[data-erreur-capacite]', form).hidden = !trop;
    return !trop;
  }
  form.addEventListener('input', recap); form.addEventListener('change', () => { recap(); rendre(); });
  recap();
  /* Étapes : la suivante n'ouvre que si les champs de l'étape sont remplis. */
  const etapes = $$('[data-etape]', form), fils = $$('[data-etape-fil]', form);
  let n = 0;
  const montrerEtape = (k) => {
    const h0 = form.offsetHeight;
    etapes.forEach((e, i) => { e.hidden = i !== k; });
    fils.forEach((f, i) => (i === k ? f.setAttribute('aria-current', 'step') : f.removeAttribute('aria-current')));
    n = k;
    if (gsap) gsap.fromTo(etapes[k], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.35, clearProps: 'transform,opacity' });
    const champ = $('input, select, textarea', etapes[k]); if (champ) champ.focus({ preventScroll: true });
    if (Math.abs(form.offsetHeight - h0) > 2 && form.getBoundingClientRect().top < 0) form.scrollIntoView({ block: 'start' });
  };
  const verifierEtape = (k) => {
    let ok = true;
    $$('[required]', etapes[k]).forEach((c) => {
      const vide = !(c.value || '').trim();
      let p = c.parentElement.querySelector('.champ-erreur');
      if (vide) { if (!p) { p = document.createElement('p'); p.className = 'champ-erreur'; p.setAttribute('aria-live', 'polite'); p.id = 'err-' + c.id; c.parentElement.appendChild(p); c.setAttribute('aria-describedby', p.id); } p.textContent = 'Ce champ est à remplir.'; c.setAttribute('aria-invalid', 'true'); if (ok) c.focus(); ok = false; }
      else if (p) { p.textContent = ''; c.removeAttribute('aria-invalid'); }
    });
    if (k === 0 && ok) { const a = lireIso(arr.value), b = lireIso(dep.value); if (a && b && b <= a) { ok = false; dep.focus(); } }
    if (k === 1 && !recap()) ok = false;
    return ok;
  };
  $$('[data-suivant]', form).forEach((b) => b.addEventListener('click', () => { if (verifierEtape(n)) montrerEtape(n + 1); }));
  $$('[data-precedent]', form).forEach((b) => b.addEventListener('click', () => montrerEtape(n - 1)));
}

/* ——— Autour : filtres par envie et par rayon, gardés dans l'adresse ——— */
function filtresAutour() {
  const zone = $('[data-filtres]'), liste = $('[data-lieux]');
  if (!zone || !liste) return;
  const ORDRE = { pied: 0, r15: 1, r35: 2 };
  const p = new URLSearchParams(location.search);
  let envie = p.get('envie') || '', rayon = p.get('rayon') || '';
  const appliquer = (anime) => {
    $$('[data-filtre-envie]', zone).forEach((b) => b.setAttribute('aria-pressed', b.dataset.filtreEnvie === envie ? 'true' : 'false'));
    $$('[data-filtre-rayon]', zone).forEach((b) => b.setAttribute('aria-pressed', b.dataset.filtreRayon === rayon ? 'true' : 'false'));
    let vus = 0;
    $$('.lieu', liste).forEach((li) => {
      const ok = (!envie || li.dataset.envie === envie) && (!rayon || ORDRE[li.dataset.rayon] <= ORDRE[rayon]);
      li.classList.toggle('est-cache', !ok);
      if (ok) { vus++; if (anime && gsap) gsap.fromTo(li, { opacity: 0 }, { opacity: 1, duration: 0.35, clearProps: 'opacity' }); }
    });
    $$('.lieux-groupe', liste).forEach((g) => { g.hidden = !$('.lieu:not(.est-cache)', g); });
    $('[data-lieux-vide]').hidden = vus > 0;
    const q = new URLSearchParams(location.search);
    envie ? q.set('envie', envie) : q.delete('envie'); rayon ? q.set('rayon', rayon) : q.delete('rayon');
    history.replaceState(history.state, '', location.pathname + (q.toString() ? `?${q}` : '') + location.hash);
  };
  zone.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('filtreEnvie' in b.dataset) envie = b.dataset.filtreEnvie; else rayon = b.dataset.filtreRayon;
    appliquer(true);
  });
  appliquer(false);
}

/* ——— Ouverture des pages intérieures (intro ou voile) ——— */
function partiesOuverture() { return $$('.ouv-part'); }
function jouerTitre(tl, t0) {
  const h1 = $('main h1[data-anime="gsap"]');
  if (!h1) return;
  tl.fromTo(h1, { y: 28, opacity: 0, clipPath: 'inset(0% -6% 100% -6%)' }, { y: 0, opacity: 1, clipPath: 'inset(-12% -6% -18% -6%)', duration: 0.9, ease: 'power3.out', clearProps: 'clipPath' }, t0);
  const parts = partiesOuverture();
  if (parts.length) tl.fromTo(parts, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, t0 + 0.15);
  tl.call(() => { $$('.ouv-accueil, .ouv-page').forEach((s) => s.classList.add('ouv-fini')); h1.classList.add('vu'); }, null, t0 + 0.95);
}

demarrer({
  preparer() {
    [roueAnnee, ouvertureAccueil, petitesAnimations, visionneuse, tarifs, filtresAutour].forEach((f) => { try { f(); } catch (err) { console.error('[site]', f.name, err); } });
  },
  /* Intro : le logo, le nom puis le fil d'eau ; le logo glisse jusqu'à l'objet d'ouverture de la page (la pastille du mois
     sur l'accueil) et le panneau s'ouvre en cercle depuis lui ; le titre arrive pendant l'ouverture. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-logo', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 0)
      .fromTo('.ouverture-nom', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55 }, 0.1)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' }, 0.3)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.4 }, 0.45)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.9);
    versObjet(tl, { a: 1.0 });
    jouerTitre(tl, 1.5);
    return tl;
  },
  etatFinal() {
    $$('.ouv-accueil, .ouv-page').forEach((s) => s.classList.add('ouv-fini'));
    $$('main h1[data-anime="gsap"]').forEach((h) => h.classList.add('vu'));
    $$('.couchages, .apied-liste, .frise, [data-effet="dessins"], [data-effet="barre-saisons"]').forEach((el) => el.classList.add('lits-poses', 'apied-vu', 'frise-vue', 'dessine', 'ab-vue'));
    if (gsap) gsap.set('main h1[data-anime="gsap"], .ouv-part', { clearProps: 'transform,opacity,clipPath' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    jouerTitre(tl, 0.12);
  },
});
