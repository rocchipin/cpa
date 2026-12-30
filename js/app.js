'use strict';

/*
 * Site de lecture CP.
 * Une seule page : l'adresse après # indique l'écran.
 *   #/                      -> accueil
 *   #/22/mots/2             -> fiche 22, exercice « mots », partie 2
 *   #/maths/ajout/1         -> mathématique, partie 1
 *   #/chat/textes/1         -> le chat, textes 1 à 3
 *   #/ordre/mots/1          -> lettres à remettre dans l'ordre, partie 1
 * Les étoiles ne sont gardées qu'en mémoire : changer d'activité repart de 0.
 */

const PAUSE_APRES_VALIDER_MS = 500; // évite de valider deux mots d'un coup par double appui

const PAUSE_BRAVO_MS = 1200; // calcul juste : le temps de voir le dessin complété

const app = document.getElementById('app');

/* ---------- Données : découpage en parties ---------- */

// nbParties : un nombre de parties égales, ou la liste des tailles ([12, 12, 16]).
function decouper(items, nbParties) {
  if (Array.isArray(nbParties)) {
    let debut = 0;
    return nbParties.map(taille => items.slice(debut, debut += taille));
  }
  const n = Math.max(1, Math.min(nbParties || 1, items.length));
  const taille = Math.ceil(items.length / n);
  const parties = [];
  for (let i = 0; i < items.length; i += taille) parties.push(items.slice(i, i + taille));
  return parties;
}

// Textes (type 'texte') : on découpe par textes entiers, puis chaque phrase devient un écran
// qui affiche le texte jusqu'à cette phrase.
function aplatirTextes(textes) {
  return textes.flatMap(t => t.phrases.map((_, i) => ({ numero: t.numero, phrases: t.phrases, vues: i + 1 })));
}

const ACTIVITES = [];
FICHES.forEach(fiche => {
  fiche.exercices.forEach(exercice => {
    let parties;
    if (exercice.type === 'texte') {
      const textes = exercice.items.map((phrases, i) => ({ numero: i + 1, phrases }));
      parties = decouper(textes, exercice.parties).map(aplatirTextes);
    } else {
      parties = decouper(exercice.items, exercice.parties);
    }
    parties.forEach((items, i) => {
      ACTIVITES.push({
        cle: `${fiche.id}/${exercice.id}/${i + 1}`,
        fiche, exercice, items,
        partie: i + 1,
        nbParties: parties.length
      });
    });
  });
});

function lienActivite(a) { return `#/${a.cle}`; }

function nomActivite(a) {
  let nom = `${a.fiche.titre} · ${a.exercice.titre}`;
  if (a.nbParties > 1) nom += ` · Partie ${a.partie}`;
  return nom;
}

function nomBouton(a) {
  return a.nbParties > 1 ? `Partie ${a.partie}` : 'Commencer';
}

function activitesDe(fiche, exercice) {
  return ACTIVITES.filter(a => a.fiche === fiche && a.exercice === exercice);
}

function echapper(texte) {
  const div = document.createElement('div');
  div.textContent = texte;
  return div.innerHTML;
}

/* ---------- Menu ---------- */

function construireMenu() {
  const liste = document.getElementById('menu-liste');
  liste.innerHTML = FICHES.map(fiche => {
    const contenu = fiche.exercices.map((exercice, i) => {
      const acts = activitesDe(fiche, exercice);
      const separateur = i > 0 ? '<li><hr class="dropdown-divider"></li>' : '';
      if (acts.length === 1) {
        return `${separateur}<li><a class="dropdown-item" href="${lienActivite(acts[0])}">${echapper(exercice.titre)}</a></li>`;
      }
      return separateur +
        `<li><h6 class="dropdown-header">${echapper(exercice.titre)}</h6></li>` +
        acts.map(a => `<li><a class="dropdown-item" href="${lienActivite(a)}">${nomBouton(a)}</a></li>`).join('');
    }).join('');
    return `
      <li class="nav-item dropdown">
        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">${echapper(fiche.titre)}</a>
        <ul class="dropdown-menu dropdown-menu-end">${contenu}</ul>
      </li>`;
  }).join('');
}

function fermerMenu() {
  const menu = document.getElementById('menu');
  if (window.bootstrap && menu.classList.contains('show')) {
    bootstrap.Collapse.getOrCreateInstance(menu).hide();
  }
}

/* ---------- Accueil ---------- */

