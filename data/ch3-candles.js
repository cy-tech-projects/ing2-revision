/* Chapitre 3 : fiche de révision des chandeliers japonais (onglet « Fiche chandeliers »).
   Bougies : [open, high, low, close]. Les contextes ajoutés ici complètent CANDLES (défini dans ch3.js). */
(function () {
  const UP = [[10, 12.2, 9.6, 12], [12, 14.3, 11.6, 14], [14, 16.4, 13.7, 16.2]];
  const DOWN = [[20, 20.3, 17.8, 18], [18, 18.2, 15.7, 16], [16, 16.3, 13.6, 13.8]];
  Object.assign(CANDLES, {
    standardBoth: [[10, 20.6, 9.6, 20], [20, 20.4, 9.4, 10]],
    standardUpCtx: [...UP, [16.2, 18.6, 15.9, 18.4]],
    spinningCtx: [...UP, [16.5, 19.2, 14.4, 16.9]],
    longdojiCtx: [...UP, [16.6, 19.3, 14, 16.6]],
    gravestoneCtx: [...UP, [16.4, 20, 16.3, 16.4]],
    dragonflyCtx: [...DOWN, [13.6, 13.7, 10, 13.6]],
    shavenTopCtx: [...UP, [16.2, 18.5, 15.4, 18.5]],
    shavenBottomCtx: [...DOWN, [13.8, 14.7, 11.6, 11.6]],
    maruUpCtx: [...UP, [16.2, 19.6, 16.2, 19.6]],
    maruDownCtx: [...DOWN, [13.8, 15.4, 13.6, 15.2], [15.2, 15.2, 11, 11]],
    fractalBuy: [[12, 13, 11, 11.5], [11.5, 12, 10, 10.4], [10.4, 12.4, 10.2, 12.2], [12.2, 13.8, 12, 13.6]],
    fractalSell: [[14, 15, 13, 14.6], [14.6, 16, 14.4, 15.6], [15.6, 15.8, 13.6, 13.8], [13.8, 14, 12.2, 12.4]]
  });
})();

