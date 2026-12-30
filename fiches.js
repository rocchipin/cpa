/*
 * Données des fiches de lecture.
 *
 * Le contenu pédagogique est recopié des fiches papier (dossier images/),
 * dans l'ordre de la fiche. Ne pas le modifier sans l'accord du parent.
 *
 * Pour ajouter une fiche : ajouter un objet dans FICHES, sans toucher au code.
 *   id        : numéro de la fiche (sert dans l'adresse : #/22/mots/1)
 *   titre     : nom affiché dans le menu
 *   son       : son étudié (affiché sur l'accueil)
 *   exercices : liste des activités de lecture
 *     id      : identifiant court, sans espace ni accent
 *     titre   : nom affiché
 *     type    : 'syllabe' | 'mot' | 'phrase' (règle la taille du texte)
 *     parties : en combien de parties découper la liste (1 = pas de découpage)
 *     items   : les éléments à lire, un par écran, dans l'ordre
 *
 * Activité de textes (type 'texte') : une phrase de plus à chaque « Suite ».
 *   items     : liste de textes ; chaque texte est la liste de ses phrases
 *   {…}       : lettres muettes, surlignées en jaune avec le bouton « Lettres muettes »
 *   parties   : en combien de parties découper les textes (un texte n'est jamais coupé)
 *
 *   motsConnus : mots entourés en bleu avec le bouton « Mots connus », en minuscules
 *
 * Activité de mots en ordre (type 'ordre') : un dessin, des lettres à remettre dans l'ordre.
 *   mot       : le mot à former (comparé aux lettres mises bout à bout)
 *   dessin    : nom de l'image dans css/ordre/ (découpée dans images/ordre_N.jpg)
 *   lettres   : les cases de la fiche, dans l'ordre de la fiche (« ch », « vr » restent ensemble)
 *
 * Activité de calcul (type 'calcul') : un dessin par écran, un nombre à trouver.
 *   parties   : liste du nombre de calculs par partie, pour ne pas couper une fiche en deux
 *   dessin    : nom du dessin (voir DESSINS)
 *   sacs      : nombre écrit sur le sac de gauche, puis de droite
 *   boite     : nombre écrit dans la boîte
 *   null      : le nombre à trouver (un seul par calcul)
 */

// Consignes recopiées des fiches.
const BOITE = 'Ecris le nombre de jetons dans la boîte.';
const SAC = 'Ecris le nombre de jetons que l\'enfant met.';
const JETONS = 'Ecris le nombre de jetons.';

// Dessins découpés dans les fiches (css/maths/, 1000 x 800) et centre de chaque nombre [x, y].
const DESSINS = {
  vert:   { sacs: [[402, 378], [568, 400]], boite: [535, 712] },
  bleu:   { sacs: [[442, 412], [582, 412]], boite: [537, 718] },
  jaune:  { sacs: [[398, 428], [562, 432]], boite: [525, 730] },
  rouge:  { sacs: [[432, 372], [570, 405]], boite: [493, 706] },
  orange: { sacs: [[390, 330], [556, 352]], boite: [545, 680] },
  rose:   { sacs: [[395, 375], [555, 362]], boite: [521, 686] },
  rouge2: { sacs: [[425, 380], [562, 378]], boite: [522, 720] },
  bleu2:  { sacs: [[430, 350], [588, 350]], boite: [568, 728] }
};