function afficherAccueil() {
  etat = null;
  app.innerHTML = `
    <div class="accueil">
      <h1>Choisis une activité</h1>
      ${FICHES.map(fiche => `
        <section class="fiche-bloc">
          <h2>${echapper(fiche.titre)} ${fiche.son ? `<span class="text-secondary">— son ${echapper(fiche.son)}</span>` : ''}</h2>
          ${fiche.exercices.map(exercice => `
            <div class="exercice-ligne">
              <h3>${echapper(exercice.titre)}</h3>
              ${activitesDe(fiche, exercice).map(a =>
                `<a class="btn btn-outline-success" href="${lienActivite(a)}">${nomBouton(a)}</a>`).join('')}
            </div>`).join('')}
        </section>`).join('')}
    </div>`;
}

/* ---------- Activité de lecture ---------- */

// etat.index = nombre d'éléments validés = nombre d'étoiles.
let etat = null;
let pauseJusqua = 0;

function demarrerActivite(activite) {
  // choix, message, bravo : utilisés seulement par les calculs ; muettes, connus : par les textes.
  // tuiles, places : utilisés par les mots en ordre.
  etat = { activite, index: 0, choix: null, message: '', bravo: false, muettes: false, connus: false, tuiles: null, places: [] };
  afficherActivite();
}

function valider() {
  if (!etat || etat.index >= etat.activite.items.length) return;
  if (etat.activite.exercice.type === 'calcul') { validerCalcul(); return; }
  if (etat.activite.exercice.type === 'ordre') { validerOrdre(); return; }
  if (Date.now() < pauseJusqua) return;
  pauseJusqua = Date.now() + PAUSE_APRES_VALIDER_MS;
  etat.index++;
  effacerCouleurs();
  afficherActivite();
}

function retour() {
  if (!etat || etat.index === 0 || etat.bravo) return;
  etat.index--;
  effacerChoix();
  afficherActivite();
}

function remettreAZero() {
  if (!etat) return;
  if (!confirm('Remettre les étoiles à zéro et recommencer depuis le début ?')) return;
  etat.index = 0;
  etat.bravo = false;
  effacerChoix();
  afficherActivite();
}

/* ---------- Calcul : toucher un chiffre, puis valider ---------- */

function effacerChoix() {
  etat.choix = null;
  etat.message = '';
  etat.tuiles = null;
  etat.places = [];
  effacerCouleurs();
}

// Bonne réponse : « Bravo ! », une étoile, puis l'élément suivant après une courte pause.
function reussir() {
  etat.bravo = true;
  etat.message = 'Bravo !';
  afficherActivite();
  const enCours = etat;
  setTimeout(() => {
    // Rien à faire si on a changé d'activité ou remis à zéro entre-temps.
    if (etat !== enCours || !etat.bravo) return;
    etat.bravo = false;
    etat.index++;
    effacerChoix();
    afficherActivite();
  }, PAUSE_BRAVO_MS);
}

function reponseCalcul(item) {
  const [gauche, droite] = item.sacs;
  if (item.boite === null) return gauche + droite;
  return item.boite - (gauche === null ? droite : gauche);
}

function choisirNombre(n) {
  if (!etat || etat.bravo) return;
  etat.choix = n;
  etat.message = '';
  afficherActivite();
}

function validerCalcul() {
  if (etat.bravo || etat.choix === null) return;
  if (etat.choix !== reponseCalcul(etat.activite.items[etat.index])) {
    etat.choix = null;
    etat.message = 'Essaie encore.';
    afficherActivite();
    return;
  }
  reussir();
}

function dessinCalcul(item) {
  const d = DESSINS[item.dessin];
  const nombre = (valeur, [x, y]) => valeur !== null
    ? `<text x="${x}" y="${y}">${valeur}</text>`
    : `<text x="${x}" y="${y}" class="a-trouver">${etat.choix === null ? '?' : etat.choix}</text>`;
  return `
    <p class="consigne">${echapper(item.consigne)}</p>
    <svg class="dessin" viewBox="0 0 1000 800" role="img" aria-label="Deux sacs de jetons et une boîte">
      <image href="css/maths/${item.dessin}.jpg" width="1000" height="800"/>
      ${nombre(item.sacs[0], d.sacs[0])}${nombre(item.sacs[1], d.sacs[1])}${nombre(item.boite, d.boite)}
    </svg>
    <p class="message ${etat.bravo ? 'message-bravo' : ''}" aria-live="polite">${etat.message}</p>`;
}

function clavierNombres() {
  let boutons = '';
  for (let n = 1; n <= 10; n++) {
    boutons += `<button type="button" class="btn btn-nombre ${etat.choix === n ? 'choisi' : ''}" data-nombre="${n}" ${etat.bravo ? 'disabled' : ''}>${n}</button>`;
  }
  return `<div class="nombres">${boutons}</div>`;
}

