/* Chapitre 1 : fiche de cours et définitions */
CHAPTERS.push({
  id: "ch1", num: 1,
  title: "Introduction aux marchés financiers",
  en: "Introduction to financial markets",
  blurb: "Random walk, analyse fondamentale vs technique, instruments, classes d’actifs, dealers / brokers / exchanges, bulles expérimentales et cycle de trading de 24 h.",
  sections: [
    { id: "rw", t: "Random walk vs non-random walk", html: `
<p>Question de départ : <b>le trading peut-il raisonnablement rapporter de l’argent ?</b> La réponse dépend de la vision qu’on adopte du fonctionnement des marchés.</p>
<h4>La théorie de la marche aléatoire (random walk)</h4>
<ul>
<li>Une <b>random walk</b> est un phénomène statistique où une variable ne suit <b>aucune tendance discernable</b> et bouge apparemment au hasard.</li>
<li>Formalisée par <b>Burton Malkiel</b> (Princeton) : le prix des titres évolue aléatoirement, donc toute tentative de prédiction, par <b>analyse fondamentale ou technique</b>, est <b>futile</b>.</li>
<li>Conséquence : impossible de battre la moyenne du marché <b>autrement que par chance</b>.</li>
<li>Recommandation : stratégie <b>buy and hold</b> sur un panier représentatif du marché (fonds indiciel, <b>ETF / tracker</b>).</li>
</ul>
<div class="two">
<div class="note"><b>Hypothèse 1</b> — le prix de chaque action suit une marche aléatoire.</div>
<div class="note"><b>Hypothèse 2</b> — le mouvement du prix d’un titre est <b>indépendant</b> de celui des autres titres.</div>
</div>
<h4>Critiques de la random walk</h4>
<ul>
<li><b>Critique 1</b> : le marché compte un grand nombre d’investisseurs qui restent sur le marché des durées différentes → des <b>tendances de court terme</b> peuvent émerger ; un investisseur avisé peut acheter bas / vendre haut sur une courte période.</li>
<li><b>Critique 2</b> : la base même de la théorie serait fausse ; les prix suivent des patterns <b>même à long terme</b>. Le prix dépend de tellement de facteurs qu’on ne trouve pas forcément le pattern, mais <b>« ne pas trouver un pattern ne signifie pas qu’il n’existe pas »</b>.</li>
</ul>
<h4>La non-random walk</h4>
<ul>
<li>Position des adeptes de l’<b>analyse technique</b> : les prix futurs peuvent être prédits à partir des <b>tendances, patterns et de l’historique des prix</b>.</li>
<li>Implication : un trader doté d’une meilleure analyse et de meilleures compétences peut <b>surperformer significativement</b> le marché.</li>
<li>Argument « décisif » contre la random walk : certains traders surperforment <b>de façon constante pendant des décennies</b> (ex. <b>Paul Tudor Jones</b>). Être « chanceux » année après année est très improbable.</li>
</ul>` },
    { id: "fa", t: "Analyse fondamentale et analyse technique", html: `
<div class="two">
<div class="note"><b>Analyse fondamentale</b> : identifier la <b>valeur réelle, intrinsèque</b> d’un titre, car c’est la vraie valeur qui finira par déterminer le prix.</div>
<div class="note"><b>Analyse technique</b> : ignore ces facteurs et se concentre <b>uniquement sur l’action des prix</b> pour identifier les tendances actuelles et futures probables.</div>
</div>
<h4>Analyse fondamentale</h4>
<p>Facteurs étudiés : conditions économiques, tendances du secteur, management, compte de résultat, métriques financières (santé et perspectives de l’entreprise).</p>
<div class="formulas">
<div class="formula"><span>P/E</span> = Prix de l’action / Bénéfice par action (EPS)<small>Combien les investisseurs paient pour 1 $ de bénéfice. P/E élevé = forte croissance attendue ; P/E faible = croissance faible attendue ou sous-évaluation.</small></div>
<div class="formula"><span>P/B</span> = Valeur de marché par action / Valeur comptable par action<small>P/B &gt; 1 : le marché valorise la firme au-dessus de sa valeur comptable (actifs intangibles, potentiel de croissance).</small></div>
<div class="formula"><span>D/E</span> = Dette totale / Capitaux propres totaux<small>Levier financier : ratio élevé = plus de dette, plus de risque, mais rendements potentiellement amplifiés.</small></div>
<div class="formula"><span>ROI</span> = Profit net / Coût de l’investissement × 100 %<small>Rentabilité d’un investissement relativement à son coût.</small></div>
<div class="formula"><span>ROA</span> = Résultat net / Actif total × 100 %<small>Efficacité avec laquelle l’entreprise utilise ses actifs pour générer des profits.</small></div>
</div>
<ul>
<li>Sources : rapports de résultats trimestriels et annuels (<b>EPS</b>), <b>compte de résultat</b> (income statement) et <b>bilan</b> (balance sheet).</li>
<li>Sur le <b>forex</b> : PIB, production manufacturière, import/export, <b>CPI</b> (indice des prix) → santé de l’économie ; économie forte ⇒ devise relativement forte.</li>
<li><b>+</b> repose sur des données financières solides, donc fiable. <b>−</b> recherche longue, modélisation financière et valorisation peu accessibles à beaucoup d’investisseurs.</li>
</ul>
<h4>Analyse technique</h4>
<ul>
<li>Croyance de base : <b>tous les facteurs d’offre et de demande sont reflétés dans le mouvement du prix</b>. Si le cours monte régulièrement, c’est que les produits sont de plus en plus demandés.</li>
<li>Outil de base : le <b>graphique de prix</b> (lignes de tendance, volume, moyennes mobiles, supports et résistances).</li>
<li>Force <b>et</b> faiblesse : une <b>liste infinie d’indicateurs</b> → beaucoup d’outils, mais des signaux contradictoires. Que regarder ? Réponse du cours : <i>« you don’t »</i> (on ne sait pas).</li>
</ul>
<h4>Laquelle utiliser ?</h4>
<ul>
<li>Celle avec laquelle on est le plus à l’aise, en laquelle on a le plus confiance, et celle utilisée dans l’entreprise où l’on travaille.</li>
<li>Il y a 50–100 ans l’AF était la règle ; les <b>ordinateurs</b> ont rendu l’AT plus facile et répandue (banques d’investissement → algorithmes).</li>
<li>On estime que <b>70–80 % du volume</b> des échanges est généré via l’analyse technique.</li>
<li>Beaucoup combinent : <b>AF pour choisir les entreprises</b>, <b>AT pour choisir les points d’entrée et de sortie</b>.</li>
</ul>` },
    { id: "charts", t: "Lire un graphique boursier", html: `
<ul>
<li>Graphiques disponibles gratuitement (Google Finance, Yahoo Finance, brokers).</li>
<li>Constructions : <b>bar charts</b>, <b>candlestick charts</b>, <b>line charts</b>, <b>point and figure</b>. On peut superposer des indicateurs et changer l’horizon (intraday, daily — le plus utilisé —, weekly, monthly, YTD, 5 ans, 10 ans, historique complet).</li>
<li>Le bon style / horizon se découvre en pratiquant ; choisir celui qui rend la lecture la plus facile.</li>
</ul>
<h4>Exemple : graphique journalier d’Apple (AAPL)</h4>
${FIG("c1-p025", "Apple (AAPL), graphique journalier, juillet 2017")}
<ul>
<li>Chandeliers : <b>blancs = jours de hausse</b>, <b>rouges = jours de baisse</b>.</li>
<li><b>Moyenne mobile 50 périodes</b> (ligne bleue) et <b>200 périodes</b> (ligne rouge).</li>
<li><b>RSI</b> (Relative Strength Index) dans une fenêtre <b>au-dessus</b> : force/faiblesse actuelle et historique à partir des clôtures récentes.</li>
<li><b>MACD</b> (Moving Average Convergence Divergence) <b>en dessous</b> : changements de force, direction, momentum et durée d’une tendance.</li>
<li><b>Volume</b> en bas de la fenêtre principale.</li>
<li>Mouvements notables : pic de volume le <b>1er février</b> (gap haussier puis forte tendance jusqu’à début juin) ; fort volume vendeur vers le <b>12 juin</b> lors de la chute.</li>
</ul>
<div class="note"><b>Pourquoi le volume compte</b> : l’essentiel de l’activité vient des <b>investisseurs institutionnels</b> (banques, fonds, ETF). Leurs gros ordres créent des pics de volume qui entraînent souvent des mouvements de prix importants.</div>` },
    { id: "legal", t: "Aspects légaux et rôle des actions", html: `
<p>Le cours insiste sur l’économie plutôt que sur le droit, mais un trader doit comprendre les <b>implications économiques des lois</b> (titres, contrats, traders, bourses) : certains trades sont illégaux, beaucoup déclenchent des impôts, et les relations de trading créent des responsabilités juridiques.</p>
<h4>Rôle des actions (equities) dans le système financier</h4>
<p>Une action représente une <b>part de propriété</b> d’une entreprise. Fonctions :</p>
<ol>
<li>Fournir aux entreprises du <b>capital de long terme</b> (investissement, croissance).</li>
<li>Offrir aux investisseurs des <b>rendements</b> : dividendes + plus-values.</li>
<li>Permettre le <b>partage du risque</b> entre firmes (qui lèvent) et investisseurs (qui portent le risque).</li>
<li>Contribuer à la <b>découverte des prix</b> (agrégation d’information sur les perspectives).</li>
<li>Soutenir la <b>gouvernance</b> : les actionnaires votent.</li>
</ol>
<h4>Marché primaire vs secondaire</h4>
<table><tr><th>Primaire</th><th>Secondaire</th></tr>
<tr><td>Titres émis <b>pour la première fois</b> ; l’entreprise lève des fonds (IPO, seasoned equity offerings). Les banques d’investissement garantissent souvent l’émission (<i>underwrite</i>).</td><td>Titres <b>déjà émis</b> échangés entre investisseurs. Fournit la <b>liquidité</b> ; les prix reflètent le consensus sur la valeur. Bourses ou <b>OTC</b>.</td></tr></table>
<h4>Principaux instruments actions</h4>
<table><tr><th>Instrument</th><th>Caractéristiques</th></tr>
<tr><td><b>Common stock</b></td><td>Propriété + <b>créance résiduelle</b> sur les profits ; <b>droit de vote</b> ; dividendes non garantis ; rendement et risque les plus élevés ; payé <b>en dernier</b> en liquidation (après créanciers et actionnaires préférentiels). Ex. Apple, Tesla.</td></tr>
<tr><td><b>Preferred stock</b></td><td>Titre <b>hybride</b> (action + dette) ; <b>priorité</b> sur les actions ordinaires (dividendes, liquidation) ; dividendes généralement <b>fixes</b> ; en général <b>pas de droit de vote</b> ; moins volatile, potentiel limité. « Juste milieu » entre obligation et action.</td></tr>
<tr><td><b>ETF</b></td><td>Fonds détenant un <b>panier de titres</b>, coté comme une action ; diversification à faible coût ; <b>cotation continue</b> (contrairement aux fonds mutuels, 1 fois/jour) ; suit indices, secteurs, thèmes. Ex. <b>SPDR S&amp;P 500 (SPY)</b>.</td></tr></table>` },
    { id: "micro", t: "Microstructure et instruments", html: `
<ul>
<li>La <b>microstructure des marchés</b> étudie comment le trading organisé se déroule pour divers instruments : actions ordinaires et préférentielles, obligations, obligations convertibles, warrants, options, futures, forwards, change, swaps, réassurance, matières premières, crédits de pollution, droits sur l’eau, certains paris…</li>
<li>Le droit distingue les instruments qui représentent la <b>propriété d’actifs</b> (actions, obligations = <b>securities</b>) et ceux dont la valeur <b>dérive</b> d’autres actifs (<b>derivative contracts</b>).</li>
<li>Un <b>marché</b> est le lieu où les traders se rencontrent : <b>parquet physique</b> (NYSE, Chicago Mercantile Exchange, Euronext Amsterdam Options Exchange) ou <b>système électronique</b> (Nasdaq, Euronext, Hong Kong Futures Exchange, marché interbancaire des changes).</li>
</ul>
<div class="note"><b>Le trading est un problème de recherche (search problem)</b> : les acheteurs doivent trouver des vendeurs et inversement ; chacun veut un bon prix (vendeurs → prix hauts, acheteurs → prix bas) et doit trouver une contrepartie pour la <b>quantité</b> voulue. Les gros ordres exigent de trouver beaucoup de contreparties.</div>` },
    { id: "assets", t: "Classes d’actifs et diversification", html: `
<p>Une classe d’actifs regroupe des actifs à <b>structure financière similaire</b>, échangés sur les mêmes marchés et soumis aux mêmes règles. Classification courante en <b>5 catégories</b> :</p>
<table><tr><th>#</th><th>Classe</th><th>Idée clé</th></tr>
<tr><td>1</td><td><b>Actions</b> (equities)</td><td>Parts de propriété de sociétés cotées (NYSE, Nasdaq). Gain via hausse du cours ou dividendes. <i>Marché étudié dans ce cours.</i></td></tr>
<tr><td>2</td><td><b>Obligations / taux fixe</b> (bonds, CDs)</td><td>Rendement fixe sous forme d’intérêts ; généralement <b>moins risqué</b> que les actions.</td></tr>
<tr><td>3</td><td><b>Cash et équivalents</b> (money market funds)</td><td>Avantage principal : la <b>liquidité</b>.</td></tr>
<tr><td>4</td><td><b>Immobilier / actifs tangibles</b></td><td><b>Protection contre l’inflation</b> ; actif « réel ».</td></tr>
<tr><td>5</td><td><b>Futures et dérivés</b></td><td>Futures, forex, options, dérivés de plus en plus variés.</td></tr></table>
<ul>
<li>Cas difficiles : l’<b>or / argent</b> (tangibles mais surtout échangés via futures/options) ; les <b>REIT</b> (immobilier ou action cotée ?) ; les <b>ETF</b> (cotés comme des actions mais composés de n’importe quelle classe, ex. ETF or = lingots + minières).</li>
<li>Autres classes : art, objets de collection, <b>prêt P2P</b>, hedge funds, capital-risque, Bitcoin… Plus un investissement est « <b>alternatif</b> », plus il est <b>illiquide et risqué</b>.</li>
</ul>
<h4>Importance pour la diversification</h4>
<ul>
<li>Il y a généralement <b>peu de corrélation</b> entre classes d’actifs : en marché baissier actions, l’immobilier ou les obligations peuvent surperformer.</li>
<li>Réduire le risque en répartissant entre classes = <b>asset allocation</b>.</li>
<li>Connaître la classe permet aussi de savoir quel risque on prend (ex. forex/dérivés = beaucoup plus risqué que obligations ou actions).</li>
<li>Choix individuel selon <b>objectifs et tolérance au risque</b> : très averse → taux fixe ; diversification intra-classe (large/mid/small caps, secteurs) ; forte tolérance → focus sur la classe au plus fort potentiel.</li>
</ul>` },
    { id: "dbe", t: "Dealers, brokers et exchanges", html: `
<p>Trois grands types de marchés : <b>1. Dealers</b> (= marché OTC), <b>2. Brokers</b>, <b>3. Exchanges</b> (de nombreux types).</p>
<h4>Dealers</h4>
<ul>
<li>Traitent <b>directement avec leurs clients</b>, quand les clients veulent trader, à leurs prix <b>bid</b> (achat) et <b>ask</b> (vente) ; ensuite ils essaient de « solder » à profit.</li>
<li>Les clients paient les dealers pour <b>prendre en charge leur problème de trading</b>. Profit = acheter bas, vendre haut → le <b>spread bid-ask</b> rémunère le risque de contrepartie.</li>
<li>Marché de dealers = <b>OTC</b>. Moins courant pour les actions, plus courant pour <b>obligations et devises</b> (forex via banques) ; adapté aux futures/options et contrats standardisés.</li>
<li>Le marché de dealers est généralement <b>le plus liquide</b> : il y a toujours une contrepartie.</li>
<li>Marchands : <b>dealers</b> (achètent et vendent directement aux clients) vs <b>distributeurs</b> (achètent aux fournisseurs, revendent). En finance, les traders jouent les deux rôles (market making / aide aux émissions et ventes de blocs).</li>
<li>Tâches : <b>fixer des prix compétitifs, attirer des clients, gérer les stocks (inventaire), se protéger des contreparties mieux informées</b>.</li>
<li>Ils fournissent l’<b>immédiateté</b> (immediacy) aux traders impatients. Risque d’inventaire : si le prix baisse avant de revendre → perte. Pertes fréquentes face aux <b>traders informés</b>.</li>
<li><b>Passive traders</b> : ils tradent quand les autres le veulent, pas selon leur calendrier → doivent fixer les cotations, gérer l’inventaire, répondre aux informés, <b>inférer la valeur</b> à partir du flux d’ordres.</li>
<li>Les particuliers qui postent des <b>ordres à cours limité</b> fournissent aussi de l’immédiateté : ils agissent comme dealers sans le savoir (et sous-estiment leur risque).</li>
<li>Noms : <b>scalpers, day traders, locals, market makers</b> (futures) ; <b>specialists, market makers</b> (actions, options).</li>
<li>Dealers <b>spéculateurs</b> : en marché très concurrentiel, le spread ne suffit pas. <b>Position traders</b> (spéculation) vs <b>spread traders</b> (achètent au bid, vendent à l’ask).</li>
</ul>
<h4>DMM et catégories proches</h4>
<ul>
<li><b>Designated Market Maker (DMM)</b> au NYSE : assigné à des actions précises, obligation de maintenir un <b>marché juste et ordonné</b>, peut trader pour compte propre, accès spécial au flux d’ordres, discrétion en marché volatil.</li>
<li>Nasdaq : <b>Market Makers</b>. Euronext, LSE : <b>Market Maker / Liquidity Provider</b> (pas d’assignation centralisée, cotations continues à double sens). CBOE, IEX : <b>Lead Market Maker (LMM)</b> ou <b>Designated Primary Market Maker (DPM)</b> (options, ETF).</li>
<li>Un DMM est une <b>firme</b>, pas une personne (ex. <b>GTS Securities, Virtu Financial, Citadel Securities</b> historiquement) ; une firme peut gérer des centaines d’actions. Analogie : « un cabinet d’avocats ».</li>
</ul>
<h4>Brokers</h4>
<ul>
<li>Trouvent une <b>contrepartie</b> pour leurs clients ; le délai de recherche rend le marché <b>moins liquide</b> que celui des dealers.</li>
<li>Traditionnellement, les marchés actions étaient « brokered » (image de Wall Street : gens criant sur le parquet).</li>
<li>Utilisés surtout pour les <b>émissions initiales</b> (IPO via banque d’investissement, nouvelles obligations) et les produits <b>sur mesure</b>.</li>
<li><b>Agents</b> rémunérés par <b>commissions</b> ; souvent aussi conseillers. Il faut savoir ce qu’ils peuvent faire <i>pour</i> vous… et <i>contre</i> vous.</li>
<li>Fonctions : chercher des contreparties, représenter les clients en bourse, faire exécuter par des dealers, introduire aux systèmes électroniques, apparier directement ordres d’achat et de vente.</li>
<li>Marchés : <b>order flow markets</b> (appariement avec ordres affichés), <b>block markets</b> (gros ordres, contreparties non déclarées), <b>offering markets</b> (distribution de nouvelles émissions), <b>M&amp;A</b>.</li>
</ul>
<table><tr><th>Rôle</th><th>Trade pour son compte ?</th><th>Trade pour autrui ?</th><th>Source de profit</th></tr>
<tr><td>Dealer</td><td>Oui</td><td>Non</td><td>Spread / market making</td></tr>
<tr><td>Broker / gérant de portefeuille</td><td>Non</td><td>Oui</td><td>Frais, commissions</td></tr></table>
<h4>Exchanges (bourses)</h4>
<ul>
<li>Le type <b>le plus automatisé</b>. Si acheteurs et vendeurs ne s’accordent pas sur un prix, aucune transaction (rare, surtout en crise). En pratique presque aussi liquide qu’un marché de dealers.</li>
<li>La bourse actions n’est plus vraiment « brokered » : trades exécutés via des <b>carnets d’ordres</b>.</li>
<li>Avantage : un <b>lieu central</b>. Idéal pour titres <b>standardisés</b> (actions, obligations, futures, options).</li>
<li>Caractéristiques fixées par la bourse : <b>taille de contrat / lot</b>, <b>mois d’exécution</b>, <b>tick size</b>, <b>conditions de livraison</b>, <b>qualité</b>. Pour les actions : surtout lot et tick (ex. lots de 100 ; tick US = <b>1 cent</b>). Livraison et qualité concernent surtout les matières premières (or, diamants).</li>
</ul>` },
    { id: "bubbles", t: "Marchés expérimentaux et bulles", html: `
<h4>Un modèle simple d’évaluation</h4>
<ul>
<li>Un actif <b>sûr</b> rapportant un taux <b>r</b> par période ; un actif <b>risqué</b> versant un dividende <b>H</b> ou <b>L</b> avec probabilité ½ chacun.</li>
</ul>
<div class="formulas"><div class="formula"><span>D</span> = (H + L) / 2 &nbsp;&nbsp;·&nbsp;&nbsp; <span>Valeur</span> = D / r<small>Avec H = 1,00 $, L = 0,40 $ → D = 0,70 $ ; r = 10 % → valeur = 0,70 / 0,1 = <b>7,00 $</b>.</small></div></div>
<ul>
<li>Astuce expérimentale : horizon fini mais <b>valeur de rachat finale = D/r</b> (7 $) → l’infini est incorporé dans le rachat, la valeur fondamentale reste <b>constante</b> (plate) dans le temps.</li>
<li><b>Ordre de vente</b> : quantité max + <b>prix minimum</b> accepté. <b>Ordre d’achat</b> : quantité max + <b>prix maximum</b> payé.</li>
<li>Achats classés du plus haut au plus bas (<b>pseudo-demande</b>), ventes du plus bas au plus haut (<b>pseudo-offre</b>). Ex æquo : numéro de priorité aléatoire.</li>
</ul>
<h4>Résultats des call markets (valeur fondamentale constante = 7 $)</h4>
<ul>
<li>12 traders, dotation 50 $ + 6 actions, 20 périodes, r = 10 %, dividendes 0,40 $ ou 1,00 $, rachat final 7 $.</li>
<li>Session 1 : prix d’équilibre <b>10 $</b> au 1er round (au-dessus de 7 $).</li>
<li>Session 2 : démarre à 12 $ et monte à <b>28 $</b> (4× la valeur). Acheter au-dessus de la valeur peut être rentable si on revend plus cher. Après le round 18, le volume chute.</li>
<li>40 rounds : hausse spectaculaire après la période 25, sommet à <b>257 $ au round 31</b> (&gt; 30× la valeur) ; krach lent puis accéléré (200 $ → 100 $ au round 34).</li>
<li>Valeur fondamentale <b>décroissante</b> (rachat 0 $, dividende espéré 0,16 $, 15 rounds : de 2,40 $ à 0,16 $) : prix d’abord <b>sous</b> la valeur, puis au-dessus, puis chute = bulle typique.</li>
</ul>
<div class="shots">${FIG("c1-p082", "Call market de 20 rounds : prix (bleu) et valeur fondamentale de 7 $ (rouge)", "sm")}${FIG("c1-p086", "Valeur fondamentale décroissante (bleu) et prix (rouge) : la bulle typique", "sm")}</div>
<h4>Ball &amp; Holt (1998) : valeur constante par destruction aléatoire</h4>
<ul>
<li>Chaque action a <b>1/6</b> de chance d’être détruite à chaque période (dé lancé par action), dividende <b>1 $</b>, rachat final <b>6 $</b>.</li>
<li>Début du dernier round : 1 + (5/6)×6 = 1 + 5 = <b>6 $</b>. Par récurrence arrière, même calcul à chaque round → valeur fondamentale = <b>6 $ à tous les rounds</b> (neutralité au risque).</li>
<li>Bulles dans certaines séquences seulement (ex. de ~6 $ à près de 9 $ au round 5, puis chute).</li>
</ul>
<div class="note"><b>Définition d’une bulle (FT Lexicon)</b> : les prix montent si fortement et si durablement qu’ils dépassent les valorisations justifiées par les fondamentaux, rendant un effondrement soudain probable — la bulle éclate. Autrement dit : prix qui s’écarte fortement de la <b>valeur intrinsèque</b>, fondé sur des vues invraisemblables du futur.</div>
<h4>Ce que montrent les expériences (défi pour l’EMH)</h4>
<ul>
<li>Des bulles apparaissent <b>sans mécanisme spécifique</b> pour les créer.</li>
<li><b>Plus de cash</b> chez les investisseurs → bulle plus forte.</li>
<li><b>Prix initial plus bas</b> → bulle plus grande.</li>
<li>Il existe des <b>types d’investisseurs</b>.</li>
<li>L’<b>information diffuse mal</b>.</li>
</ul>
<ul>
<li>La plupart des marchés d’actifs (électroniques) sont des <b>call markets</b> : ordres à cours limité → un <b>prix unique</b> d’équilibre ; achètent ceux dont la limite est ≥ prix, vendent ceux dont la limite est ≤ prix.</li>
<li><b>Tulipmania</b> (Hollande, XVIIe) : tout le monde spécule, l’argent étranger afflue ; mais les tulipes peuvent être <b>produites</b> (pas rares comme des diamants) ; les riches achètent pour revendre ; quand on comprend que quelqu’un perdra, les prix s’effondrent, panique.</li>
<li>Théorie standard : prix = <b>valeur actualisée des flux futurs</b> ; on échange car on diverge sur le risque ou les anticipations. <b>Keynes (1936)</b> : les professionnels s’intéressent à ce que <b>le marché</b> en pensera « dans trois mois ou un an », sous l’influence de la psychologie de masse.</li>
<li>Simulations avec traders <b>de tendance</b> + traders <b>fondamentalistes</b> : bulles après chocs positifs ; <b>bulles négatives</b> après chocs négatifs (<b>Steiglitz &amp; Shapiro, 1998</b>) quand les fondamentalistes manquent de ressources.</li>
<li>Pourquoi les bulles ? <b>Pas d’explication dominante</b> ; elles apparaissent même sans incertitude, spéculation ou rationalité limitée (coordination des prix, normes sociales). Souvent identifiées seulement <b>a posteriori</b>.</li>
</ul>` },
    { id: "cycle", t: "Le cycle de trading de 24 h", html: `
<p>4 marchés suivis : actions individuelles, indices, devises, matières premières. Les marchés ne sont pas linéaires (« deux pas en avant, un pas en arrière ») ; « rien de nouveau sous le soleil ». Heures en <b>GMT (Londres)</b>.</p>
<div class="tablewrap"><table class="timeline"><tr><th>Heure</th><th>Événement</th></tr>
<tr><td>Dim. 22:00</td><td>Ouverture du <b>forex</b> (Nouvelle-Zélande / Australie déjà lundi matin). ~23:00 : ouverture des <b>futures sur indices</b> (quasi 24 h/24).</td></tr>
<tr><td>06:00</td><td>Traders européens (Francfort, Paris, Genève) à leur bureau (7 h chez eux) → hausse de la volatilité du forex.</td></tr>
<tr><td>07:00</td><td>Ouverture des <b>futures DAX</b> sur <b>EUREX</b> : le DAX est le plus gros indice européen, il donne un indice de la journée.</td></tr>
<tr><td>08:00</td><td><b>Ouverture des bourses européennes</b> ; 2–3 h les plus actives de la matinée.</td></tr>
<tr><td>09:30–10:00</td><td>Publications de news (calendrier <b>Forex Factory</b>, régler le fuseau horaire ; les news « red flagged » sont les plus importantes). À 10:00 la volatilité retombe souvent.</td></tr>
<tr><td>11:00</td><td>Les Européens lèvent le pied (déjeuner) ; consolidation ou poursuite de la tendance du matin. Côte Est US : 06:00, les Américains arrivent et regardent l’Europe → <b>3 attitudes</b> : contre la tendance, indifférents, ou la prolongent.</td></tr>
<tr><td>12:00–14:30</td><td>Attente : les grosses valeurs du Dow / S&amp;P 500 se traitent déjà ailleurs (Francfort) → on devine l’ouverture.</td></tr>
<tr><td>13:30</td><td><b>Statistiques officielles US</b> (ex. <b>Non-Farm Payrolls</b>, PIB mensuel).</td></tr>
<tr><td>14:30</td><td><b>Ouverture de Wall Street</b> (la « cloche ») ; premières minutes erratiques.</td></tr>
<tr><td>15:00</td><td>News moins importantes (enquêtes d’activité, ex. <b>ISM</b>).</td></tr>
<tr><td>16:30</td><td>Clôture du <b>FTSE 100, DAX</b> et indices européens ; le forex perd de la liquidité.</td></tr>
<tr><td>19:00</td><td>Communiqué du <b>FOMC</b> (Fed) les jours de réunion.</td></tr>
<tr><td>21:00</td><td><b>Clôture des marchés US</b> (futures : +15 min, réouverture 21:30–22:00 puis 23:00 → 21:15 le lendemain).</td></tr>
<tr><td>22:00</td><td>Les desks US passent leur book à l’<b>Asie</b> (forex calme jusqu’à minuit).</td></tr></table></div>
<ul>
<li><b>Relations entre marchés (Tom Hougaard)</b> : en général il n’est pas nécessaire de suivre le forex pour trader les actions ; les liens n’apparaissent souvent qu’après coup. Se concentrer sur <b>ce qui se passe</b>, pas sur ce qu’on croit. Ex. DAX fort et Dow faible : ne pas vendre le DAX parce qu’on pense qu’il suivra le Dow (ni l’inverse).</li>
<li><b>Regarder l’Asie</b> le matin : si Wall Street a clôturé en baisse mais l’Asie est positive, chercher plutôt des achats ; les <b>minières australiennes</b> influencent le FTSE 100 (riche en matières premières). Source : CNBC.</li>
<li><b>Saison des résultats</b> (janvier, avril, juillet, octobre) : fortes variations des futures. Le <b>Dow Jones (30 titres) est pondéré par les prix</b> : Boeing + Goldman Sachs ≈ 15 % de l’indice → peuvent faire bouger le Dow de centaines de points.</li>
<li>Les matières premières suivent ce cycle (pétrole plus actif pendant les heures US).</li>
</ul>
${FIG("c1-p114", "Les marchés asiatiques sur CNBC", "sm")}` }
  ],
  defs: [
    { t: "Random walk (marche aléatoire)", d: "Phénomène statistique où une variable ne suit aucune tendance discernable et bouge apparemment au hasard. Appliquée aux marchés (Burton Malkiel) : impossible de prédire les prix, on ne bat le marché que par chance.", s: "rw" },
    { t: "Non-random walk", d: "Conviction des analystes techniques : les mouvements futurs des prix peuvent être prédits à partir des tendances, patterns et de l’historique des prix ; un trader supérieur peut battre le marché.", s: "rw" },
    { t: "Buy and hold", d: "Stratégie recommandée par les partisans de la random walk : acheter et conserver un panier représentatif du marché (fonds indiciel, ETF/tracker).", s: "rw" },
    { t: "Analyse fondamentale", d: "Approche qui cherche la valeur réelle, intrinsèque d’un titre (économie, secteur, management, états financiers, ratios), en pensant que la vraie valeur détermine à terme le prix.", s: "fa" },
    { t: "Analyse technique", d: "Approche qui ignore les fondamentaux et analyse uniquement l’action des prix (graphiques, volume, moyennes mobiles, supports/résistances) pour identifier les tendances actuelles et probables.", s: "fa" },
    { t: "Valeur intrinsèque", d: "Valeur « réelle » d’un titre fondée sur ses fondamentaux, que l’analyse fondamentale cherche à estimer.", s: "fa" },
    { t: "P/E (Price-to-Earnings)", d: "Prix de l’action / bénéfice par action (EPS). Mesure combien les investisseurs paient pour 1 $ de bénéfice ; élevé = forte croissance attendue.", s: "fa" },
    { t: "P/B (Price-to-Book)", d: "Valeur de marché par action / valeur comptable par action. P/B > 1 : le marché valorise la firme au-dessus de sa valeur comptable (intangibles, croissance).", s: "fa" },
    { t: "D/E (Debt-to-Equity)", d: "Dette totale / capitaux propres. Mesure le levier financier : plus il est élevé, plus le risque (et le rendement potentiel) est élevé.", s: "fa" },
    { t: "ROI (Return on Investment)", d: "Profit net / coût de l’investissement × 100 %. Rendement en pourcentage de l’argent investi.", s: "fa" },
    { t: "ROA (Return on Assets)", d: "Résultat net / actif total × 100 %. Mesure l’efficacité avec laquelle l’entreprise utilise ses actifs pour générer des bénéfices.", s: "fa" },
    { t: "EPS (Earnings per Share)", d: "Bénéfice par action : rentabilité de l’entreprise répartie sur l’ensemble des actions en circulation ; publié dans les rapports trimestriels et annuels.", s: "fa" },
    { t: "RSI (Relative Strength Index)", d: "Indicateur qui mesure la force ou la faiblesse actuelle et historique d’une action à partir des cours de clôture d’une période récente.", s: "charts" },
    { t: "MACD", d: "Moving Average Convergence Divergence : indicateur révélant les changements de force, direction, momentum et durée d’une tendance.", s: "charts" },
    { t: "Moyenne mobile (50 / 200)", d: "Moyenne des prix sur les N dernières périodes, tracée sur le graphique pour lisser le prix et repérer la tendance (ex. MM50 et MM200 sur le graphique d’Apple).", s: "charts" },
    { t: "Volume", d: "Nombre de titres échangés sur une période ; l’un des indicateurs les plus utilisés. Les pics de volume (souvent institutionnels) accompagnent les grands mouvements de prix.", s: "charts" },
    { t: "Marché primaire", d: "Marché où les titres sont émis pour la première fois (IPO, seasoned equity offerings) ; l’entreprise lève des capitaux, souvent avec une banque d’investissement qui garantit l’émission.", s: "legal" },
    { t: "Marché secondaire", d: "Marché où les titres déjà émis s’échangent entre investisseurs (bourse ou OTC) ; il fournit la liquidité et les prix reflètent le consensus.", s: "legal" },
    { t: "Common stock (action ordinaire)", d: "Titre de propriété avec créance résiduelle sur les profits, droit de vote, dividendes non garantis ; risque/rendement le plus élevé ; payé en dernier en liquidation.", s: "legal" },
    { t: "Preferred stock (action préférentielle)", d: "Titre hybride action/dette : priorité sur les dividendes et en liquidation, dividende généralement fixe, en général sans droit de vote, potentiel de hausse limité.", s: "legal" },
    { t: "ETF (Exchange-Traded Fund)", d: "Fonds qui détient un panier de titres et se négocie en continu en bourse comme une action ; diversification à faible coût (ex. SPY sur le S&P 500).", s: "legal" },
    { t: "Security vs derivative", d: "Security : instrument représentant la propriété d’actifs (actions, obligations). Derivative contract : instrument dont la valeur dérive d’autres actifs (matières premières, titres).", s: "micro" },
    { t: "Market (marché)", d: "Lieu où les traders se rencontrent pour échanger : parquet physique (NYSE, CME) ou système électronique (Nasdaq, marché interbancaire des changes).", s: "micro" },
    { t: "Search problem", d: "Le trading est un problème de recherche : trouver une contrepartie prête à échanger au bon prix et dans la quantité désirée.", s: "micro" },
    { t: "Classe d’actifs", d: "Groupe d’actifs à structure financière similaire, échangés sur les mêmes marchés et soumis aux mêmes règles. 5 classes : actions, obligations, cash, immobilier/tangibles, futures/dérivés.", s: "assets" },
    { t: "REIT", d: "Real Estate Investment Trust : véhicule d’investissement immobilier coté en bourse, difficile à classer (immobilier ou action ?).", s: "assets" },
    { t: "Asset allocation", d: "Pratique consistant à réduire le risque du portefeuille en répartissant les investissements entre différentes classes d’actifs peu corrélées.", s: "assets" },
    { t: "Dealer", d: "Intermédiaire qui traite pour son propre compte, directement avec ses clients, à ses prix bid/ask ; profite du spread ; fournit liquidité et immédiateté. Marché de dealers = OTC.", s: "dbe" },
    { t: "Bid / Ask / Spread", d: "Bid : prix auquel le dealer achète. Ask : prix auquel il vend. Spread = ask − bid, rémunération du dealer pour la liquidité et le risque de contrepartie.", s: "dbe" },
    { t: "OTC (Over-the-counter)", d: "Marché de gré à gré opéré par des dealers qui sont contrepartie des acheteurs et vendeurs (fréquent pour obligations et devises).", s: "dbe" },
    { t: "Immediacy (immédiateté)", d: "Capacité à trader quand on le souhaite ; c’est le service que vendent les dealers aux traders impatients.", s: "dbe" },
    { t: "Passive trader", d: "Les dealers sont passifs : ils tradent quand les autres le souhaitent, pas selon leur propre calendrier.", s: "dbe" },
    { t: "Position trader vs spread trader", d: "Position trader : dealer qui gagne surtout en spéculant. Spread trader : dealer qui gagne uniquement en achetant au bid et vendant à l’ask.", s: "dbe" },
    { t: "DMM (Designated Market Maker)", d: "Au NYSE, firme (pas une personne) assignée à des actions précises, obligée de maintenir un marché juste et ordonné ; peut trader pour son compte. Ex. GTS, Virtu.", s: "dbe" },
    { t: "LMM / DPM", d: "Lead Market Maker / Designated Primary Market Maker : équivalents du DMM sur les marchés électroniques (CBOE, IEX), surtout pour options et ETF.", s: "dbe" },
    { t: "Broker", d: "Agent qui arrange des transactions pour le compte de ses clients en trouvant des contreparties ; rémunéré par commissions ; ne prend pas de position pour lui-même.", s: "dbe" },
    { t: "Block market", d: "Marché où les brokers traitent de gros ordres en cherchant des contreparties qui n’ont pas ouvertement exprimé d’intérêt.", s: "dbe" },
    { t: "Exchange (bourse)", d: "Type de marché le plus automatisé : lieu central où un carnet d’ordres apparie acheteurs et vendeurs ; adapté aux titres standardisés.", s: "dbe" },
    { t: "Tick size", d: "Plus petite variation de prix autorisée ; sur les bourses actions US, 1 cent.", s: "dbe" },
    { t: "Ordre à cours limité (limit order)", d: "Ordre d’achat avec prix maximum (ou de vente avec prix minimum) et quantité maximale.", s: "bubbles" },
    { t: "Call market", d: "Marché où les ordres à cours limité sont rassemblés et exécutés à un prix unique d’équilibre quand le marché est « appelé ».", s: "bubbles" },
    { t: "Valeur fondamentale (modèle simple)", d: "Valeur actualisée des dividendes futurs : D/r avec D = (H+L)/2. Ex. 0,70 / 0,10 = 7 $.", s: "bubbles" },
    { t: "Bulle financière", d: "Situation où les prix montent si fortement et durablement qu’ils dépassent les valorisations justifiées par les fondamentaux, rendant un effondrement soudain probable (FT Lexicon).", s: "bubbles" },
    { t: "Bulle négative", d: "Baisse excessive après un choc négatif : les traders de tendance vendent en anticipant la poursuite de la baisse, sans que les fondamentalistes aient les ressources pour corriger (Steiglitz & Shapiro, 1998).", s: "bubbles" },
    { t: "Tulipmania", d: "Bulle hollandaise du XVIIe siècle sur les bulbes de tulipe ; les tulipes pouvant être produites, la correction est venue avec la panique.", s: "bubbles" },
    { t: "Non-Farm Payrolls", d: "Rapport mensuel sur l’emploi aux États-Unis, publié à 13:30 GMT ; l’une des statistiques les plus importantes.", s: "cycle" },
    { t: "FOMC", d: "Comité de politique monétaire de la Fed ; son communiqué sur les taux est publié vers 19:00 GMT les jours de réunion.", s: "cycle" },
    { t: "Indice pondéré par les prix", d: "Indice (comme le Dow Jones, 30 titres) où les actions au prix le plus élevé pèsent le plus ; ex. Boeing + Goldman Sachs ≈ 15 % du Dow.", s: "cycle" },
    { t: "Earnings season", d: "Période de publication des résultats trimestriels (janvier, avril, juillet, octobre aux US), marquée par une forte volatilité.", s: "cycle" }
  ],
  exos: ["ratio", "dr", "ballholt", "dealerspread"]
});