/* kind : cont = continuation · up = retournement haussier · down = retournement baissier · indec = indécision · meca = signal mécanique */
const CANDLE_SHEET = [
  {
    id: "standard", num: "1", n: "Standard pattern", en: "Standard pattern", kind: "cont", solo: "standardBoth", ctx: "standardUpCtx", img: "c3-p095",
    forme: "Corps long, clôture forte, petites ombres de chaque côté. Vert/bleu : clôture bien au-dessus de l’ouverture ; rouge : bien en dessous.",
    repr: "Le camp qui domine (acheteurs si vert, vendeurs si rouge) a contrôlé la séance du début à la fin.",
    ctx_t: "N’importe où dans une tendance.",
    signal: "Continuation : le marché continue ce qu’il fait déjà (vert → hausse, rouge → baisse). Ne donne aucun indice de retournement.",
    trade: "Rester dans le sens de la tendance ; ne pas y chercher un point de retournement.",
    piege: "Ne pas le confondre avec le marubozu (aucune ombre) ni avec le shaven top/bottom (une seule ombre absente)."
  },
  {
    id: "spinning", num: "2", n: "Spinning top", en: "Toupie", kind: "indec", solo: "spinning", ctx: "spinningCtx", img: "c3-p097",
    forme: "Petit corps au milieu, longues ombres des deux côtés. La couleur importe peu.",
    repr: "Ni les acheteurs ni les vendeurs n’ont gagné : peu de conviction directionnelle, consolidation.",
    ctx_t: "Après une tendance haussière ou baissière : avertit d’une pause ou d’un essoufflement.",
    signal: "Neutre. Après une longue hausse, c’est un signe de faiblesse, mais pas un signal de vente en soi.",
    trade: "Pour vendre à découvert après une hausse : attendre que le prix passe SOUS le plus bas de la spinning top (confirmation).",
    piege: "Le doji a un corps nul (ouverture = clôture) ; la spinning top a un petit corps."
  },
  {
    id: "longdoji", num: "3a", n: "Long-legged doji", en: "Doji « à longues jambes » (aussi appelé doji star)", kind: "indec", solo: "longdoji", ctx: "longdojiCtx", img: "c3-p104",
    forme: "Ouverture = clôture (pas de corps, un simple trait horizontal) et longues ombres haute et basse : une croix.",
    repr: "« Doji » = « la même chose » en japonais : la zone où bulls et bears se rencontrent. Indécision totale après une séance agitée.",
    ctx_t: "Surtout après une tendance : pattern de retournement potentiel.",
    signal: "Indécision ; signal d’alerte, pas encore de retournement.",
    trade: "Si l’on est long : remonter le stop juste sous le plus bas du doji, prendre (une partie de) ses profits ou attendre plus d’information. Pas de short immédiat.",
    piege: "Pour vendre à découvert, le cours préfère le gravestone doji. Spinning top = petit corps ; doji = aucun corps."
  },
  {
    id: "gravestone", num: "3b", n: "Gravestone doji", en: "Doji pierre tombale", kind: "down", solo: "gravestone", ctx: "gravestoneCtx", img: "c3-p108",
    forme: "Forme de « T » à l’envers : ouverture, clôture et plus bas au même niveau, en bas ; longue ombre haute.",
    repr: "Les acheteurs ont poussé le prix vers le haut, puis le marché a rejeté ce niveau et clôturé au plus bas : la « pierre tombale des bulls ».",
    ctx_t: "Après une hausse, souvent sous une résistance.",
    signal: "Associé à un signal de vente. Trois scénarios : petit repli puis reprise (peu probable), passage en range (plus probable), sommet au moins temporaire (plus probable).",
    trade: "Confirmation : le marché passe sous le plus bas du gravestone. Si le prix casse ce plus bas, la faiblesse se confirme.",
    piege: "C’est l’opposé exact du dragonfly doji. Le contexte compte : un gravestone en plein range a peu de valeur."
  },
  {
    id: "dragonfly", num: "3c", n: "Dragonfly doji", en: "Doji libellule", kind: "up", solo: "dragonfly", ctx: "dragonflyCtx", img: "c3-p111",
    forme: "Forme de « T » : ouverture, plus haut et clôture au même niveau, en haut ; longue ombre basse.",
    repr: "Les vendeurs ont fait fortement baisser le prix pendant la séance, puis les acheteurs sont revenus en force et ont ramené le prix à l’ouverture.",
    ctx_t: "Souvent aux creux de marché, sur un support, après une baisse.",
    signal: "Retournement haussier potentiel. « Les vendeurs ont essayé de prendre le contrôle, les acheteurs sont revenus en force. » Après une hausse, il peut au contraire signaler des acheteurs qui faiblissent : le contexte décide.",
    trade: "Achat avec stop juste sous le plus bas du dragonfly (s’il est cassé, le setup a échoué). Beaucoup attendent une bougie de confirmation (clôture haussière au-dessus).",
    piege: "C’est l’opposé du gravestone. Ne pas le confondre avec le hammer, qui a un petit corps."
  },
  {
    id: "dojistar", num: "3d", n: "Doji star (pattern of three)", en: "Étoile doji, pattern en trois bougies", kind: "up", solo: "dojistar", ctx: "dojistar", img: "c3-p115",
    forme: "Trois bougies : une bougie dans le sens de la tendance, un doji, puis une bougie dans le sens opposé.",
    repr: "La tendance s’arrête (doji = indécision), puis le camp adverse prend le dessus dès la séance suivante.",
    ctx_t: "Aux sommets comme aux creux, après une tendance marquée.",
    signal: "L’un des retournements les plus forts. Version haussière : la bougie APRÈS le doji clôture au-dessus du plus haut de la bougie AVANT le doji → hausse probable (version baissière : l’inverse).",
    trade: "Ne pas regarder le doji seul : attendre la 3e bougie qui confirme.",
    piege: "C’est un pattern « de trois » : sans la bougie de confirmation, ce n’est qu’un doji."
  },
  {
    id: "hammer", num: "4a", n: "Hammer", en: "Marteau (umbrella)", kind: "up", solo: "hammer", ctx: "hammer", img: "c3-p123",
    forme: "Petit corps en haut de la bougie, peu ou pas d’ombre haute, ombre basse 2 à 3 fois plus longue que le corps. La couleur du corps importe peu.",
    repr: "Le marché a fortement baissé pendant la séance, puis une forte pression acheteuse l’a fait remonter : il a trouvé un support.",
    ctx_t: "Au creux d’une baisse.",
    signal: "Important pattern de retournement haussier : forte demande, bon niveau de support.",
    trade: "Acheter avec un stop sous le plus bas de la longue ombre ; une bougie de confirmation renforce le signal.",
    piege: "Même forme que le hanging man : seul le contexte (creux ou sommet) change le nom et le sens."
  },
  {
    id: "hanging", num: "4b", n: "Hanging man", en: "Pendu (umbrella)", kind: "down", solo: "hanging", ctx: "hanging", img: "c3-p121",
    forme: "Exactement la forme du hammer : petit corps en haut, longue ombre basse (2 à 3 fois le corps), peu ou pas d’ombre haute.",
    repr: "Au sommet d’une hausse, le marché montre des signes de faiblesse : il teste agressivement la baisse pendant la séance, même s’il clôture bien au-dessus de son plus bas.",
    ctx_t: "Au sommet d’une hausse.",
    signal: "Retournement baissier potentiel, mais qui exige une confirmation.",
    trade: "Confirmation : clôture sous le support dans les trois périodes suivantes, ou cassure d’une ligne de tendance.",
    piege: "Ne pas vendre sur le seul hanging man. Hammer = même forme au creux."
  },
  {
    id: "shavenTop", num: "5", n: "Shaven top", en: "Bougie « rasée » en haut", kind: "cont", solo: "shavenTop", ctx: "shavenTopCtx", img: "c3-p124",
    forme: "Pas d’ombre haute : le plus haut de la séance est égal à la clôture (ou à l’ouverture). Une ombre basse existe.",
    repr: "Momentum haussier : les acheteurs ont gardé le contrôle jusqu’en haut de la séance. Clôture au plus haut près d’une résistance : les acheteurs tentent de la casser.",
    ctx_t: "Dans une hausse ; en fin de rallye, s’il est long, la tendance peut être surétendue.",
    signal: "Pattern de continuation, moins important ; peut indiquer une résistance s’il apparaît après une forte hausse.",
    trade: "À utiliser avec une bougie de confirmation ; ne signale pas seul un retournement.",
    piege: "Marubozu = AUCUNE ombre ; shaven top = seulement pas d’ombre haute."
  },
  {
    id: "shavenBottom", num: "6", n: "Shaven bottom", en: "Bougie « rasée » en bas", kind: "cont", solo: "shavenBottom", ctx: "shavenBottomCtx", img: "c3-p124",
    forme: "Pas d’ombre basse : le plus bas de la séance est égal à la clôture (ou à l’ouverture). Une ombre haute existe.",
    repr: "Momentum baissier : les vendeurs ont dominé la séance jusqu’au bout.",
    ctx_t: "Dans une baisse ; après une longue baisse, la tendance peut être surétendue et un support proche.",
    signal: "Pattern de continuation, moins important ; peut indiquer un support s’il apparaît après une forte baisse.",
    trade: "Plus fiable si la bougie suivante confirme (ex. un shaven bottom suivi d’une bougie haussière après une baisse).",
    piege: "Marubozu baissier = aucune ombre du tout."
  },
  {
    id: "maruUp", num: "7", n: "Marubozu haussier", en: "Bullish marubozu", kind: "cont", solo: "maruUp", ctx: "maruUpCtx", img: "c3-p132",
    forme: "Une seule bougie pleine, sans aucune ombre : ouverture = plus bas, clôture = plus haut.",
    repr: "Conviction totale : les acheteurs ont contrôlé la séance du début à la fin.",
    ctx_t: "Début ou confirmation d’une hausse ; très fréquent sur les graphiques courts après une publication économique.",
    signal: "Confirmation de tendance haussière ou début de hausse.",
    trade: "Positions longues envisageables, surtout après un repli ou sur un support.",
    piege: "Standard pattern = petites ombres ; marubozu = aucune ombre."
  },
  {
    id: "maruDown", num: "7", n: "Marubozu baissier", en: "Bearish marubozu", kind: "cont", solo: "maruDown", ctx: "maruDownCtx", img: "c3-p135",
    forme: "Une seule bougie pleine, sans aucune ombre : ouverture = plus haut, clôture = plus bas.",
    repr: "Conviction totale des vendeurs : « il n’y a que de la pression vendeuse sur cette bougie ».",
    ctx_t: "Début ou confirmation d’une baisse ; typiquement après un rebond raté dans une tendance baissière.",
    signal: "Confirmation de tendance baissière : fort signal de vente à découvert, surtout après un rallye ou sur une résistance.",
    trade: "Positions courtes envisageables, stop au-dessus du plus haut.",
    piege: "Shaven bottom = une ombre haute existe ; marubozu = aucune."
  },
  {
    id: "invhammer", num: "8a", n: "Inverted hammer", en: "Marteau inversé", kind: "up", solo: "invhammer", ctx: "invhammer", img: "c3-p136",
    forme: "Opposé de l’umbrella : petit corps en bas (ouverture ≈ clôture), longue ombre haute, peu ou pas d’ombre basse.",
    repr: "Après une baisse, les acheteurs ont tenté de pousser le prix plus haut ; ils n’ont pas tenu, mais le marché trouve une zone de support.",
    ctx_t: "Après une baisse, sur un support.",
    signal: "Retournement haussier potentiel, à confirmer.",
    trade: "Signal d’achat si la bougie suivante confirme (clôture haussière au-dessus de l’inverted hammer).",
    piege: "Même forme que le shooting star : seul le contexte (après une baisse ou une hausse) change le sens."
  },
  {
    id: "shooting", num: "8b", n: "Shooting star", en: "Étoile filante", kind: "down", solo: "shooting", ctx: "shooting", img: "c3-p136",
    forme: "Même forme que l’inverted hammer : petit corps en bas, longue ombre haute, peu ou pas d’ombre basse.",
    repr: "Les acheteurs ont poussé le prix vers un nouveau plus haut, puis les vendeurs ont repris le contrôle et ramené le prix près de l’ouverture.",
    ctx_t: "Après une hausse, idéalement sur un nouveau plus haut ou une résistance.",
    signal: "Puissant retournement baissier… seulement s’il se forme sur un nouveau plus haut.",
    trade: "Signal de vente / short si la bougie suivante confirme (clôture baissière sous le shooting star).",
    piege: "Sans nouveau plus haut, le signal est faible. Inverted hammer = même forme après une baisse."
  },
  {
    id: "bullEngulf", num: "2 barres", n: "Bullish engulfing", en: "Avalement haussier", kind: "up", solo: "bullEngulf", ctx: "bullEngulf", img: "c3-p144",
    forme: "Deux bougies : une petite bougie baissière, puis une grande bougie haussière dont le CORPS englobe entièrement le corps de la précédente (les ombres comptent peu).",
    repr: "Les vendeurs menaient, puis une forte pression acheteuse a renversé la séance et dépassé tout le terrain perdu : le sentiment bascule.",
    ctx_t: "Après une baisse ou un repli ; plus fiable sur un support, en survente, avec plus de volume sur la 2e bougie. Il faut une tendance préalable.",
    signal: "L’un des retournements à 2 barres les plus forts. Plus la 2e bougie est grande par rapport à la 1re, plus le signal est fort.",
    trade: "Entrée agressive (anticiper), normale (à la clôture ou à l’ouverture suivante) ou prudente (ordre au-dessus du plus haut de la barre engulfing). Stop sous son plus bas. Puis stop à break-even, stop suiveur, sortie sur signaux (chercher un « runner »).",
    piege: "En daily, l’écart entre l’ouverture et la clôture précédente compte ; en 5 minutes, beaucoup moins."
  },
  {
    id: "bearEngulf", num: "2 barres", n: "Bearish engulfing", en: "Avalement baissier", kind: "down", solo: "bearEngulf", ctx: "bearEngulf", img: "c3-p147",
    forme: "Deux bougies : une bougie haussière, puis une grande bougie baissière dont le corps englobe celui de la précédente (ouverture au-dessus de la clôture précédente, clôture en dessous de son ouverture).",
    repr: "La hausse semblait solide (souvent après la cassure d’un ancien plus haut), puis les vendeurs reprennent tout : la bougie donne le ton d’une nouvelle tendance baissière.",
    ctx_t: "Après une hausse, sur un nouveau plus haut ou une résistance.",
    signal: "Retournement baissier fort. Les deux bougies combinées ressemblent à un shooting star.",
    trade: "Short à la clôture, à l’ouverture suivante ou sous le plus bas de la barre engulfing ; stop au-dessus de son plus haut. Si les barres sont très longues (« road map bars »), trader plus petit.",
    piege: "Il faut une tendance haussière à retourner ; au milieu d’un range, le signal vaut peu."
  },
  {
    id: "fractal", num: "4 barres", n: "4-bar fractal", en: "Fractal à 4 barres", kind: "meca", solo: "fractalBuy", ctx: "fractalSell", img: "c3-p162",
    forme: "Quatre bougies numérotées de la plus récente (1) à la plus ancienne (4). À gauche : signal d’achat ; à droite : signal de vente.",
    repr: "Une mesure mécanique et simple d’un point de retournement, valable sur toute unité de temps.",
    ctx_t: "Partout ; idéal pour confirmer une divergence ou un warning de tendance.",
    signal: "ACHAT : clôture de la barre 1 > plus haut de la barre 2 ET > plus haut de la barre 4. VENTE : clôture de la barre 1 < plus bas de la barre 2 ET < plus bas de la barre 4.",
    trade: "Plus l’unité de temps est longue, plus le signal pèse. Il capte les tendances durables, avec beaucoup de petites pertes et de petits gains (stops).",
    piege: "Les deux conditions sont cumulatives ; la barre 3 n’intervient pas."
  }
];