/* ---------- Mots en ordre : toucher les lettres dans l'ordre, puis valider ---------- */

// etat.tuiles : les lettres affichées, dans leur ordre de départ.
// etat.places : les numéros des tuiles posées dans les cases, dans l'ordre choisi.
function preparerTuiles(item) {
  if (etat.tuiles === null) etat.tuiles = item.lettres.slice(); // première fois : l'ordre de la fiche
}

function melangerTuiles(item) {
  let tuiles = item.lettres.slice();
  for (let essai = 0; essai < 20; essai++) {
    for (let i = tuiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tuiles[i], tuiles[j]] = [tuiles[j], tuiles[i]];
    }
    if (tuiles.join('') !== item.mot) break; // jamais déjà dans le bon ordre
  }
  etat.tuiles = tuiles;
  etat.places = [];
}

function poserTuile(id) {
  if (!etat || etat.bravo || etat.places.includes(id)) return;
  etat.places.push(id);
  etat.message = '';
  afficherActivite();
}

function retirerTuile(position) {
  if (!etat || etat.bravo) return;
  etat.places.splice(position, 1);
  afficherActivite();
}

function validerOrdre() {
  const item = etat.activite.items[etat.index];
  if (etat.bravo || etat.places.length < item.lettres.length) return;
  if (etat.places.map(id => etat.tuiles[id]).join('') !== item.mot) {
    melangerTuiles(item);
    etat.message = 'Essaie encore.';
    afficherActivite();
    return;
  }
  reussir();
}

function carteOrdre(item) {
  preparerTuiles(item);
  const inactif = etat.bravo ? 'disabled' : '';
  const cases = item.lettres.map((_, i) => {
    const id = etat.places[i];
    return id === undefined
      ? '<span class="case-vide"></span>'
      : `<button type="button" class="btn tuile tuile-placee" data-retirer="${i}" ${inactif}>${echapper(etat.tuiles[id])}</button>`;
  }).join('');
  // Une tuile posée laisse une place vide : les autres lettres ne bougent pas.
  const reserve = etat.tuiles.map((lettre, id) => etat.places.includes(id)
    ? '<span class="tuile-partie"></span>'
    : `<button type="button" class="btn tuile" data-tuile="${id}" ${inactif}>${echapper(lettre)}</button>`).join('');
  return `
    <img class="dessin-ordre" src="css/ordre/${item.dessin}.jpg" alt="">
    <div class="cases">${cases}</div>
    <div class="reserve">${reserve}</div>
    <p class="message ${etat.bravo ? 'message-bravo' : ''}" aria-live="polite">${etat.message}</p>`;
}

/* ---------- Texte : une phrase de plus à chaque « Suite » ---------- */

// Couleurs de la méthode Colo, sur demande et pour la phrase en cours seulement.
function effacerCouleurs() {
  etat.muettes = false; // jaune
  etat.connus = false;  // bleu
}

function basculerCouleur(nom) {
  etat[nom] = !etat[nom];
  afficherActivite();
}

function estMotConnu(mot) {
  return (etat.activite.exercice.motsConnus || []).includes(mot.toLowerCase());
}

// Dans les textes, {…} entoure les lettres muettes.
function phraseTexte(phrase, enCours) {
  let html = echapper(phrase);
  if (enCours && etat.connus) {
    html = html.replace(/[\p{L}{}]+/gu, mot => estMotConnu(mot) ? `<span class="connu">${mot}</span>` : mot);
  }
  return html.replace(/\{(.*?)\}/g, enCours && etat.muettes ? '<mark class="muette">$1</mark>' : '$1');
}

// Un bouton est inactif quand la phrase en cours n'a rien à montrer.
function boutonsCouleurs(item) {
  const phrase = item.phrases[item.vues - 1];
  const bouton = (nom, titre, actif) =>
    `<button type="button" class="btn btn-couleur btn-${nom}" id="btn-${nom}" data-couleur="${nom}" aria-pressed="${etat[nom]}" ${actif ? '' : 'disabled'}>${titre}</button>`;
  return `<div class="couleurs">
        ${bouton('connus', 'Mots connus', (phrase.match(/[\p{L}{}]+/gu) || []).some(estMotConnu))}
        ${bouton('muettes', 'Lettres muettes', phrase.includes('{'))}
      </div>`;
}

function carteTexte(item) {
  const phrases = item.phrases.slice(0, item.vues).map((p, i) =>
    `<p class="phrase ${i < item.vues - 1 ? 'phrase-lue' : ''}">${phraseTexte(p, i === item.vues - 1)}</p>`).join('');
  return `<div class="lecture-texte"><p class="texte-numero">Texte ${item.numero}</p>${phrases}</div>`;
}