const FICHES = [
  {
    id: '18',
    titre: 'Fiche 18',
    son: '[r]',
    exercices: [
      {
        id: 'syllabes',
        titre: 'Syllabes',
        type: 'syllabe',
        parties: 3,
        items: [
          'ra', 're', 'ri', 'ro', 'ru', 'reau', 'ry', 'rau', 'rî',
          'ral', 'ril', 'rol', 'rul', 'raul', 'ryl', 'reaul', 'ram', 'rim', 'rom', 'rym',
          'rum', 'reaum', 'ar', 'ir', 'or', 'ur', 'aur', 'yr', 'eaur', 'arr', 'irr', 'orr',
          'urr', 'aurr', 'yrr', 'tar', 'taur', 'tyr', 'turr', 'mar', 'mir', 'tor', 'rap',
          'por', 'iro', 'ryt', 'urra', 'yrro', 'tirre', 'tarri', 'torre', 'turry'
        ]
      },
      {
        id: 'mots',
        titre: 'Mots et phrases',
        type: 'mot',
        parties: 3,
        items: [
          'la rue', 'un mur', 'un rat', 'une mare', 'rire',
          'une armure', 'des rames', 'un rameau', 'un râteau', 'partir',
          'des larmes', 'une marmite', 'la porte', 'Je vais dans le préau.',
          // « la trousse », « une parure » et « un cartable » sont ajoutés à la main sur la fiche.
          'une marmotte', 'la Terre', 'une tarte', 'la trousse',
          'une pelure de pomme de terre', 'une parure', 'un cartable',
          'des milliards de dollars', 'Il tire au but.', 'Elle a la parole.'
        ]
      }
    ]
  },
  {
    id: '19',
    titre: 'Fiche 19',
    son: '[tr] [pr]',
    exercices: [
      {
        id: 'syllabes',
        titre: 'Syllabes',
        type: 'syllabe',
        parties: 3,
        items: [
          // [tr]
          'tra', 'tro', 'tre', 'tri', 'trô', 'tru', 'trau', 'try', 'treau',
          'tral', 'trim', 'trup', 'trap', 'trip', 'tram', 'trop', 'tril', 'trol',
          // [pr]
          'pry', 'pra', 'preau', 'pre', 'pri', 'pro', 'pru', 'prau', 'prâ',
          'pryl', 'prol', 'prul', 'pral', 'prat', 'prot', 'prit', 'pram', 'prim'
        ]
      },
      {
        id: 'mots',
        titre: 'Mots et phrases',
        type: 'mot',
        parties: 3,
        items: [
          'le préau', 'C\'est pratique', 'Je trie.',
          'une mûre', 'une prune', 'une truie', 'un titre',
          'le rythme', 'les primates', 'une truite', 'un plâtre',
          'des ratures', 'une parure', 'les prix', 'une martre',
          'Je suis en retard.', 'Il a pris ma montre.', 'C\'est triste.',
          'un porc', 'C\'est de l\'eau pure.', 'C\'est trop rare.',
          'une alarme', 'un marteau', 'le métro', 'un parapluie',
          'L\'as-tu attrapé ?', 'Il tripote une poterie.', 'Elle prie.',
          'une trappe', 'C\'est propre.', 'Elle triture la pâte à tarte.'
        ]
      }
    ]
  },
  {
    id: '21',
    titre: 'Fiche 21',
    son: '[k]',
    exercices: [
      {
        id: 'syllabes',
        titre: 'Syllabes',
        type: 'syllabe',
        parties: 3,
        items: [
          'ca', 'co', 'cu', 'cô', 'cou', 'cau', 'qua', 'quo',
          'que', 'qui', 'quau', 'quou', 'quy', 'ka', 'ke', 'keau', 'kou', 'ky', 'ku',
          'kau', 'ki', 'ko', 'ac', 'oc', 'uc', 'ouc', 'ic', 'auc', 'aque', 'aqui', 'iqua',
          'ique', 'oque', 'oqua', 'oqui', 'uque', 'uqua', 'uqui', 'uquo', 'ik', 'ok',
          'ak', 'uk', 'ouk', 'auk', 'cka', 'cki', 'cke', 'cku', 'cko', 'cky', 'ack', 'ick',
          'ock', 'uck', 'ouck', 'oq', 'acc', 'iq', 'ucc', 'ouq', 'occ', 'coc', 'cac'
        ]
      }
    ]
  },
  {
    id: '22',
    titre: 'Fiche 22',
    son: '[k]',
    exercices: [
      {
        id: 'syllabes',
        titre: 'Syllabes',
        type: 'syllabe',
        parties: 3,
        items: [
          'que', 'ky', 'ock', 'cui', 'auck', 'quy',
          'cac', 'quik', 'cuc', 'couc', 'coc', 'cui', 'cra', 'cro', 'cri', 'cru',
          'cry', 'crau', 'cre', 'crou', 'car', 'cor', 'cur', 'cla', 'cal', 'clu', 'cul',
          'clo', 'col', 'cly', 'clou', 'coul', 'clau', 'caul', 'kak', 'kik', 'cok'
        ]
      },
      {
        id: 'mots',
        titre: 'Mots',
        type: 'mot',
        parties: 3,
        items: [
          'Coucou !', 'un couteau', 'un côté', 'un clou', 'un lac',
          'tic-tac', 'une tactique', 'une claque', 'une cloque', 'clic-clac',
          'une piqûre de moustique', 'Ça pique !', 'un coup de marteau',
          'un autocar', 'du karaté', 'une coupure', 'une cape', 'un colis',
          'Toc ! toc ! toc !', 'un micro', 'pratique', 'des carreaux', 'du sucre',
          'La poule picore.',
          'Un kilo de kakis coûte quatre euros.',
          // Sur la fiche, « champagne » est une image : mot écrit en entier, à valider.
          'une coupe de champagne', 'un macaque',
          'une querelle', 'la coque du bateau', 'des koalas'
        ]
      }
    ]
  },
  {
    id: 'revisions',
    titre: 'Révisions', // album « Les maisons »
    exercices: [
      {
        id: 'phrases',
        titre: 'Phrases',
        type: 'phrase',
        parties: [8, 7], // colonne de gauche, colonne de droite
        items: [
          // Colonne de gauche (avec la dernière phrase, sous la colonne)
          'C\'est ma chambre.',
          'C\'est mon cartable.',
          'Elle a un cartable.',
          'Il y a des hommes sur la Terre.',
          'Il y a des peluches dans ma maison.',
          'Ma trousse est dans ma chambre.',
          'Mon cartable est dans ma chambre.',
          'Ma mamie a lu des livres de ma bibliothèque.',
          // Colonne de droite
          'C\'est ma trousse.',
          'Je lis mon livre.',
          'C\'est ma bibliothèque.',
          'Elle a une trousse.',
          'Le lit est dans ma chambre.',
          'Il y a un crayon dans mon cartable.',
          'Il y a des livres dans mon cartable.'
        ]
      },
      {
        id: 'mots',
        titre: 'Mots de l\'album',
        type: 'mot',
        parties: 1,
        items: [
          'maison', 'ma', 'mot', 'mon', 'mes', 'de', 'du', 'des', 'c\'est', 'elle',
          'et', 'le', 'la', 'coffre', 'crayon', 'cartable', 'trousse', 'Terre', 'une',
          'bibliothèque', 'peluches', 'chambre', 'hommes'
        ]
      }
    ]
  },
  {
    id: 'chat',
    titre: 'Le chat',
    exercices: [
      {
        id: 'textes',
        titre: 'Textes',
        type: 'texte',
        parties: 2,
        // Mots entourés en bleu (bouton « Mots connus ») : sans lettres muettes marquées.
        motsConnus: ['le', 'un', 'y', 'a', 'il', 'de', 'des', 'la', 'et', 'une', 'est', 'les', 'du', 'chat'],
        // Même texte que prompts/le_chat.MD, avec les lettres muettes entre { }.
        items: [
          [
            'Le chat est un félidé comme le tigre et le léopar{d}.',
            'Il y a tout{es} sort{es} de cha{ts} :',
            'des peti{ts}, des gro{s}, des tigré{s}...'
          ],
          [
            'La femelle s\'appelle la chatte.',
            'Le bébé s\'appelle le chaton.',
            'La chatte a une portée de 4 à 6 peti{ts}.',
            'Bébé{s}, les chaton{s} son{t} sour{ds} et aveugl{es}.'
          ],
          [
            'Le chat est un animal souple et {h}abile.',
            'Avec se{s} deu{x} patt{es} arrière musclé{es}, il saute trè{s} {h}au{t}.'
          ],
          [
            'Le chat a une trè{s} bonne vue quan{d} la lumière est faible.',
            'Il repère vite les mouvemen{ts}.',
            'Le chat a une trè{s} bonne ouïe.'
          ],
          [
            'Regarde la patte du chat.',
            'Les patt{es} avan{t} on{t} 4 doi{gts} et un ergo{t}.',
            'Les patt{es} arrière on{t} 4 doi{gts} et pa{s} d\'ergo{t}.',
            'Lorsque le chat marche, se{s} griff{es} ne touch{ent} pa{s} le sol.'
          ],
          [
            'Les moustach{es} du chat s\'appell{ent} les "vibriss{es}".',
            'Ell{es} lui son{t} trè{s} util{es} pour la marche et pour la chasse.'
          ]
        ]
      }
    ]
  },
  {
    id: 'ordre',
    titre: 'Ordre des lettres',
    exercices: [
      {
        id: 'mots',
        titre: 'Mots',
        type: 'ordre',
        parties: 3,
        items: [
          // Fiche ordre 1
          { mot: 'île', dessin: 'ile', lettres: ['l', 'î', 'e'] },
          { mot: 'fil', dessin: 'fil', lettres: ['l', 'f', 'i'] },
          { mot: 'os', dessin: 'os', lettres: ['s', 'o'] },
          { mot: 'lit', dessin: 'lit', lettres: ['i', 'l', 't'] },
          // Fiche ordre 2
          { mot: 'dos', dessin: 'dos', lettres: ['o', 'd', 's'] },
          { mot: 'chat', dessin: 'chat', lettres: ['a', 'ch', 't'] },
          { mot: 'mur', dessin: 'mur', lettres: ['m', 'r', 'u'] },
          { mot: 'lama', dessin: 'lama', lettres: ['l', 'm', 'a', 'a'] },
          // Fiche ordre 3
          { mot: 'café', dessin: 'cafe', lettres: ['c', 'é', 'f', 'a'] },
          { mot: 'papi', dessin: 'papi', lettres: ['p', 'i', 'a', 'p'] },
          { mot: 'vélo', dessin: 'velo', lettres: ['l', 'o', 'v', 'é'] },
          { mot: 'vache', dessin: 'vache', lettres: ['a', 'v', 'ch', 'e'] },
          // Fiche ordre 4
          { mot: 'mare', dessin: 'mare', lettres: ['m', 'r', 'e', 'a'] },
          { mot: 'sac', dessin: 'sac', lettres: ['c', 's', 'a'] },
          { mot: 'ananas', dessin: 'ananas', lettres: ['a', 's', 'a', 'n', 'n', 'a'] },
          { mot: 'lune', dessin: 'lune', lettres: ['l', 'n', 'e', 'u'] },
          // Fiche ordre 5
          { mot: 'caméra', dessin: 'camera', lettres: ['c', 'a', 'r', 'a', 'm', 'é'] },
          { mot: 'niche', dessin: 'niche', lettres: ['ch', 'e', 'n', 'i'] },
          { mot: 'cheval', dessin: 'cheval', lettres: ['ch', 'a', 'v', 'l', 'e'] },
          { mot: 'livre', dessin: 'livre', lettres: ['l', 'vr', 'e', 'i'] }
        ]
      }
    ]
  },
  {
    id: 'maths',
    titre: 'Mathématique',
    exercices: [
      {
        id: 'ajout',
        titre: 'Ajout d\'objets',
        type: 'calcul',
        parties: [12, 12, 16], // fiches 1 à 3, 4 à 6, 7 à 10
        items: [
          // Fiche 1
          { dessin: 'vert', consigne: BOITE, sacs: [3, 1], boite: null },
          { dessin: 'bleu', consigne: BOITE, sacs: [2, 1], boite: null },
          { dessin: 'jaune', consigne: BOITE, sacs: [1, 2], boite: null },
          { dessin: 'rouge', consigne: BOITE, sacs: [2, 3], boite: null },
          // Fiche 2
          { dessin: 'orange', consigne: BOITE, sacs: [3, 2], boite: null },
          { dessin: 'rose', consigne: BOITE, sacs: [4, 1], boite: null },
          { dessin: 'rouge2', consigne: BOITE, sacs: [5, 1], boite: null },
          { dessin: 'bleu2', consigne: BOITE, sacs: [3, 3], boite: null },
          // Fiche 3
          { dessin: 'vert', consigne: BOITE, sacs: [5, 2], boite: null },
          { dessin: 'bleu', consigne: BOITE, sacs: [4, 4], boite: null },
          { dessin: 'jaune', consigne: BOITE, sacs: [3, 4], boite: null },
          { dessin: 'rouge', consigne: BOITE, sacs: [6, 2], boite: null },
          // Fiche 4
          { dessin: 'orange', consigne: BOITE, sacs: [3, 5], boite: null },
          { dessin: 'rose', consigne: BOITE, sacs: [4, 3], boite: null },
          { dessin: 'rouge2', consigne: BOITE, sacs: [6, 3], boite: null },
          { dessin: 'bleu2', consigne: BOITE, sacs: [3, 3], boite: null },
          // Fiche 5
          { dessin: 'vert', consigne: BOITE, sacs: [5, 2], boite: null },
          { dessin: 'bleu', consigne: BOITE, sacs: [8, 1], boite: null },
          { dessin: 'jaune', consigne: BOITE, sacs: [4, 2], boite: null },
          { dessin: 'rouge', consigne: BOITE, sacs: [2, 5], boite: null },
          // Fiche 6
          { dessin: 'orange', consigne: SAC, sacs: [2, null], boite: 3 },
          { dessin: 'rose', consigne: SAC, sacs: [2, null], boite: 4 },
          { dessin: 'rouge2', consigne: SAC, sacs: [1, null], boite: 4 },
          { dessin: 'bleu2', consigne: SAC, sacs: [2, null], boite: 5 },
          // Fiche 7
          { dessin: 'vert', consigne: SAC, sacs: [3, null], boite: 5 },
          { dessin: 'bleu', consigne: SAC, sacs: [4, null], boite: 6 },
          { dessin: 'jaune', consigne: SAC, sacs: [3, null], boite: 7 },
          { dessin: 'rouge', consigne: SAC, sacs: [2, null], boite: 6 },
          // Fiche 8
          { dessin: 'orange', consigne: SAC, sacs: [null, 5], boite: 8 },
          { dessin: 'rose', consigne: SAC, sacs: [6, null], boite: 10 },
          { dessin: 'rouge2', consigne: SAC, sacs: [5, null], boite: 9 },
          { dessin: 'bleu2', consigne: SAC, sacs: [null, 4], boite: 8 },
          // Fiche 9
          { dessin: 'vert', consigne: JETONS, sacs: [3, 1], boite: null },
          { dessin: 'bleu', consigne: JETONS, sacs: [4, null], boite: 6 },
          { dessin: 'jaune', consigne: JETONS, sacs: [6, 3], boite: null },
          { dessin: 'rouge', consigne: JETONS, sacs: [5, null], boite: 8 },
          // Fiche 10
          { dessin: 'orange', consigne: JETONS, sacs: [6, 2], boite: null },
          { dessin: 'rose', consigne: JETONS, sacs: [null, 4], boite: 7 },
          { dessin: 'rouge2', consigne: JETONS, sacs: [5, 3], boite: null },
          { dessin: 'bleu2', consigne: JETONS, sacs: [7, null], boite: 10 }
        ]
      }
    ]
  }
];
