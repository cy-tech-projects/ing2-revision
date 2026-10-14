/* Chapitre 2 : fiche de cours et définitions */
CHAPTERS.push({
  id: "ch2", num: 2,
  title: "Marchés actions et valorisation",
  en: "Equity markets and equity valuation",
  blurb: "Dette vs actions, hybrides, styles de gestion, efficience des marchés, Markowitz, IPO, rights issues, grandes bourses, ADR, prêt de titres et portfolio trading.",
  sections: [
    { id: "debt", t: "Dette vs actions", html: `
<p>La plupart des entreprises sont financées par un mélange de <b>dette</b> (prêts bancaires, billets de trésorerie, obligations, crédit fournisseur) et de <b>capitaux propres</b> (actionnaires ordinaires — <i>ordinary shareholders</i> au Royaume-Uni). L’action préférentielle est parfois classée en capitaux propres mais c’est un <b>hybride</b>.</p>
<h4>Dette « straight » classique</h4>
<ul>
<li>Les prêteurs exigent un <b>rendement plus faible</b> que les actionnaires : obligation légale de payer intérêts et principal, dette parfois <b>garantie</b> par des actifs.</li>
<li>Beaucoup de dette = <b>leverage</b> (US) / <b>gearing</b> (UK) : <b>arme à double tranchant</b>. Bien utilisée, les profits reviennent aux actionnaires ; en cas de mauvaise performance, il faut quand même payer les intérêts → risque de <b>détresse financière</b> (action des créanciers, faillite).</li>
<li>Les <b>intérêts sont déductibles</b> de l’impôt (coût effectif de la dette réduit), pas les dividendes.</li>
</ul>
<h4>Actions ordinaires (common stock / ordinary shares)</h4>
<ul>
<li>Propriétaires partiels, (en général) <b>droit de vote</b>. <b>Capital-risque</b> : rang le plus bas dans la structure du capital, <b>créance résiduelle</b>, payés <b>en dernier</b> en liquidation.</li>
<li>Pas d’obligation de verser un dividende (alors que les intérêts sont obligatoires, sauf accord exceptionnel des créanciers).</li>
<li>Gain : hausse du cours et/ou dividendes croissants. Plus <b>coûteux</b> que la dette pour l’entreprise (rendement exigé plus élevé + dividendes non déductibles), mais on peut <b>couper le dividende</b> en cas de difficulté.</li>
<li>Les <b>start-ups</b> se financent surtout en actions (les actionnaires attendent, souvent jusqu’à une offre publique).</li>
<li><b>Actions sans droit de vote / dual-class</b> : le contrôle reste aux actions votantes (qui cotent souvent avec une <b>prime</b>) ; stabilité de la stratégie, protection anti-OPA ; critiquées (« actionnaires de seconde classe »).</li>
</ul>
<div class="note"><b>Responsabilité limitée</b> : la société est une <b>personne morale</b> distincte (elle contracte et plaide en son nom). Si elle fait faillite, les actionnaires perdent <b>au maximum leur mise</b> ; ils ne doivent rien de plus aux créanciers (les dirigeants peuvent être poursuivis en cas de faute).</div>` },
    { id: "features", t: "Caractéristiques des actions et dividendes", html: `
<ul>
<li><b>Valeur nominale (par value)</b> à l’émission ; sans rapport avec la valeur de marché.</li>
</ul>
<div class="formulas"><div class="formula"><span>Capitalisation boursière</span> = Nombre d’actions en circulation × Cours actuel<small>Souvent calculée sur une base <b>entièrement diluée</b> : on ajoute les actions qui seraient créées par exercice de stock-options et conversion d’obligations convertibles.</small></div></div>
<ul>
<li><b>Partly paid</b> : une partie du prix payée à l’émission, le reste appelé à des dates fixées (ex. privatisations britanniques en plusieurs versements).</li>
<li><b>Capital autorisé</b> : montant maximum d’actions pouvant être émis, fixé dans le <i>memorandum of association</i> (UK) ou les <i>articles of incorporation</i> (US) ; augmentable avec l’accord des actionnaires.</li>
</ul>
<h4>Dividendes</h4>
<ul>
<li>Versés annuellement, semestriellement ou trimestriellement ; généralement en <b>cash</b>, parfois en <b>actions</b> (<i>stock dividend</i>).</li>
<li><b>Cum-dividend</b> : l’acheteur a droit au prochain dividende.</li>
<li><b>Ex-dividend (xd)</b> : l’acheteur n’y a <b>pas</b> droit (il va au vendeur). L’action passe xd environ une semaine avant le paiement (le temps de mettre à jour le registre).</li>
<li>À la date xd, le cours <b>baisse d’environ le montant du dividende</b>.</li>
</ul>
<h4>Titres hybrides</h4>
<table><tr><th>Titre</th><th>Caractéristiques</th></tr>
<tr><td><b>Preferred stock</b> (preference shares UK)</td><td>Dividende (normalement fixe) payé <b>avant</b> celui des ordinaires ; <b>pas d’échéance</b> ; rang supérieur en liquidation ; <b>pas de droit de vote</b>.</td></tr>
<tr><td><b>Cumulative preferred</b></td><td>Un dividende non payé une année doit l’être plus tard ; les <b>arriérés</b> sont payés avant tout dividende aux ordinaires.</td></tr>
<tr><td><b>Convertible preferred</b></td><td>Convertible en actions ordinaires ; avant conversion, moins risqué (rang supérieur, dividende fixe).</td></tr>
<tr><td><b>Convertible bond (CB)</b></td><td>Obligation convertible en un nombre (normalement) fixe d’actions, <b>au choix du porteur</b>, avant une date donnée.</td></tr></table>
<p>Techniquement, la préférentielle est une créance résiduelle (payée après la dette, avant les ordinaires), mais pour la <b>valorisation</b> on la traite comme un <b>titre à revenu fixe</b>.</p>` },
    { id: "styles", t: "Styles de gestion et asset allocation", html: `
<ul>
<li>Acheteurs d’actions : particuliers, entreprises, États, institutionnels (fonds de pension, assureurs, fonds mutuels = véhicules collectifs gérés par des professionnels contre des frais).</li>
<li>Gérants = <b>buy side</b> ; trading et courtage = <b>sell side</b>. Gérants traditionnels = fonds <b>long-only</b>.</li>
</ul>
<div class="two">
<div class="note"><b>Gestion passive</b> : <b>répliquer</b> un indice de référence (index tracker). Acheter tout l’indice coûte cher → <b>échantillonnage</b> (sous-ensemble), d’où un risque d’<b>erreur de suivi</b> (tracking error).</div>
<div class="note"><b>Gestion active</b> : <b>battre</b> un indice de référence (S&amp;P 500, MSCI World). Surperformer, ajusté du risque = <b>générer de l’alpha positif</b>.</div>
</div>
<div class="two">
<div class="note"><b>Growth</b> : entreprises à forte croissance (ex. <b>TMT</b> : technologie, médias, télécoms) ou dont la croissance est sous-estimée ; gains surtout via <b>plus-values</b>.</div>
<div class="note"><b>Value</b> : entreprises jugées <b>sous-évaluées</b> (creux d’activité, secteur passé de mode) ; gains via plus-values et/ou <b>dividendes élevés</b>.</div>
</div>
<h4>Asset allocation</h4>
<ul>
<li>Répartition entre <b>classes d’actifs</b> (obligations, actions, cash), <b>zones géographiques</b> (US, Europe, Extrême-Orient) et <b>secteurs</b> (pharma, industrie, distribution) ; ensuite choix des titres.</li>
<li><b>Tactical asset allocation</b> : pondérations ajustées périodiquement selon les prévisions économiques et de marché.</li>
<li>Exemple : poids des US dans l’indice mondial = <b>40 %</b> ; le comité décide d’être <b>overweight</b> et monte à <b>50 %</b> pour le trimestre ; l’équipe US choisit les titres.</li>
<li><b>Top-down</b> (allocation d’abord, puis titres) vs <b>bottom-up</b> (part de la sélection de titres). L’essence de l’allocation, c’est le <b>timing</b> ; approche souvent <b>contrarian</b> : acheter après une baisse (sous-évaluation), vendre au sommet (surévaluation).</li>
<li><b>Actifs alternatifs</b> : matières premières, immobilier, hedge funds, <b>private equity</b> (participations dans des sociétés non cotées, revente sous <b>3 à 5 ans</b> via IPO, cession à un investisseur ou trade sale).</li>
<li><b>Chinese Wall</b> : séparation entre la gestion d’actifs et le reste de la banque (courtage, trading, émissions) pour que les gérants agissent dans l’intérêt de leurs clients.</li>
</ul>` },
    { id: "emh", t: "Efficience des marchés", html: `
<ul>
<li>Il est très difficile de battre l’indice <b>de façon constante</b> → essor de la gestion passive. Une surperformance de quelques années peut être <b>aléatoire</b> ; les fonds gagnants tendent ensuite à sous-performer (<b>retour à la moyenne</b>, ou style qui ne marche plus).</li>
<li><b>Marché efficient</b> : l’information est déjà <b>entièrement reflétée</b> dans les prix.</li>
</ul>
<table><tr><th>Forme (Fama)</th><th>Information reflétée dans les prix</th><th>Conséquence</th></tr>
<tr><td><b>Faible</b></td><td>L’historique des prix passés</td><td>L’analyse technique (chartisme) est inutile</td></tr>
<tr><td><b>Semi-forte</b></td><td>Toute l’information <b>publique</b></td><td>L’analyse fondamentale ne trouve pas de titres mal évalués de façon non aléatoire</td></tr>
<tr><td><b>Forte</b></td><td>Toute l’information, y compris <b>privée</b></td><td>Même les initiés ne pourraient pas profiter de leur information</td></tr></table>
<ul>
<li>Si le prix reflète toute l’information, seule une <b>nouvelle information</b> (inconnaissable, bonne ou mauvaise) le fait bouger → <b>random walk</b>.</li>
<li>En pratique, analystes et gérants actifs pensent trouver des prix qui ne reflètent pas les fondamentaux (ventes paniques, achats euphoriques).</li>
<li>Presque personne ne croit à la forme <b>forte</b>. L’efficience varie selon les marchés : <b>blue chips</b> efficientes, <b>small caps</b> moins → <b>trackers à bas coût pour les blue chips</b>, <b>gestion active pour les small caps</b>.</li>
</ul>
<h4>Bulles</h4>
<ul>
<li>Prix extravagants non justifiés par les fondamentaux, ex. bulle <b>dot-com</b> (éclatement en 2000).</li>
<li><b>Bigger fool</b> : acheter non parce que le titre vaut ce prix, mais pour le revendre plus cher à un « plus fou » avant l’effondrement. Très risqué : suppose un talent de market timing. L’effondrement peut être déclenché par une mauvaise nouvelle aléatoire suivie de ventes paniques.</li>
</ul>` },
    { id: "mpt", t: "Théorie moderne du portefeuille (Markowitz)", html: `
<ul>
<li><b>Harry Markowitz</b>, <i>Journal of Finance</i>, <b>1952</b> : le risque peut être réduit par la diversification, et on peut le quantifier.</li>
<li>Un investisseur rationnel ne prend plus de risque que s’il est <b>compensé par plus de rendement</b>.</li>
<li>Risque d’un actif = <b>écart-type (σ)</b> des rendements espérés ; variance = σ². On analyse un actif selon sa <b>contribution au risque et au rendement du portefeuille</b>, pas isolément.</li>
</ul>
<table><tr><th></th><th>Action A</th><th>Action B</th></tr>
<tr><td>Rendement espéré</td><td>20 %</td><td>25 %</td></tr>
<tr><td>Risque σ</td><td>30 %</td><td>35 %</td></tr>
<tr><td>Variance σ²</td><td>900</td><td>1225</td></tr></table>
<p>Portefeuille 70 % A / 30 % B :</p>
<div class="formulas">
<div class="formula"><span>Rendement</span> = 0,7×20 + 0,3×25 = <b>21,5 %</b></div>
<div class="formula"><span>Risque moyen pondéré</span> = 0,7×30 + 0,3×35 = 31,5 %<small>Ignore l’effet de diversification.</small></div>
<div class="formula"><span>σp²</span> = (w₁σ₁)² + (w₂σ₂)² + 2·w₁·w₂·σ₁·σ₂·ρ₁₂<small>Avec ρ = 0,4 : 21² + 10,5² + 2×0,7×0,3×30×35×0,4 = 441 + 110,25 + 176,4 = <b>727,65</b> → σp = √727,65 ≈ <b>26,97 %</b></small></div>
</div>
<div class="note">Le risque du portefeuille (≈ 26,97 %) est <b>inférieur à celui de chaque actif</b> (30 % et 35 %) : c’est l’<b>effet de diversification</b> obtenu en combinant des actifs imparfaitement corrélés. Plus la corrélation est faible, plus le risque baisse.</div>
<ul>
<li>Courbe risque-rendement : en ajoutant B à un portefeuille 100 % A, on peut d’abord <b>augmenter le rendement tout en baissant le risque</b> ; au-delà d’un certain point, plus de rendement exige plus de risque.</li>
</ul>
<div class="shots">${FIG("c2-p040", "Risque-rendement selon les proportions de A et B (ρ = +0,4)", "sm")}${FIG("c2-p042", "Risque du portefeuille 70/30 selon la corrélation", "sm")}</div>
<h4>CAPM et limites</h4>
<ul>
<li>Le <b>CAPM</b> ajoute des hypothèses : <b>mêmes anticipations</b> pour tous sur rendements et risques ; l’<b>écart-type</b> est une bonne mesure du risque (alors qu’il néglige les situations extrêmes : paniques, crises de liquidité).</li>
<li>La diversification ne marche pas toujours : en <b>krach</b>, les corrélations tendent vers <b>1</b> (tout baisse en même temps).</li>
<li>Existence d’un <b>actif sans risque</b> (σ = 0) : débat sur lequel choisir (T-bills courts ou obligations d’État longues).</li>
</ul>` },
    { id: "ipo", t: "Marché primaire : IPO", html: `
<ul>
<li><b>IPO</b> (initial public offering) : première offre d’actions au public ; actions existantes des fondateurs (prise de bénéfices) et/ou <b>nouvelles actions</b> (lever du capital), souvent les deux.</li>
<li>Conseil d’une banque d’investissement, département <b>ECM</b> (Equity Capital Markets).</li>
</ul>
<h4>Méthodes d’émission</h4>
<ul>
<li><b>Prix fixe</b> : risque de prix trop élevé (demande insuffisante) ou trop bas (l’entreprise lève moins).</li>
<li><b>Enchère</b> (<i>tender issue</i> au UK) : risque d’offres trop basses ou d’investisseurs (surtout particuliers) qui s’abstiennent.</li>
<li>Aujourd’hui : <b>fourchette de prix</b>, prix final fixé en fin de processus après mesure de la demande (valorisation difficile quand les actifs sont <b>intangibles</b>).</li>
</ul>
<h4>Les éléments d’une IPO</h4>
<table><tr><th>Élément</th><th>Contenu</th></tr>
<tr><td><b>Lead manager / bookrunner</b></td><td>Banque responsable de tout le processus (auditeurs, avocats, registraires, régulateurs, bourse).</td></tr>
<tr><td><b>Syndication</b></td><td>Syndicat d’établissements qui place et, en général, <b>garantit (underwrite)</b> l’émission : l’émetteur est sûr de lever les fonds ; les garants risquent de rester avec les titres. Rémunération = <b>écart entre prix d’émission et prix payé à l’entreprise</b>. Si trop risqué : <b>best endeavours</b> seulement.</td></tr>
<tr><td><b>Valorisation</b></td><td>Actifs, ventes, profits, comparables, flux futurs → <b>fourchette de prix</b>.</td></tr>
<tr><td><b>Prospectus initial</b></td><td>Aux US : <b>red herring</b> (avertissement en rouge : pas encore approuvé par la <b>SEC</b>) ; sans prix d’offre ; vente impossible avant approbation.</td></tr>
<tr><td><b>Bookbuilding</b></td><td><b>Roadshows</b> ; mesure de la demande à différents prix ; prix fixe et allocation (institutionnels / particuliers) ; <b>prospectus final</b>.</td></tr>
<tr><td><b>Greenshoe</b></td><td>Option de <b>surallocation</b> : acheter jusqu’à <b>15 %</b> d’actions en plus si la demande est forte (nom : Green Shoe Manufacturing Company).</td></tr>
<tr><td><b>Aftermarket</b></td><td>Les garants soutiennent le titre en agissant comme <b>market makers</b>.</td></tr></table>
<h4>Exemples</h4>
<ul>
<li><b>Facebook</b> : dépôt à la SEC le 1er février 2012 (bénéfice 1 Md$ en 2011, +65 %). IPO le <b>18 mai 2012</b> : 421 233 615 actions à <b>38 $</b>, <b>16 Md$</b> levés (record). Chute rapide : moins de la moitié du prix en août 2012 ; <b>57 % des actions vendues par des initiés</b> ; GM retire 10 M$ de pub ; critique de <b>Morgan Stanley</b> (prix trop élevé). Retour au prix d’IPO en août 2013.</li>
<li><b>Google</b> : 6 ans privé ; IPO le <b>19 août 2004</b> par <b>enchère hollandaise (Dutch auction)</b>. Fourchette 108–135 $ ramenée à 85–95 $, prix <b>85 $</b> ; clôture du 1er jour 100,34 $ (+18 %). Contexte post-bulle dot-com.</li>
<li><b>Amazon</b> (1997) : « leading online retailer of books », 80 000 utilisateurs/jour, 256 employés, fondée en 1994. CA de 511 000 $ à 15,75 M$. Fourchette 12–14 $, prix <b>18 $</b> ; <b>54 M$</b> levés, valeur portée à 438 M$. Aller vite pour ne pas manquer sa fenêtre de croissance.</li>
</ul>
<h4>Alternatives et sortie de cote</h4>
<ul>
<li><b>Placement privé</b> : placer directement auprès de grands institutionnels ; moins cher, pour de petites émissions.</li>
<li><b>Enchère directe</b> sans garants (Google) : peu susceptible de remplacer l’IPO classique sauf cas particuliers.</li>
<li><b>Going private</b> : un fonds de <b>private equity</b> rachète une société cotée et la retire de la bourse (titres jugés sous-évalués par un marché court-termiste ; incitations fortes pour le management, qui prend une participation) ; retour possible en bourse par IPO plus tard.</li>
</ul>` },
    { id: "rights", t: "Émissions ultérieures : rights issue", html: `
<ul>
<li>Une société déjà cotée peut émettre de nouvelles actions. En Europe : la <b>rights issue</b> (droits préférentiels de souscription, <i>pre-emption rights</i>) : nouvelles actions offertes aux <b>actionnaires existants</b>, au prorata de leur détention, généralement <b>avec une décote</b>. Ils peuvent exercer ou <b>vendre leurs droits</b>.</li>
<li>Aux US les rights issues sont rares : <b>general cash offer</b> aux actionnaires existants et nouveaux via des garants.</li>
<li>La décote a un effet de <b>dilution</b> sur la valeur des actions.</li>
</ul>
<h4>Exemple : Company Z</h4>
<ul>
<li>1 000 000 actions à 5 $ → valeur 5 M$. Besoin de 1 M$ : <b>1 action nouvelle pour 4</b> détenues à <b>4 $</b> (décote de 20 %).</li>
<li>Actions après émission : 1 000 000 + 250 000 = <b>1,25 M</b>. Valeur : 5 M$ + 1 M$ = 6 M$.</li>
</ul>
<div class="formulas">
<div class="formula"><span>Prix théorique ex-droit (TERP)</span> = 6 M$ / 1,25 M = <b>4,80 $</b></div>
<div class="formula"><span>Valeur du droit (nil paid)</span> = 4,80 − 4,00 = <b>0,80 $</b> par nouvelle action<small>Pas 1 $ (= 5 − 4), car il faut tenir compte de la <b>dilution</b>.</small></div>
</div>
<p><b>Nil paid</b> : l’acheteur du droit devra encore payer 4 $ par action pour l’exercer.</p>
<h4>Choix de l’actionnaire (100 actions + 100 $ cash = 600 $)</h4>
<ul>
<li><b>Exerce</b> : paie 25 × 4 = 100 $ → 125 actions × 4,80 = <b>600 $</b>.</li>
<li><b>Vend ses droits</b> : 100 × 4,80 + 25 × 0,80 + 100 = 480 + 20 + 100 = <b>600 $</b>.</li>
<li>En théorie, sa richesse ne change pas. En pratique, la valeur dépend de l’<b>usage des fonds</b> et des perspectives ; une rights issue peut être un <b>signal négatif</b> (ex. banques britanniques mi-2008 après les pertes sur le crédit).</li>
</ul>` },
    { id: "secondary", t: "Marchés secondaires et grandes bourses", html: `
<div class="two">
<div class="note"><b>Order-driven</b> (order-matching) : les ordres d’achat et de vente sont <b>directement appariés</b> (parquet et/ou ordinateurs).</div>
<div class="note"><b>Quote-driven</b> : des <b>market makers</b> affichent des prix bid/offer en tant que principal, sur leur propre stock ; les autres traitent avec eux.</div>
</div>
<p>Le NYSE et le LSE <b>combinent</b> les deux.</p>
<h4>NYSE</h4>
<ul>
<li>Né en <b>1792</b> : 24 courtiers sous un <b>platane (buttonwood tree)</b> de Wall Street. 28 octobre 1997 : plus d’un milliard d’actions échangées.</li>
<li>Combine criée sur le parquet et systèmes électroniques. Deux acteurs : <b>floor brokers</b> (agents, commission, meilleur prix pour les clients) et <b>specialists</b> (commissaires-priseurs : une action = un specialist, à un <b>trading post</b> ; marché ordonné ; market maker « d’urgence » qui achète/vend sur stock en cas de déséquilibre).</li>
</ul>
<h4>Nasdaq</h4>
<ul><li>Plus grand marché électronique US, <b>sans parquet</b>, entièrement <b>quote-driven</b> ; plusieurs market makers par titre (on peut comparer) ; obligation d’afficher des prix fermes à double sens.</li></ul>
<h4>Euronext</h4>
<ul>
<li>Opérateur paneuropéen basé à <b>Amsterdam</b> : Amsterdam, Bruxelles, Dublin, Lisbonne, Milan, Oslo, Paris + compensation/règlement. Coté (ticker <b>ENX</b>), actionnariat dispersé (Euroclear, BNP Paribas, Société Générale, Crédit Agricole, BlackRock, Vanguard…), pas d’actionnaire majoritaire.</li>
<li>Historique : <b>2000</b> fusion Amsterdam-Bruxelles-Paris ; <b>2002</b> rachat du LIFFE ; <b>2007</b> fusion avec le NYSE (NYSE Euronext) ; <b>2013</b> rachat par ICE ; <b>2014</b> introduction en bourse, de nouveau indépendant.</li>
</ul>
<h4>Tokyo (TSE)</h4>
<ul>
<li>Refondée en 1949 ; parquet fermé en <b>1999</b> ; carnet d’ordres électronique. Marché <b>purement order-driven</b>, sans specialists ni market makers.</li>
<li><b>Zaraba</b> : appariement continu pendant la séance. <b>Itayose</b> : fixe un <b>prix unique</b> d’ouverture et de clôture des sessions matin et après-midi (ordres accumulés avant l’ouverture).</li>
<li>Anti-volatilité : exécution immédiate seulement si le prix est proche du dernier prix ; <b>limites de variation journalières</b>.</li>
</ul>
<h4>Chine et Inde</h4>
<ul>
<li><b>HKEx</b> : remonte au XIXe s. ; fusion avec le Hong Kong Futures Exchange en 2000 ; order-driven.</li>
<li><b>Shanghai (SSE)</b> : fondée en 1990, la plus grande de Chine continentale ; institution à but non lucratif sous la <b>CSRC</b> ; appariement électronique, sans papier (book-entry).</li>
<li><b>Bombay (BSE)</b> : 1875 ; passage de la criée à l’électronique order-driven en 1995 ; plus grand nombre de sociétés cotées au monde (<b>4 700+</b> vs 2 200–2 400 au NYSE) ; partenariats avec Deutsche Börse et Singapore Exchange.</li>
</ul>` },
    { id: "other", t: "ADR, prêt de titres, portfolio trading", html: `
<h4>Depository receipts (DR)</h4>
<ul>
<li>Certificats négociables émis par une banque <b>en monnaie locale</b> contre un dépôt d’actions d’une société <b>étrangère</b>. Pour l’émetteur : accès au capital international, plus de liquidité. Pour l’investisseur : moyen simple d’investir à l’étranger (devise et règlement locaux).</li>
<li><b>ADR</b> (American DR), créés en <b>1927</b> pour contourner l’interdiction faite aux sociétés britanniques d’enregistrer leurs actions à l’étranger. Cotés et versant des dividendes <b>en dollars</b>, échangés comme des actions US.</li>
</ul>
<h4>Prêt de titres (stock lending)</h4>
<ul>
<li>Les détenteurs (gérants, traders) prêtent leurs actions contre une <b>commission</b> (parfois via un intermédiaire).</li>
<li>Emprunteurs : trader qui a vendu sans pouvoir acheter ; <b>vendeur à découvert</b> (vend ce qu’il n’a pas pour racheter moins cher) ; trader d’options qui se couvre par des positions courtes.</li>
<li>La commission dépend du type et de la quantité, de l’offre et de la demande, et de la durée (fixe ou reconduite chaque jour).</li>
</ul>
<h4>Portfolio (basket) trading</h4>
<p>Aide les institutionnels (fonds de pension, gérants, hedge funds) à acheter ou vendre de <b>gros paniers</b> d’actions en minimisant coûts et risques.</p>
<table><tr><th>Principal / risk basis</th><th>Agency basis</th></tr>
<tr><td>Le broker-dealer est <b>contrepartie</b> : il cote un prix pour tout le portefeuille (prime ou décote vs valeur de marché), puis le dénoue sur le marché. <b>Il porte le risque</b>.</td><td>Le broker agit comme <b>agent</b> contre <b>commission</b>, exécute au meilleur prix sur le marché. <b>Aucun risque</b> pour lui.</td></tr></table>` }
  ],
  defs: [
    { t: "Leverage / gearing", d: "Proportion importante de dette dans le financement (leverage aux US, gearing au UK). Arme à double tranchant : amplifie les profits des actionnaires mais augmente le risque de détresse financière.", s: "debt" },
    { t: "Détresse financière", d: "Situation où l’entreprise peine à honorer sa dette : actions des créanciers pour récupérer leur argent, voire faillite.", s: "debt" },
    { t: "Déductibilité des intérêts", d: "Dans la plupart des pays, les intérêts réduisent l’impôt (coût effectif de la dette plus faible), contrairement aux dividendes.", s: "debt" },
    { t: "Créance résiduelle (residual claim)", d: "Les actionnaires ordinaires sont payés après tous les autres investisseurs, en particulier en liquidation.", s: "debt" },
    { t: "Dual-class share structure", d: "Structure avec actions votantes et non votantes : le contrôle reste aux votantes (cotées avec prime) ; stabilité et protection contre les OPA, mais crée des « actionnaires de seconde classe ».", s: "debt" },
    { t: "Responsabilité limitée", d: "La société est une personne morale distincte ; en cas de faillite, l’actionnaire ne peut perdre que sa mise.", s: "debt" },
    { t: "Par value (valeur nominale)", d: "Valeur attribuée à l’action lors de son émission ; elle n’a généralement aucun rapport avec la valeur de marché.", s: "features" },
    { t: "Capitalisation boursière", d: "Nombre d’actions en circulation × cours actuel ; souvent calculée sur une base entièrement diluée.", s: "features" },
    { t: "Base entièrement diluée", d: "Calcul qui inclut les actions déjà émises et celles qui seraient créées par l’exercice de stock-options et la conversion d’obligations convertibles.", s: "features" },
    { t: "Partly paid share", d: "Action dont seule une partie du prix a été payée à l’émission ; la société peut appeler le reste à des dates fixées.", s: "features" },
    { t: "Capital autorisé", d: "Montant maximum d’actions qu’une société peut émettre, fixé dans le memorandum of association (UK) ou les articles of incorporation (US).", s: "features" },
    { t: "Cum-dividend", d: "Une action achetée cum-dividend donne droit au prochain dividende.", s: "features" },
    { t: "Ex-dividend (xd)", d: "L’acheteur n’a pas droit au prochain dividende (il revient au vendeur) ; à la date xd, le cours baisse d’environ le montant du dividende.", s: "features" },
    { t: "Stock dividend", d: "Dividende versé sous forme d’actions supplémentaires au lieu de cash.", s: "features" },
    { t: "Cumulative preferred stock", d: "Action préférentielle dont les dividendes non versés s’accumulent (arriérés) et doivent être payés avant tout dividende aux ordinaires.", s: "features" },
    { t: "Convertible preferred stock", d: "Action préférentielle convertible en actions ordinaires ; moins risquée avant conversion (rang supérieur, dividende fixe).", s: "features" },
    { t: "Convertible bond (CB)", d: "Obligation convertible, au choix du porteur, en un nombre (normalement) fixe d’actions ordinaires avant une date donnée.", s: "features" },
    { t: "Buy side / sell side", d: "Buy side : gérants de fonds qui investissent. Sell side : activités de trading et de courtage des banques.", s: "styles" },
    { t: "Long-only fund", d: "Fonds traditionnel (ex. fonds de pension) qui ne détient que des positions acheteuses.", s: "styles" },
    { t: "Gestion passive", d: "Le gérant cherche à répliquer un indice de référence (index tracker), parfois par échantillonnage.", s: "styles" },
    { t: "Tracking error", d: "Écart de performance entre un fonds indiciel et son indice, notamment quand le gérant n’achète qu’un échantillon des titres.", s: "styles" },
    { t: "Gestion active", d: "Le gérant cherche à battre un indice de référence (S&P 500, MSCI World).", s: "styles" },
    { t: "Alpha positif", d: "Surperformance d’un indice de référence ajustée du risque.", s: "styles" },
    { t: "Growth investing", d: "Acheter des entreprises à forte croissance (ex. TMT) ou dont la croissance est sous-estimée ; gains surtout en plus-values.", s: "styles" },
    { t: "Value investing", d: "Acheter des entreprises jugées sous-évaluées (creux d’activité, secteur passé de mode) ; gains en plus-values et/ou dividendes élevés.", s: "styles" },
    { t: "TMT", d: "Technology, media and telecommunications : secteurs typiques de la gestion growth.", s: "styles" },
    { t: "Tactical asset allocation", d: "Allocation dont les pondérations (classes, zones, secteurs) sont ajustées périodiquement selon les prévisions économiques et de marché.", s: "styles" },
    { t: "Overweight", d: "Actif ou secteur qui pèse plus que la normale dans un portefeuille par rapport à l’indice (ex. US à 50 % contre 40 % dans l’indice).", s: "styles" },
    { t: "Top-down / bottom-up", d: "Top-down : allocation d’actifs d’abord, choix des titres ensuite. Bottom-up : part de la sélection individuelle des titres.", s: "styles" },
    { t: "Approche contrarian", d: "Acheter après une baisse (marché sous-évalué) et vendre quand le marché semble au sommet (surévalué).", s: "styles" },
    { t: "Private equity", d: "Fonds qui achètent des participations dans des sociétés non cotées pour une forte croissance du capital, et les revendent en 3 à 5 ans (IPO, cession, trade sale).", s: "styles" },
    { t: "Chinese Wall", d: "Ensemble de dispositifs séparant la gestion d’actifs du reste de la banque (courtage, trading, émissions) pour éviter les conflits d’intérêts.", s: "styles" },
    { t: "Marché efficient", d: "Marché où l’information est déjà entièrement reflétée dans les prix des actions.", s: "emh" },
    { t: "Efficience faible", d: "L’historique des prix est entièrement reflété dans les prix actuels → l’analyse technique est inutile.", s: "emh" },
    { t: "Efficience semi-forte", d: "Toute l’information publique est reflétée dans les prix → l’analyse fondamentale ne peut pas battre le marché de façon non aléatoire.", s: "emh" },
    { t: "Efficience forte", d: "Toute l’information, même non publique, est reflétée dans les prix → même les initiés ne pourraient pas en profiter. Presque personne n’y croit.", s: "emh" },
    { t: "Bigger fool", d: "Investissement fait non pour ses fondamentaux mais dans l’espoir de revendre plus cher à un « plus fou » avant l’effondrement.", s: "emh" },
    { t: "MPT (Modern Portfolio Theory)", d: "Théorie de Markowitz (1952) : on réduit le risque en diversifiant ; on évalue un actif par sa contribution au risque et au rendement du portefeuille.", s: "mpt" },
    { t: "Écart-type (σ) / variance", d: "Mesure du risque d’un actif : dispersion des rendements. La variance est le carré de l’écart-type (σ²).", s: "mpt" },
    { t: "Coefficient de corrélation (ρ)", d: "Mesure (de −1 à +1) de la façon dont deux actifs évoluent ensemble ; plus il est faible, plus la diversification réduit le risque.", s: "mpt" },
    { t: "Effet de diversification", d: "Combiner des actifs imparfaitement corrélés donne un risque de portefeuille inférieur à la moyenne pondérée des risques.", s: "mpt" },
    { t: "CAPM", d: "Capital Asset Pricing Model : prolonge la MPT avec des hypothèses (mêmes anticipations pour tous, σ comme mesure du risque, actif sans risque).", s: "mpt" },
    { t: "Actif sans risque", d: "Actif d’écart-type nul supposé par la MPT ; en pratique T-bills courts ou obligations d’État longues (débat).", s: "mpt" },
    { t: "IPO", d: "Initial public offering : première offre d’actions d’une société au public (actions existantes et/ou nouvelles).", s: "ipo" },
    { t: "ECM", d: "Equity Capital Markets : département d’une banque d’investissement qui gère les IPO et autres émissions d’actions.", s: "ipo" },
    { t: "Tender issue", d: "Nom britannique d’une émission d’actions par enchère, utilisée en cas d’incertitude sur le prix.", s: "ipo" },
    { t: "Lead manager / bookrunner", d: "Banque responsable de l’ensemble du processus d’IPO, en lien avec les conseillers, les régulateurs et la bourse.", s: "ipo" },
    { t: "Underwriting (garantie)", d: "Le syndicat garantit à l’émetteur la levée des fonds et risque de rester avec les titres ; rémunération = écart entre prix d’émission et prix payé à l’entreprise.", s: "ipo" },
    { t: "Best endeavours", d: "Engagement à faire de son mieux pour placer les titres, sans garantie, quand l’émission est jugée trop risquée.", s: "ipo" },
    { t: "Red herring", d: "Prospectus préliminaire aux US, avec un avertissement en rouge : non encore approuvé par la SEC ; sans prix d’offre.", s: "ipo" },
    { t: "Bookbuilding", d: "Processus (roadshows) où les garants mesurent la demande à différents prix avant de fixer le prix et l’allocation.", s: "ipo" },
    { t: "Roadshow", d: "Présentations aux investisseurs pour promouvoir l’émission pendant le bookbuilding.", s: "ipo" },
    { t: "Greenshoe", d: "Option de surallocation permettant aux garants d’acheter jusqu’à 15 % d’actions supplémentaires si la demande est forte.", s: "ipo" },
    { t: "Aftermarket", d: "Période après l’émission où les garants soutiennent le titre en agissant comme market makers.", s: "ipo" },
    { t: "Dutch auction", d: "Enchère hollandaise : méthode non traditionnelle utilisée par Google en 2004 pour vendre ses actions directement aux investisseurs.", s: "ipo" },
    { t: "Placement privé", d: "Placement direct des actions auprès de grands institutionnels, moins coûteux qu’une IPO, pour de petites émissions.", s: "ipo" },
    { t: "Going private", d: "Rachat d’une société cotée par un fonds de private equity qui la retire de la bourse.", s: "ipo" },
    { t: "Rights issue", d: "Émission de nouvelles actions offertes aux actionnaires existants au prorata de leur détention, avec une décote (pre-emption rights). Principale méthode en Europe.", s: "rights" },
    { t: "General cash offer", d: "Méthode US d’émission d’actions nouvelles proposées aux actionnaires existants et nouveaux via des garants.", s: "rights" },
    { t: "Nil paid rights", d: "Droits vendus sans avoir été exercés : l’acheteur devra encore payer le prix de souscription pour obtenir les actions.", s: "rights" },
    { t: "TERP", d: "Theoretical ex-rights price : (valeur avant + fonds levés) / nombre total d’actions après l’émission. Ex. 6 M$ / 1,25 M = 4,80 $.", s: "rights" },
    { t: "Dilution", d: "Baisse de la valeur par action due à l’émission d’actions nouvelles à prix décoté.", s: "rights" },
    { t: "Order-driven market", d: "Marché où les ordres d’achat et de vente des investisseurs sont directement appariés ; le prix résulte de l’offre et de la demande (ex. TSE).", s: "secondary" },
    { t: "Quote-driven market", d: "Marché où des market makers affichent des prix bid/offer et traitent pour leur compte ; les autres participants traitent avec eux (ex. Nasdaq).", s: "secondary" },
    { t: "Floor broker", d: "Au NYSE, agent qui exécute les ordres de ses clients contre commission en cherchant le meilleur prix.", s: "secondary" },
    { t: "Specialist", d: "Au NYSE, commissaire-priseur d’un titre à son trading post : assure un marché ordonné et agit comme market maker d’urgence.", s: "secondary" },
    { t: "Zaraba", d: "Méthode d’appariement continu des ordres pendant la séance à la bourse de Tokyo.", s: "secondary" },
    { t: "Itayose", d: "Méthode de la bourse de Tokyo qui fixe un prix unique d’ouverture et de clôture des sessions en exécutant les ordres accumulés.", s: "secondary" },
    { t: "Depository receipt (DR)", d: "Certificat négociable émis par une banque en monnaie locale contre un dépôt d’actions d’une société étrangère.", s: "other" },
    { t: "ADR", d: "American Depository Receipt (1927) : coté et versant ses dividendes en dollars, échangé comme une action US.", s: "other" },
    { t: "Stock lending", d: "Prêt d’actions contre commission à un emprunteur (vendeur à découvert, trader d’options, trader qui doit livrer).", s: "other" },
    { t: "Short selling (vente à découvert)", d: "Vendre une action qu’on ne possède pas (empruntée) en espérant la racheter moins cher plus tard.", s: "other" },
    { t: "Portfolio (basket) trading", d: "Exécution de gros paniers d’actions pour des institutionnels, en minimisant coûts et risques.", s: "other" },
    { t: "Principal / risk basis", d: "Le broker-dealer achète ou vend tout le portefeuille comme contrepartie à un prix coté (prime/décote) et porte le risque de dénouement.", s: "other" },
    { t: "Agency basis", d: "Le broker exécute le portefeuille au meilleur prix en tant qu’agent, contre commission, sans prendre de risque.", s: "other" }
  ],
  exos: ["mktcap", "portfolio", "rights", "exdiv", "taa"]
});