function activiteSuivante(a) {
  const i = ACTIVITES.indexOf(a);
  const suivante = ACTIVITES[i + 1];
  return suivante && suivante.exercice === a.exercice ? suivante : null;
}

function afficherActivite() {
  const a = etat.activite;
  const total = a.items.length;
  const fini = etat.index >= total;
  const calcul = a.exercice.type === 'calcul';
  const texte = a.exercice.type === 'texte';
  const ordre = a.exercice.type === 'ordre';
  const etoiles = etat.index + (etat.bravo ? 1 : 0);

  let carte;
  let boutons;
  if (!fini) {
    const item = a.items[etat.index];
    if (calcul) carte = dessinCalcul(item);
    else if (texte) carte = carteTexte(item);
    else if (ordre) carte = carteOrdre(item);
    else carte = `<p class="texte texte-${a.exercice.type}">${echapper(item)}</p>`;
    const attendre = etat.bravo
      || (calcul && etat.choix === null)
      || (ordre && etat.places.length < item.lettres.length);
    boutons = `
      <button type="button" class="btn btn-outline-secondary btn-retour" id="btn-retour" ${etat.index === 0 || etat.bravo ? 'disabled' : ''}>← Retour</button>
      <button type="button" class="btn btn-valider" id="btn-valider" ${attendre ? 'disabled' : ''}>${texte ? 'Suite →' : 'Valider ✓'}</button>`;
  } else {
    const suivante = activiteSuivante(a);
    carte = `
      <p class="bravo">Bravo !</p>
      <p class="bravo-etoiles"><span class="etoile">★</span> ${etoiles} étoile${etoiles > 1 ? 's' : ''}</p>`;
    boutons = `
      <button type="button" class="btn btn-outline-secondary btn-retour" id="btn-retour">← Retour</button>
      ${suivante
        ? `<a class="btn btn-valider d-flex align-items-center justify-content-center" href="${lienActivite(suivante)}">Partie suivante →</a>`
        : `<a class="btn btn-valider d-flex align-items-center justify-content-center" href="#/">Menu</a>`}`;
  }

  app.innerHTML = `
    <div class="activite ${calcul && !fini ? 'activite-calcul' : ''} ${ordre && !fini ? 'activite-ordre' : ''}">
      <div class="activite-entete">
        <span class="activite-titre">${echapper(nomActivite(a))}</span>
        <span class="compteur" aria-live="polite"><span class="etoile">★</span> ${etoiles}</span>
      </div>
      <div class="carte ${texte && !fini ? 'carte-texte' : ''}">${carte}</div>
      ${calcul && !fini ? clavierNombres() : ''}
      ${texte && !fini ? boutonsCouleurs(a.items[etat.index]) : ''}
      <div class="progression">${fini ? total : etat.index + 1} / ${total}</div>
      <div class="boutons">${boutons}</div>
      <button type="button" class="btn btn-link btn-reset" id="btn-reset">Remettre à zéro</button>
    </div>`;

  const bValider = document.getElementById('btn-valider');
  if (bValider) bValider.addEventListener('click', valider);
  app.querySelectorAll('[data-nombre]').forEach(b =>
    b.addEventListener('click', () => choisirNombre(Number(b.dataset.nombre))));
  app.querySelectorAll('[data-tuile]').forEach(b =>
    b.addEventListener('click', () => poserTuile(Number(b.dataset.tuile))));
  app.querySelectorAll('[data-retirer]').forEach(b =>
    b.addEventListener('click', () => retirerTuile(Number(b.dataset.retirer))));
  app.querySelectorAll('[data-couleur]').forEach(b =>
    b.addEventListener('click', () => basculerCouleur(b.dataset.couleur)));
  document.getElementById('btn-retour').addEventListener('click', retour);
  document.getElementById('btn-reset').addEventListener('click', remettreAZero);
}

// Clavier (ordinateur) : flèche droite = valider, flèche gauche = retour.
document.addEventListener('keydown', e => {
  if (!etat) return;
  if (e.key === 'ArrowRight') valider();
  else if (e.key === 'ArrowLeft') retour();
});

/* ---------- Navigation ---------- */

function router() {
  fermerMenu();
  const cle = location.hash.replace(/^#\/?/, '');
  const activite = ACTIVITES.find(a => a.cle === cle);
  if (activite) demarrerActivite(activite);
  else afficherAccueil();
  window.scrollTo(0, 0);
}

construireMenu();
window.addEventListener('hashchange', router);
router();
