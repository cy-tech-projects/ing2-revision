/* Chapitre 4 : fiche de cours et définitions */
CHAPTERS.push({
  id: "ch4", num: 4,
  title: "Analyse fondamentale et valorisation",
  en: "Trading strategies and fundamental equity analysis",
  blurb: "EMH vs finance comportementale, arbitrage limité, bilan et compte de résultat, EBIT/EBITDA, EPS et dividendes, ratios, multiples (P/E, EV/EBITDA, q de Tobin), modèles d’actualisation des dividendes, CAPM, free cash flows, WACC et le cas LTCM.",
  sections: [
    { id: "emh", t: "Efficience, Fama et Shiller", html: `
<p><b>Hypothèse d’efficience (EMH)</b> : les prix reflètent les valeurs fondamentales. Agents rationnels, pas de frictions : le prix d’un titre égale la <b>somme actualisée des flux futurs espérés</b>, les investisseurs traitent correctement toute l’information (« ils comprennent la loi de Bayes ») et le taux d’actualisation est cohérent avec des préférences acceptables.</p>
<div class="note"><b>Pas de free lunch</b> : aucune stratégie ne peut obtenir durablement des rendements moyens ajustés du risque supérieurs à ce que justifie son risque.</div>
<h4>La position de Fama (1998)</h4>
<ul>
<li>Dans les études d’anomalies de long terme, la <b>surréaction</b> est aussi fréquente que la <b>sous-réaction</b>, et la continuation post-événement aussi fréquente que le retournement : c’est <b>cohérent avec l’efficience</b> (l’espérance des rendements anormaux est nulle ; le hasard produit des anomalies réparties des deux côtés).</li>
<li>Beaucoup d’anomalies <b>disparaissent</b> avec un autre modèle de rendement normal ou une autre méthode statistique.</li>
<li><b>Bad-model problem</b> : tester des rendements anormaux exige un modèle de rendement « normal » ; quand l’horizon s’allonge, les erreurs de spécification grossissent plus vite que la volatilité → problèmes graves pour les études de long terme.</li>
<li>Fama reproche aussi aux études de ne pas tester de modèle alternatif à l’efficience. Conclusion : les anomalies ne justifient pas de rejeter l’efficience.</li>
</ul>
<h4>La contribution de Shiller (Nobel)</h4>
<p>Fama a montré dans les années 1960 que les prix sont imprévisibles à court terme ; Shiller a montré au début des années 1980 qu’ils sont <b>prévisibles sur plusieurs années</b> et qu’ils <b>fluctuent beaucoup plus que les dividendes</b> → pour lui, le marché est inefficient.</p>
<div class="formulas">
<div class="formula"><span>Pₜ</span> = Eₜ(Pₜ*) = Eₜ Σₖ Dₜ₊ₖ / (1 + r)ᵏ<small>Pₜ : prix réel du marché ; Pₜ* : prix « ex post rationnel » (si l’on connaissait parfaitement l’avenir) ; Dₜ₊ₖ : dividendes réels futurs ; r : taux d’actualisation constant. La valeur d’une action est la valeur actuelle espérée du « chèque au courrier ».</small></div>
</div>
${FIG("c4-p010", "Prix réels US 1871–2013 (bleu) et prix ex post rationnel (rouge), d’après Shiller (1981)")}
<p>Le prix réel (bleu) oscille fortement autour d’un prix rationnel (rouge) beaucoup plus lisse : c’est l’« excès de volatilité ».</p>
<p>Comprendre les prix n’est pas réservé aux économistes : sociologie (conscience collective, Durkheim ; mémoire collective, Halbwachs), psychologie sociale (groupthink, Janis), attention sélective (William James ; inattention rationnelle, Sims ; Gabaix), equity premium puzzle (Mehra &amp; Prescott ; Benartzi &amp; Thaler), médias et épidémies sociales (Shiller, <i>Irrational Exuberance</i>), voire biologie, épidémiologie et neuroéconomie.</p>` },
    { id: "arb", t: "Mispricing et arbitrage limité", html: `
<h4>Exemple 1 : Ford et General Motors</h4>
<p>Valeur fondamentale de Ford : 20 $. Des traders irrationnels, trop pessimistes, font tomber le prix à 15 $. Selon l’EMH, des arbitragistes rationnels <b>achètent Ford</b> et <b>vendent à découvert un substitut</b> (GM, aux flux similaires) pour se couvrir : la pression acheteuse ramène Ford à 20 $.</p>
<h4>Exemple 2 : quand le prix s’éloigne encore</h4>
<ul>
<li>Un actif cote 5 $ ; le trader est sûr qu’il vaudra 10 $ un jour. Il achète et promet 5 $ de gain à ses investisseurs.</li>
<li>Le prix tombe à 2,50 $ : rationnellement, il faudrait <b>acheter davantage</b> (gain potentiel 7,50 $).</li>
<li>Mais les investisseurs, qui ont perdu la moitié de leur mise, croient le trader fou et <b>retirent leurs fonds</b>. S’il doit vendre, il perd et pousse le prix encore plus bas ; s’il est endetté, il peut faire faillite.</li>
</ul>
<table><tr><th></th><th>EMH</th><th>Finance comportementale (BF)</th></tr>
<tr><td>1) Un mispricing est une opportunité attrayante</td><td>Oui</td><td><b>Conteste</b> : corriger un mispricing peut être risqué et coûteux, donc peu attrayant</td></tr>
<tr><td>2) Les rationnels l’exploitent immédiatement</td><td>Oui</td><td>D’accord : une vraie opportunité est vite exploitée</td></tr></table>
<p>Conséquence BF : un actif très mal évalué peut <b>le rester</b>.</p>
<h4>Ce qui attire (ou non) les arbitragistes</h4>
<ul>
<li>Il faut pouvoir exercer une pression directe sur le prix : plus il y a d’intermédiaires, plus le signal de l’arbitragiste se transforme en bruit.</li>
<li>Marchés attractifs : <b>obligations</b> (valeur facile à calculer et à réaliser vite) ; <b>changes</b> (attaquer les banques centrales qui défendent un taux non marchand).</li>
<li>Le <b>marché actions</b> est plus compliqué : valeur absolue et relative difficile à estimer, gain parfois long à réaliser. D’où des prix plus exposés aux manipulations et aux bulles.</li>
</ul>` },
    { id: "bs", t: "États financiers et bilan", html: `
<p>L’analyse fondamentale part des <b>états financiers</b> : bilan, compte de résultat et tableau des flux de trésorerie. Données historiques, mais point de départ des prévisions. La plupart des traders combinent analyse technique et quantitative (ch. 3) et analyse fondamentale (ch. 4).</p>
<p>Une action ordinaire donne une part des <b>actifs nets</b> (actif total − passif total) et le droit aux dividendes s’ils sont distribués. Contrairement à une obligation, <b>pas de rendement prédéfini ni de date de remboursement</b> : la valorisation est complexe. Facteurs : actifs (y compris intangibles : marques, brevets, réputation, clientèle), dettes, prévisions de ventes, coûts, profits et dividendes, stratégie et avantage concurrentiel, carnet de commandes, qualité du management, secteur et concurrence.</p>
<div class="two">
<div class="note"><b>Bilan</b> : situation financière à une date (ex. fin d’exercice) : actifs, puis dettes et capitaux propres.</div>
<div class="note"><b>Compte de résultat</b> (profit and loss account au UK) : revenus et dépenses sur une période. Le <b>tableau des flux</b> montre comment le cash a été généré et dépensé (l’amortissement n’est pas un flux de cash).</div>
</div>
<div class="formulas"><div class="formula"><span>Bilan</span> Actif = Dettes + Capitaux propres<small>Capitaux propres = actif total − dettes totales = actifs nets.</small></div></div>
<h4>L’actif</h4>
<ul>
<li><b>Actifs immobilisés</b> (fixed assets) : ressources de long terme utilisées pour l’activité, pas pour la revente ; y compris participations de long terme et joint-ventures.
<ul><li><b>Corporels</b> : terrains, bâtiments, machines, véhicules, au coût historique moins l’amortissement cumulé (au UK, l’immobilier peut être réévalué). L’<b>amortissement</b> (depreciation) répartit le coût sur la durée d’utilité.</li>
<li><b>Incorporels</b> : seuls ceux <b>acquis lors du rachat</b> d’une autre entreprise figurent au bilan ; une marque construite en interne n’y figure pas (pratique controversée).</li></ul></li>
<li><b>Actifs circulants</b> : cash et éléments convertibles en cash en moins d’un an : stocks (matières, en-cours, produits finis), créances clients (debtors au UK), placements courts (T-bills).</li>
</ul>
<h4>Les sources de fonds</h4>
<ul>
<li><b>Dettes</b> : à court terme (crédit bancaire, dettes fournisseurs) et à plus d’un an (prêts bancaires longs, obligations).</li>
<li><b>Capitaux propres</b> (shareholders’ funds, net worth) : cash apporté par les actionnaires + <b>bénéfices mis en réserve</b> (retained earnings), réinvestis dans l’entreprise.</li>
<li>Les capitaux propres sont du <b>capital-risque</b> : créance résiduelle. En liquidation, on paie d’abord fournisseurs et prêteurs ; le reste revient aux actionnaires. Les dividendes préférentiels se déduisent du résultat net pour obtenir le profit des actionnaires ordinaires.</li>
<li>Dettes courantes + longues = capitaux empruntés ; avec les capitaux propres, elles forment le <b>capital total = actif total</b>. Les créanciers ont la priorité sur les actifs.</li>
</ul>
<div class="shots">${FIG("c4-p033", "L’équation du bilan illustrée", "sm")}${FIG("c4-p034", "Actif de Wal-Mart au 31/01/2008", "sm")}${FIG("c4-p035", "Passif et capitaux propres de Wal-Mart", "sm")}</div>
<p>Wal-Mart au 31 janvier 2008 : actif total ≈ <b>163,5 Md$</b> = dettes + capitaux propres.</p>` },
    { id: "is", t: "Compte de résultat et comptabilité d’engagement", html: `
<p><b>Comptabilité d’engagement</b> (accruals accounting) : revenus et coûts sont enregistrés dans la période où le revenu est <b>gagné</b> et le coût <b>engagé</b>, pas quand le cash change de mains (comptabilité de caisse). Ex. des marchandises livrées pour 1 000 $ cette année sont une vente de cette année même si le client paie l’an prochain ; les coûts liés sont rattachés à la même période.</p>
<h4>Pourquoi c’est important pour le trading</h4>
<ul>
<li><b>Qualité des bénéfices</b> : quelle part du profit est adossée à du cash ? Des profits gonflés peuvent signaler des fondamentaux faibles ou un problème de liquidité.</li>
<li><b>Timing</b> : les annonces de résultats reposent sur l’engagement ; le marché peut mal évaluer des accruals agressifs ; les traders guettent la gestion des résultats (earnings management) → <b>post-earnings drift</b>.</li>
<li><b>Cash flow vs profit</b> : une firme peut afficher des profits avec un mauvais cash flow (signal d’alerte) ; le tableau des flux révèle le risque de liquidité.</li>
<li>Les modèles (P/E, bénéfices actualisés, revenu résiduel) utilisent des profits comptables : comprendre l’engagement aide à lire les prévisions des analystes et repérer des attentes irréalistes.</li>
<li><b>Manipulation et anomalies</b> : lissage des résultats ; les firmes à <b>accruals élevés tendent à sous-performer</b> (accrual anomaly) → génération d’<b>alpha</b> sur signaux comptables.</li>
</ul>
<h4>Wal-Mart, exercice clos le 31 janvier 2008 (M$)</h4>
${FIG("c4-p041", "Compte de résultat simplifié de Wal-Mart")}
<table><tr><th>Poste</th><th>M$</th></tr>
<tr><td>Chiffre d’affaires</td><td>378 799</td></tr><tr><td>− Coût des ventes (COGS)</td><td>286 515</td></tr><tr><td>= Marge brute</td><td>92 284</td></tr>
<tr><td>− Frais commerciaux, généraux et administratifs (SG&amp;A)</td><td>70 288</td></tr><tr><td>= <b>Résultat d’exploitation</b> (operating profit)</td><td><b>21 996</b></td></tr>
<tr><td>− Charge d’intérêts nette</td><td>1 798</td></tr><tr><td>− Impôt sur les sociétés</td><td>6 908</td></tr><tr><td>− Éléments exceptionnels</td><td>153</td></tr><tr><td>− Intérêts minoritaires</td><td>406</td></tr>
<tr><td>= <b>Résultat net</b> (bottom line)</td><td><b>12 731</b></td></tr></table>
<ul>
<li><b>Marge brute</b> = ventes − coût direct des marchandises (salaires des magasins, achats). <b>Résultat d’exploitation</b> = marge brute − SG&amp;A (marketing…) : capacité bénéficiaire de l’activité courante.</li>
<li><b>Résultat net</b> : profit de l’année revenant aux actionnaires ; une partie est versée en dividendes, le reste ajouté aux capitaux propres (réserves).</li>
<li><b>Éléments exceptionnels</b> : non récurrents (restructurations, coûts d’acquisition) ; les analystes les isolent pour voir la tendance sous-jacente.</li>
<li><b>Intérêts minoritaires</b> (non-controlling interest) : part des profits d’une filiale détenue en partie par des actionnaires extérieurs ; à déduire pour obtenir le résultat des actionnaires de Wal-Mart.</li>
</ul>` },
    { id: "ebitda", t: "EBIT et EBITDA", html: `
<ul>
<li><b>EBIT</b> (Earnings Before Interest and Tax) : le résultat d’exploitation, en principe <b>normalisé</b> (hors exceptionnels) pour comparer la rentabilité sous-jacente dans le temps et mieux prévoir.</li>
<li>Hors <b>intérêts</b> : on regarde l’activité, pas la structure du capital. Hors <b>impôts</b> : on neutralise les différences de régimes fiscaux.</li>
<li>L’EBIT n’est pas un flux de cash : il est calculé après des charges non monétaires, l’<b>amortissement</b> des actifs corporels (depreciation) et des actifs incorporels (amortization).</li>
<li><b>EBITDA</b> (… Depreciation and Amortization) : plus proche du cash flow (sans l’être) ; réduit les distorsions dues aux politiques d’amortissement différentes.</li>
</ul>
<div class="formulas"><div class="formula"><span>Wal-Mart 2008</span> EBIT 21 996 + amortissements 6 317 = <b>EBITDA 28 313 M$</b></div></div>
<h4>Les critiques de l’EBITDA</h4>
<ul>
<li><b>Warren Buffett</b> : l’amortissement, bien que non monétaire, approxime la dépense annuelle nécessaire pour maintenir les actifs ; l’ignorer surestime la rentabilité.</li>
<li>Il ignore l’<b>intensité capitalistique</b> : compagnies aériennes, utilities, télécoms doivent réinvestir massivement ; deux firmes au même EBITDA peuvent générer des cash très différents.</li>
<li>Ce n’est pas un cash flow : il exclut la variation du <b>besoin en fonds de roulement</b>, les <b>investissements (CapEx)</b>, les impôts et les intérêts — tous de vrais décaissements. Une firme à fort EBITDA peut manquer de cash.</li>
<li>Manipulable (« adjusted EBITDA » qui retire des éléments dits non récurrents), peu comparable entre secteurs, déconnecté de la valeur actionnariale (qui dépend du résultat net et du free cash flow), il ignore le coût du financement, crucial pour les firmes endettées.</li>
<li>Utile pour comparer des marges opérationnelles dans un secteur capitalistique, mais <b>pas un substitut à une analyse rigoureuse</b>.</li>
</ul>` },
    { id: "eps", t: "EPS, dividendes et politique de distribution", html: `
<div class="formulas"><div class="formula"><span>EPS</span> = Résultat net revenant aux ordinaires / nombre moyen pondéré d’actions<small>Complications : déduire les dividendes préférentiels ; inclure ou non les exceptionnels ; utiliser la moyenne pondérée des actions sur la période.</small></div>
<div class="formula"><span>EPS dilué</span> = Résultat / nombre moyen pondéré <b>dilué</b> d’actions<small>Inclut les actions potentielles (stock-options des salariés, instruments similaires).</small></div></div>
${FIG("c4-p053", "Les EPS de Wal-Mart au 31 janvier 2008")}
<p>Wal-Mart : ≈ 4 072 M d’actions diluées ; résultat net 12 731 M$ → EPS dilué <b>3,13 $</b> ; en rajoutant 153 M$ d’exceptionnels (12 884 M$) → <b>3,16 $</b>. Les grands brokers ont une « rule book » pour normaliser les EPS de façon cohérente. Limites de l’EPS : il reflète les conventions comptables (amortissement) et ignore le <b>capital utilisé</b> pour produire ce profit.</p>
<h4>Dividende par action (DPS)</h4>
<div class="formulas"><div class="formula"><span>Taux de distribution</span> = DPS / EPS × 100 = 0,88 / 3,13 = <b>28,1 %</b></div><div class="formula"><span>Couverture du dividende</span> = EPS / DPS = 3,13 / 0,88 = <b>3,6 ×</b><small>Wal-Mart aurait pu payer son dividende plus de 3 fois avec ses bénéfices : une marge confortable.</small></div></div>
<h4>Politique de dividende</h4>
<ul>
<li>En théorie, le dividende varie avec les profits ; en pratique, les actionnaires veulent des dividendes <b>réguliers et croissants</b>, lissés sur le cycle : on peut maintenir le dividende une année sans profit en puisant dans les réserves (pas indéfiniment).</li>
<li>Les firmes à forte croissance (Microsoft autrefois) ne versent rien et réinvestissent tout, tant qu’elles trouvent des projets à rendement élevé ; quand la croissance ralentit, elles commencent à distribuer.</li>
</ul>
${FIG("c4-p060", "EPS et DPS de Wal-Mart, 1999–2008")}
<p>L’EPS de Wal-Mart monte nettement plus vite que le DPS : la firme a réinvesti l’essentiel de ses profits tout en versant un dividende régulièrement croissant.</p>` },
    { id: "ratios", t: "Ratios : liquidité, rentabilité, levier", html: `
<p>Base de prévision de l’EPS de l’an prochain : l’EPS historique et son taux de croissance, corrigés de ce qu’on sait des changements de la firme et de son environnement. Les méthodes doivent être <b>cohérentes</b> pour comparer les sociétés.</p>
<h4>Liquidité</h4>
<div class="formulas"><div class="formula"><span>Current ratio</span> = Actif circulant / Dettes courantes</div><div class="formula"><span>Quick (acid) ratio</span> = (Actif circulant − Stocks) / Dettes courantes<small>Plus exigeant : les stocks peuvent être difficiles à transformer en cash.</small></div></div>
<p>Wal-Mart 2008 : current ratio 0,8 et quick ratio 0,2 → dettes courantes &gt; actif circulant. Le <b>fonds de roulement</b> = actif circulant − dettes courantes ; plus une firme croît vite, plus elle doit y investir. Inquiétant dans l’<b>industrie lourde</b> (stocks d’en-cours difficiles à vendre vite) ; pour un <b>distributeur à rotation rapide</b>, un ratio &lt; 1 peut être un signe d’<b>efficacité</b> (marchandises achetées à crédit et vendues avant de payer le fournisseur).</p>
<h4>Rentabilité</h4>
<div class="formulas">
<div class="formula"><span>Marges</span> brute = marge brute / ventes ; opérationnelle = résultat d’exploitation / ventes ; nette = résultat net / ventes (× 100)<small>Luxe et parfums : marges très élevées ; distribution alimentaire : marges faibles (concurrence), défendues par les achats massifs, les marques propres et les produits à plus forte marge. Wal-Mart 2008 : marge nette 3,4 %, marge opérationnelle 5,8 %.</small></div>
<div class="formula"><span>ROE</span> = Résultat net / Capitaux propres (bilan) × 100<small>Valeur comptable, pas la capitalisation. Mesure comptable, non comparable directement aux rendements obligataires. Déduire les dividendes préférentiels ; parfois capitaux propres moyens.</small></div>
<div class="formula"><span>ROTA</span> = Résultat net / Actif total × 100<small>Rendement de tous les actifs (= capital total, dette + capitaux propres).</small></div>
<div class="formula"><span>Rotation de l’actif</span> = Ventes / Actif total ⇒ <b>ROTA = marge nette × rotation de l’actif</b><small>Battre ses concurrents : de meilleures marges, ou plus de ventes par dollar d’actif (ex. plus de ventes au m²).</small></div></div>
<h4>Levier (gearing)</h4>
<div class="formulas"><div class="formula"><span>D/E</span> = Dette long terme / Capitaux propres<small>Variantes : dette LT / (dette LT + capitaux propres) ; dette nette de cash. Mesures comptables : la capitalisation est souvent bien supérieure à la valeur comptable (marque, R&amp;D, intangibles internes).</small></div>
<div class="formula"><span>Couverture des intérêts</span> = Résultat d’exploitation / Charge d’intérêts<small>Wal-Mart 2008 : 10. Proche de 1 = danger. Liée à la disposition des prêteurs et à la notation de crédit.</small></div></div>
<ul>
<li>La dette coûte moins cher (et ses intérêts sont déductibles), mais les actionnaires exigent plus pour le risque accru. Bien utilisée, elle augmente les profits des actionnaires ; en cas de difficulté, les intérêts restent dus → rendements plus variables, risque de liquidation.</li>
<li><b>Private equity</b> : rachats très endettés ; si le business tient ses promesses, la dette est remboursée et les actionnaires possèdent une firme florissante ; risque : payer trop cher sur des prévisions optimistes, surtout si plusieurs fonds enchérissent.</li>
</ul>` },
    { id: "mult", t: "Ratios de marché et multiples", html: `
<div class="formulas"><div class="formula"><span>P/E</span> = Cours / EPS<small>Historique (EPS passé) ou prospectif (EPS prévu). Mesure de « payback » : un P/E prospectif de 20 = 20 ans de bénéfices pour récupérer le prix.</small></div>
<div class="formula"><span>Rendement du dividende</span> = DPS / Cours<small>Revenu de l’action, comparable aux taux monétaires ; ignore la croissance du cours.</small></div></div>
<ul>
<li>On compare les P/E de <b>sociétés similaires</b> : un P/E plus élevé traduit une croissance attendue plus forte ou un risque plus faible. On paie une prime pour la croissance.</li>
<li>Quand les <b>taux baissent</b>, les P/E tendent à monter (à bénéfices donnés).</li>
<li>Valeurs de croissance : P/E élevé, rendement faible (voire nul). Rendement élevé : soit cours effondré par l’incertitude, soit valeur sûre sans croissance (utility).</li>
<li>Règle : si l’on pense que la croissance est supérieure à ce que le prix intègre → <b>achat</b> ; si le marché l’a surestimée → <b>vente</b>.</li>
</ul>
<h4>Valoriser avec un multiple</h4>
<div class="formulas"><div class="formula"><span>Flotation Inc.</span> EPS prévu 10 $ × P/E moyen des comparables 20 = <b>200 $</b></div></div>
<p>Difficultés : <b>comparabilité</b> des bénéfices (amortissements, goodwill) ; <b>échantillon</b> d’activités, de croissance et de risque similaires (problème lors de l’IPO de Google en 2004) ; les comparables doivent être à leur <b>juste valeur</b> ; inutilisable si les <b>bénéfices sont négatifs</b>.</p>
<h4>Sociétés sans bénéfices</h4>
<ul>
<li><b>Price/sales</b> : multiple moyen capitalisation / ventes d’un échantillon comparable, appliqué à la société. La bulle dot-com a rappelé qu’une société qui ne gagnera jamais d’argent finit par ne rien valoir.</li>
<li><b>Price/book</b> : capitalisation / capitaux propres comptables. Intuitif, stable, utilisable avec des bénéfices négatifs ; mais fondé sur des mesures comptables (corriger les politiques d’amortissement).</li>
</ul>
<h4>Valeur d’entreprise et EV/EBITDA</h4>
<div class="formulas"><div class="formula"><span>Valeur d’entreprise (EV)</span> = Valeur de marché de la dette + Capitalisation</div>
<div class="formula"><span>Multiple</span> = EV / EBITDA<small>L’EBITDA sert à payer prêteurs <b>et</b> actionnaires : on le rapporte donc à la valeur totale, pas aux seuls capitaux propres. En IPO : EV = EBITDA prévu × multiple des comparables ; valeur des fonds propres = EV − dette.</small></div></div>
<h4>Le q de Tobin</h4>
<div class="formulas"><div class="formula"><span>q</span> = Valeur de la firme / Valeur de remplacement de ses actifs<small>À l’équilibre, q ≈ 1.</small></div></div>
<ul>
<li><b>q &gt; 1 : surévaluée → short</b> : des concurrents peuvent recréer les mêmes actifs moins cher, la valeur devrait baisser.</li>
<li><b>q &lt; 1 : sous-évaluée → long</b> : cible d’OPA, moyen bon marché d’entrer dans le secteur, la valeur devrait monter.</li>
<li>En pratique on ne met que les actifs <b>corporels</b> au dénominateur → q souvent &gt; 1. Lecture : <b>q élevé</b> = avantage concurrentiel unique (marques, brevets, savoir-faire), incitation à investir ; <b>q faible</b> = secteurs très concurrentiels et banalisés, ou cibles pour des managers qui feraient mieux « suer » les actifs.</li>
</ul>` },
    { id: "ddm", t: "Modèles d’actualisation des dividendes", html: `
<p>Les multiples sont une valorisation <b>relative</b> (échantillon comparable et correctement évalué). L’alternative : actualiser des flux futurs (dividendes ou free cash flows) au taux de rendement exigé.</p>
<div class="formulas">
<div class="formula"><span>Rendement de détention</span> = (d₁ + S₁) / S₀ − 1<small>Achat 100 $, dividende 10 $, revente 110 $ → (10 + 110)/100 − 1 = 20 % (10 % de revenu + 10 % de plus-value).</small></div>
<div class="formula"><span>Modèle de base</span> S₀ = (d₁ + S₁) / (1 + rₑ)<small>120 / 1,2 = 100 $. Sur deux ans : S₀ = d₁/(1+rₑ) + (d₂ + S₂)/(1+rₑ)² ; à l’infini, S₀ = Σ dₜ / (1+rₑ)ᵗ : le prix actualise toute l’information sur les dividendes futurs.</small></div>
<div class="formula"><span>Perpétuité</span> PV₀ = CF₁ / r<small>Obligation perpétuelle à coupon 4 $, rendement exigé 5 % → 4 / 0,05 = 80 $ (rendement courant 5 %). Les flux lointains, très actualisés, comptent peu.</small></div>
<div class="formula"><span>Gordon (croissance constante)</span> S₀ = d₁ / (rₑ − g), avec d₁ = d₀ × (1 + g)</div></div>
<h4>DDM Inc.</h4>
<p>Dividende versé 5 $ (EPS 10 $, distribution 50 %), croissance 8 %, rendement exigé 12 % : S₀ = 5 × 1,08 / (0,12 − 0,08) = <b>135 $</b>. Sous 135 $ : achat ; au-dessus : vente (hors coûts).</p>
<div class="formulas">
<div class="formula"><span>Rendement implicite</span> rₑ = d₁ / S₀ + g<small>Acheté 120 $ : 5,4 / 120 + 0,08 = 12,5 % &gt; 12 % → bonne affaire. = rendement du dividende prospectif + croissance. On peut classer les titres d’un secteur ainsi (avec prudence : un rendement plus élevé peut refléter plus de risque).</small></div>
<div class="formula"><span>Rendement du dividende</span> d₁ / S₀ = rₑ − g ⇔ g = rₑ − d₁/S₀<small>À 135 $ : 5,4/135 = 4 % ⇒ g implicite = 12 − 4 = 8 %. Si l’on croit plutôt g = 7,52 % : S₀ = 5 × 1,0752 / (0,12 − 0,0752) = 120 $.</small></div>
<div class="formula"><span>P/E prospectif</span> S₀ / e₁ = b / (rₑ − g)<small>b = taux de distribution. DDM Inc. : 135 / 10,8 = 0,5 / 0,04 = 12,5.</small></div></div>
<ul>
<li>Augmenter le taux de distribution ne suffit pas à relever le P/E : on réinvestit moins, donc la croissance baisse. Ce qui compte : le <b>taux de rendement du réinvestissement</b>. S’il dépasse le rendement exigé, distribuer moins augmente le P/E (avantage concurrentiel : marques, brevets, réseaux, compétences).</li>
<li>Un rendement exigé plus faible (taux d’intérêt en baisse) augmente le P/E ; des taux en hausse le font baisser.</li>
</ul>
<h4>Modèles à plusieurs étapes</h4>
<p>Une croissance très supérieure à l’économie ne peut durer éternellement (la firme deviendrait l’économie entière). <b>Étape 1</b> : prévoir et actualiser les dividendes sur quelques années ; <b>étape 2</b> : valeur terminale (Gordon) actualisée.</p>
${FIG("c4-p127", "DDM Inc. : dividendes prévus des années 1 à 5 et leur valeur actuelle à 12 %")}
<div class="formulas"><div class="formula"><span>DDM, 2 étapes</span> 8 % pendant 5 ans puis 6 % (moyenne du secteur)<small>VA des dividendes années 1–5 = 22,44 $ ; valeur terminale an 5 = 7,35 × 1,06 / (0,12 − 0,06) = 129,85 $ ; VA = 129,85 / 1,12⁵ = 73,68 $ ; <b>S₀ = 96,12 $</b> (contre 135 $ en croissance perpétuelle de 8 %). Trois étapes (8 % 5 ans, 7 % 5 ans, puis 6 %) : 99,27 $.</small></div></div>` },
    { id: "capm", t: "CAPM, bêta et prime de risque", html: `
<p>Le taux d’actualisation doit refléter le risque : plus faible pour une utility que pour une valeur technologique cyclique. Le <b>CAPM</b> (William Sharpe, années 1960) part de l’idée que les actions rapportent plus, mais de façon plus variable, que les titres d’État (taux sans risque).</p>
<div class="formulas"><div class="formula"><span>CAPM</span> rₐ = r_f + β × (r_m − r_f)<small>r_f : taux sans risque sur l’horizon de détention ; r_m : rendement du portefeuille de marché diversifié ; r_m − r_f : prime de risque du marché ; β : sensibilité du titre au marché.</small></div></div>
<ul>
<li>β mesure la sensibilité de l’<b>excès de rendement</b> du titre (rendement − taux sans risque) à celui du marché. β = 1 : le titre suit le marché (blue chips). Ex. r_f = 6 %, r_m = 10 % : β = 1 → 10 % ; β = 2 → 6 + 2 × 4 = <b>14 %</b>.</li>
<li>β &gt; 1 : amplifie le marché, ajoute du risque (technologie, construction, secteurs cycliques). β &lt; 1 : réduit le risque d’un portefeuille (utilities, obligations investment grade). Le β d’un portefeuille est la <b>moyenne pondérée</b> des β.</li>
</ul>
<h4>La prime de risque actions</h4>
<ul>
<li>Méthode historique : écart moyen de rendement entre un indice actions et les T-bills/obligations sur longue période, ajouté au rendement nominal actuel des Treasuries, puis ajusté par le β.</li>
<li>Controverse : 7–8 % aux US (1926–milieu des années 1990), moins avec les données d’avant 1926 et du début des années 2000. Période de croissance exceptionnelle, sans les interruptions subies par la France, l’Allemagne ou le Japon : une « aberration historique » ? Une prime trop forte exagère le risque et <b>sous-estime</b> la valeur du marché.</li>
<li><b>Dimson, Marsh &amp; Staunton (2002)</b> : prime prospective de <b>5,3 %</b> aux US, 3,6 % au UK, 3,9 % pour le monde ; plaidoyer pour une approche globale.</li>
<li>Pourquoi la prime aurait baissé : plus de possibilités de diversification, coûts de transaction en forte baisse, participation accrue (marchés plus liquides et mieux valorisés). Ou les investisseurs du XXe siècle attendaient moins que ce qu’ils ont obtenu.</li>
</ul>
<div class="formulas"><div class="formula"><span>Prime implicite (DDM)</span> Indice 1 000, rendement du dividende 3 % → d₁ = 30 ; r_f = 4 %, g = 4 %<small>Avec une prime historique de 4,5 % : r = 8,5 % → valeur = 30 / (0,085 − 0,04) = 667, bien sous 1 000. La prime implicite au niveau 1 000 est de 3 % : 30 / (0,07 − 0,04) = 1 000. Les valorisations sont très sensibles à la prime retenue.</small></div></div>
<h4>Diversification, bêta et alpha</h4>
<ul>
<li>Risque <b>diversifiable</b> (spécifique, non systématique) : quasi éliminé avec 10 à 20 titres pris au hasard ; ensuite l’effet plafonne. Reste le risque <b>systématique</b> (de marché). Le CAPM ne rémunère que ce dernier, mesuré par β.</li>
<li>Estimation : régression des rendements (excédentaires) du titre sur ceux du marché (mensuels, hebdomadaires ou journaliers, sur 2 à 5 ans). La <b>pente</b> = β ; l’<b>ordonnée à l’origine</b> = <b>alpha</b> (rendement anormal non expliqué par β).</li>
</ul>
<div class="shots">${FIG("c4-p151", "Rendements excédentaires du marché et du titre sur 10 périodes", "sm")}${FIG("c4-p153", "Droite de régression : pente = β, ordonnée à l’origine = α", "sm")}</div>
<p>Dans l’exemple : β ≈ 1 et α ≈ 0,8 %. L’alpha sert à juger les gérants actifs : sans ajustement du β, on peut afficher un rendement supérieur simplement en prenant des titres très risqués.</p>
<h4>Hypothèses du CAPM et APT</h4>
<p>Le CAPM suppose : portefeuilles toujours bien diversifiés ; β capte tous les risques pertinents ; anticipations homogènes ; actif sans risque au rendement connu ; marchés efficients sans coûts de transaction, problèmes de liquidité ni irrationalité. L’<b>APT</b> (arbitrage pricing theory) est multifactorielle : la prime d’une action = somme des primes de plusieurs facteurs économiques (taux, inflation, PIB, spreads de crédit, matières premières) × sa sensibilité à chacun ; elle ne précise pas les facteurs et, comme le CAPM, ne rémunère que le risque systématique.</p>` },
    { id: "fcf", t: "Free cash flows et WACC", html: `
<p>Beaucoup d’analystes actualisent les <b>free cash flows</b> plutôt que les dividendes (les dividendes pèsent moins dans le rendement total ; des sociétés sans dividende ont des FCF positifs).</p>
<ul>
<li><b>FCFF</b> (free cash flow to the firm) : cash généré par l’exploitation, après impôts et après les investissements nécessaires pour rester en activité ; il revient aux prêteurs puis, résiduellement, aux actionnaires. Négatif : les apporteurs de capitaux remettent de l’argent ; positif : du cash peut être distribué.</li>
<li>Valeur de la firme (EV) = VA des FCF + VA des actifs hors exploitation (titres de placement, cash excédentaire). Financée par dette et fonds propres : un flux relativement sûr pour les prêteurs, un flux risqué pour les actionnaires. <b>Valeur des fonds propres = EV − dette</b>.</li>
<li>Prévoir les FCF : tableur des ventes, coûts directs et généraux, CapEx, besoin en fonds de roulement ; plus la croissance est forte, plus il faut investir. Processus itératif, recoupé avec d’autres méthodes (EV/EBITDA) et analyse de sensibilité.</li>
</ul>
${FIG("c4-p166", "Du chiffre d’affaires au free cash flow (exemple du cours, M$)")}
<div class="formulas"><div class="formula"><span>FCFF</span> = EBITDA − impôt sur l’EBIT − CapEx − hausse du BFR<small>800 − 210 (30 % × 700) − 200 − 40 = <b>350 M$</b>.</small></div></div>
<h4>WACC</h4>
<div class="formulas"><div class="formula"><span>Coût effectif de la dette</span> = 6 % × (1 − 30 %) = <b>4,2 %</b><small>6 $ d’intérêts sur 100 $ réduisent l’impôt de 1,80 $.</small></div>
<div class="formula"><span>WACC</span> = 10 % × 0,65 + 4,2 % × 0,35 = <b>8 %</b><small>Coût des fonds propres via le CAPM ; coût de la dette = rendement des Treasuries + spread de crédit (ou CAPM avec un β de dette). Pondérations en valeurs de marché (capitalisation ; dette = VA des intérêts et du principal au taux adapté), ce qui suppose une structure du capital optimale et une capitalisation juste.</small></div></div>
<h4>Valeur résiduelle</h4>
<ul>
<li>On ne prévoit guère les FCF au-delà de 6 à 8 ans (10 au maximum) : il faut une <b>valeur terminale</b> (valeur de l’activité en continuité à l’année n).</li>
<li>EV = VA des FCF sur n ans + VA de la valeur résiduelle + VA des actifs hors exploitation.</li>
<li>Méthodes : un <b>multiple d’EBITDA</b> appliqué à l’EBITDA de l’année n (moyenne des comparables) ; ou un multiple de la valeur comptable des actifs, leur valeur de remplacement ou de revente à l’année n.</li>
</ul>` },
    { id: "ltcm", t: "Limites de l’arbitrage et cas LTCM", html: `
<h4>Shleifer &amp; Vishny (1997), « The Limits of Arbitrage »</h4>
<p>Article majeur du Journal of Finance : les arbitragistes ne peuvent pas ramener des prix aberrants à leur valeur s’ils sont <b>contraints en temps ou en crédit</b>. Très endettés, si les prix s’éloignent encore avant de revenir : « le marché peut rester irrationnel plus longtemps qu’ils ne restent solvables ».</p>
<ul>
<li>Trois acteurs : <b>noise traders</b>, <b>arbitragistes</b> spécialisés, <b>investisseurs</b> qui leur confient des fonds sans trader eux-mêmes. Valeur fondamentale V connue des arbitragistes, pas de leurs investisseurs ; 3 périodes ; à t = 3, le prix vaut V (pas de risque fondamental de long terme).</li>
<li>Noise traders pessimistes : demande [V − Sₜ]/pₜ ; le choc S₂ peut être plus fort que S₁ (le mispricing s’aggrave avant de se corriger).</li>
<li>Ressources limitées Fₜ ; à t = 2 : p₂ = V − S₂ + F₂, avec F₂ &lt; S₂ (pas assez de fonds pour ramener le prix à V). À t = 1, ils investissent D₁ ≤ F₁, gardant du cash au cas où.</li>
<li>Clé : les fonds confiés à t = 2 dépendent de la <b>performance passée</b> (F₂ = F₁ × G(…), G croissante). Faute d’information, les investisseurs retirent leurs fonds après des pertes… précisément quand l’opportunité est la meilleure. C’est l’<b>arbitrage basé sur la performance</b>.</li>
</ul>
<h4>Le cas LTCM (1998)</h4>
<ul>
<li>Hedge fund de John Meriwether, basé à Greenwich (Connecticut), incorporé au Delaware ; frais réduits, trades via Bear Stearns, relation clients par Merrill Lynch (beaucoup d’intermédiaires) ; statut de hedge fund pour éviter la réglementation des fonds mutuels. Fin 1993, levée auprès de grandes fortunes, célébrités, universités, puis la banque centrale italienne : <b>1,01 Md$</b> au lancement (1994).</li>
<li>Stratégie : <b>convergence trading</b> et arbitrage de taux (Treasuries US, emprunts japonais, gilts, BTP italiens, dette latino-américaine…) avec des modèles quantitatifs. Ex. : acheter l’ancien benchmark (moins liquide, moins cher) et vendre à découvert le nouveau benchmark (plus liquide, plus cher), en pariant sur la convergence ; exposé à la courbe des taux (un aplatissement renchérit le 30 ans vendu à découvert et pénalise le 29,75 ans détenu).</li>
<li>Début 1998 : fonds propres <b>4,72 Md$</b>, emprunts <b>&gt; 124,5 Md$</b>, actifs ≈ 129 Md$ → <b>levier &gt; 25:1</b> ; dérivés hors bilan d’un notionnel ≈ <b>1 250 Md$</b>. Contreparties de tout Wall Street : risque de réaction en chaîne.</li>
<li>23 septembre 1998 : Goldman Sachs, AIG et Berkshire Hathaway proposent 250 M$ aux associés + 3,75 Md$ d’injection : refusé. La <b>Fed de New York</b> organise un sauvetage de <b>3,625 Md$</b> par les grands créanciers (Barclays, Chase, Deutsche Bank, Goldman Sachs, Merrill Lynch, J.P. Morgan, Morgan Stanley, UBS, Société Générale, Paribas, Crédit Agricole…), qui reçoivent 90 % du fonds. Pertes totales : <b>4,6 Md$</b> ; positions liquidées ensuite avec un petit profit pour les sauveteurs.</li>
<li>Leçon : les prix peuvent s’éloigner de la valeur et il peut être impossible d’en profiter faute de capital : exactement la prédiction des limites de l’arbitrage.</li>
</ul>` }
  ],
  defs: [
    { t: "Hypothèse d’efficience (EMH)", d: "Les prix reflètent les valeurs fondamentales : somme actualisée des flux futurs espérés, l’information étant correctement traitée. Pas de free lunch ajusté du risque.", s: "emh" },
    { t: "Bad-model problem", d: "Problème soulevé par Fama : tester des rendements anormaux exige un modèle de rendement normal ; sur longue période, les erreurs de ce modèle grossissent plus vite que la volatilité et faussent les études d’anomalies.", s: "emh" },
    { t: "Prix ex post rationnel (P*)", d: "Prix qu’aurait une action si l’on connaissait parfaitement les dividendes futurs (Shiller). Le prix réel est beaucoup plus volatil que P*.", s: "emh" },
    { t: "Excès de volatilité (Shiller)", d: "Constat que les prix des actions fluctuent beaucoup plus que les dividendes qu’ils sont censés actualiser ; argument de Shiller contre l’efficience et pour une prévisibilité à plusieurs années.", s: "emh" },
    { t: "Mispricing", d: "Écart entre le prix d’un actif et sa valeur fondamentale. EMH : opportunité vite corrigée. Finance comportementale : sa correction peut être risquée et coûteuse, donc il peut persister.", s: "arb" },
    { t: "Arbitrage limité", d: "Idée que les arbitragistes ne peuvent pas toujours ramener les prix à leur valeur : risque que l’écart s’aggrave, coûts, contraintes de capital et de crédit, retrait des fonds des investisseurs.", s: "arb" },
    { t: "Actif substitut", d: "Titre aux flux futurs similaires (ex. GM pour Ford) que l’arbitragiste vend à découvert pour couvrir son achat de l’actif sous-évalué.", s: "arb" },
    { t: "Bilan (balance sheet)", d: "État de la situation financière à une date : actifs, dettes et capitaux propres. Actif = Dettes + Capitaux propres.", s: "bs" },
    { t: "Capitaux propres (shareholders’ equity)", d: "Actif total − dettes totales (actifs nets) : apports des actionnaires + bénéfices mis en réserve. Capital-risque, créance résiduelle.", s: "bs" },
    { t: "Actifs immobilisés", d: "Ressources de long terme utilisées pour l’activité, non destinées à la revente : corporels (terrains, machines) et incorporels, plus les participations de long terme.", s: "bs" },
    { t: "Actifs incorporels", d: "Actifs non physiques (marques, brevets, réputation). Seuls ceux acquis lors d’un rachat figurent au bilan ; ceux créés en interne n’y figurent pas (pratique controversée).", s: "bs" },
    { t: "Actifs circulants", d: "Cash et éléments convertibles en cash en moins d’un an : stocks, créances clients (debtors), placements courts (T-bills).", s: "bs" },
    { t: "Amortissement (depreciation / amortization)", d: "Charge qui répartit le coût d’un actif sur sa durée d’utilité : depreciation pour les actifs corporels, amortization pour les incorporels. Écriture comptable, pas un flux de cash.", s: "bs" },
    { t: "Bénéfices mis en réserve (retained earnings)", d: "Profits accumulés revenant aux actionnaires mais non distribués, réinvestis dans l’entreprise ; ils augmentent les capitaux propres.", s: "bs" },
    { t: "Comptabilité d’engagement (accruals)", d: "Revenus et coûts sont enregistrés dans la période où ils sont gagnés ou engagés, pas quand le cash est encaissé ou décaissé.", s: "is" },
    { t: "Qualité des bénéfices", d: "Part du profit comptable adossée à du cash. Des bénéfices gonflés par des accruals peuvent signaler des fondamentaux faibles ou un risque de liquidité.", s: "is" },
    { t: "Accrual anomaly", d: "Constat que les firmes aux accruals élevés tendent à sous-performer ; les traders l’exploitent pour générer de l’alpha à partir de signaux comptables.", s: "is" },
    { t: "Post-earnings drift", d: "Tendance du cours à continuer de dériver dans le sens de la surprise après une annonce de résultats ; liée à une évaluation lente ou erronée des accruals.", s: "is" },
    { t: "Résultat d’exploitation (operating profit)", d: "Marge brute − frais commerciaux, généraux et administratifs (SG&A) : capacité bénéficiaire de l’activité courante. Appelé EBIT par certains analystes.", s: "is" },
    { t: "Résultat net (bottom line)", d: "Profit après intérêts, impôts, exceptionnels et minoritaires, revenant aux actionnaires ; distribué en dividendes ou mis en réserve.", s: "is" },
    { t: "Éléments exceptionnels", d: "Charges ou produits non récurrents (restructuration, coûts d’acquisition), isolés pour lire la tendance sous-jacente des profits.", s: "is" },
    { t: "Intérêts minoritaires", d: "Part des profits (ou des capitaux propres) d’une filiale revenant à des actionnaires autres que la maison mère ; déduite pour obtenir le résultat du groupe.", s: "is" },
    { t: "EBIT", d: "Earnings Before Interest and Tax : résultat d’exploitation normalisé (hors exceptionnels), indépendant de la structure du capital et de la fiscalité. Pas un flux de cash.", s: "ebitda" },
    { t: "EBITDA", d: "Earnings Before Interest, Tax, Depreciation and Amortization = EBIT + amortissements. Plus proche du cash flow, mais ignore CapEx, BFR, impôts et intérêts.", s: "ebitda" },
    { t: "Adjusted EBITDA", d: "EBITDA « retraité » par l’entreprise d’éléments qu’elle qualifie de non récurrents ou non monétaires ; flexibilité qui permet de présenter une image trop flatteuse.", s: "ebitda" },
    { t: "Intensité capitalistique", d: "Besoin d’investissement en actifs physiques pour maintenir l’activité (aérien, utilities, télécoms). L’EBITDA la masque, d’où la critique de Buffett.", s: "ebitda" },
    { t: "EPS (bénéfice par action)", d: "Résultat net revenant aux actionnaires ordinaires (après dividendes préférentiels) / nombre moyen pondéré d’actions.", s: "eps" },
    { t: "EPS dilué", d: "EPS calculé avec le nombre d’actions incluant les actions potentielles (stock-options, instruments similaires). Wal-Mart 2008 : 3,13 $.", s: "eps" },
    { t: "Taux de distribution (payout ratio)", d: "DPS / EPS : part des bénéfices versée en dividendes. Wal-Mart 2008 : 0,88 / 3,13 = 28,1 %.", s: "eps" },
    { t: "Couverture du dividende (dividend cover)", d: "EPS / DPS : nombre de fois où le dividende aurait pu être payé avec les bénéfices de l’année. Wal-Mart 2008 : 3,6 ×.", s: "eps" },
    { t: "Politique de dividende", d: "Pratique de verser des dividendes réguliers et croissants, lissés sur le cycle ; les firmes en forte croissance ne versent souvent rien et réinvestissent tout.", s: "eps" },
    { t: "Current ratio", d: "Actif circulant / dettes courantes : capacité à faire face aux dettes à court terme. Wal-Mart 2008 : 0,8.", s: "ratios" },
    { t: "Quick ratio (acid ratio)", d: "(Actif circulant − stocks) / dettes courantes : version plus exigeante du current ratio. Wal-Mart 2008 : 0,2.", s: "ratios" },
    { t: "Fonds de roulement (working capital)", d: "Actif circulant − dettes courantes. Plus une firme croît vite, plus elle doit investir dans son fonds de roulement (cash, stocks).", s: "ratios" },
    { t: "Marge nette", d: "Résultat net / ventes × 100 : profit « bottom line » par dollar de ventes. Wal-Mart 2008 : 3,4 % (marge opérationnelle 5,8 %).", s: "ratios" },
    { t: "ROE (return on equity)", d: "Résultat net / capitaux propres comptables × 100 : rendement comptable des actionnaires (pas la capitalisation boursière).", s: "ratios" },
    { t: "ROTA (return on total assets)", d: "Résultat net / actif total × 100 = marge nette × rotation de l’actif.", s: "ratios" },
    { t: "Rotation de l’actif (asset turnover)", d: "Ventes / actif total : ventes générées par dollar d’actif, mesure de l’efficacité d’utilisation des actifs.", s: "ratios" },
    { t: "Gearing", d: "Nom britannique du levier : proportion de dette dans le financement (ex. dette long terme / capitaux propres).", s: "ratios" },
    { t: "Couverture des intérêts (interest cover)", d: "Résultat d’exploitation / charge d’intérêts. Wal-Mart 2008 : 10. Proche de 1 : danger de défaut ; liée aux notations de crédit.", s: "ratios" },
    { t: "P/E prospectif", d: "Cours / EPS prévu de l’an prochain. Mesure de « payback » : un P/E de 20 = 20 années de bénéfices pour récupérer le prix.", s: "mult" },
    { t: "Rendement du dividende (dividend yield)", d: "DPS / cours : revenu de l’action, comparable aux taux monétaires ; ignore la croissance du cours.", s: "mult" },
    { t: "Price/sales", d: "Capitalisation / chiffre d’affaires : multiple utilisé pour valoriser une société sans bénéfices, à partir d’un échantillon comparable.", s: "mult" },
    { t: "Price/book", d: "Capitalisation / capitaux propres comptables : intuitif, stable, utilisable avec des bénéfices négatifs, mais dépendant des conventions comptables.", s: "mult" },
    { t: "Valeur d’entreprise (enterprise value)", d: "Valeur de marché de la dette + capitalisation boursière : valeur totale de la firme.", s: "mult" },
    { t: "EV/EBITDA", d: "Valeur d’entreprise / EBITDA. Rapporte l’EBITDA (qui rémunère prêteurs et actionnaires) à la valeur totale de la firme.", s: "mult" },
    { t: "q de Tobin", d: "Valeur de la firme / valeur de remplacement de ses actifs. q > 1 : surévaluée (short) ; q < 1 : sous-évaluée, cible d’OPA (long) ; à l’équilibre q ≈ 1.", s: "mult" },
    { t: "Rendement de détention (holding period return)", d: "(Dividende + prix de revente) / prix d’achat − 1 : rendement total, revenu + plus-value.", s: "ddm" },
    { t: "Modèle d’actualisation des dividendes (DDM)", d: "La valeur d’une action est la valeur actuelle des dividendes futurs attendus, actualisés au rendement exigé.", s: "ddm" },
    { t: "Perpétuité", d: "Flux constant sans fin : PV₀ = CF₁ / r. Ex. coupon de 4 $, rendement exigé 5 % → 80 $.", s: "ddm" },
    { t: "Modèle de Gordon", d: "DDM à croissance constante : S₀ = d₁ / (rₑ − g), avec d₁ = d₀ × (1 + g). DDM Inc. : 5,4 / 0,04 = 135 $.", s: "ddm" },
    { t: "Rendement implicite", d: "Rendement attendu en achetant au prix de marché : rₑ = d₁ / S₀ + g (rendement du dividende prospectif + croissance).", s: "ddm" },
    { t: "Valeur terminale (résiduelle)", d: "Valeur de l’action ou de la firme à la fin de la période de prévision, souvent calculée par Gordon ou un multiple d’EBITDA, puis actualisée.", s: "ddm" },
    { t: "DDM à deux étapes", d: "Dividendes prévus explicitement sur quelques années, puis valeur terminale à croissance constante. DDM Inc. : 22,44 + 73,68 = 96,12 $.", s: "ddm" },
    { t: "CAPM", d: "Modèle d’évaluation des actifs financiers (Sharpe) : rₐ = r_f + β(r_m − r_f). Seul le risque systématique est rémunéré.", s: "capm" },
    { t: "Bêta (β)", d: "Sensibilité de l’excès de rendement d’un titre à celui du marché ; pente de la régression. β = 1 : suit le marché ; β = 2 : deux fois plus risqué.", s: "capm" },
    { t: "Alpha (α)", d: "Ordonnée à l’origine de la régression : rendement anormal non expliqué par le bêta. Sert à juger si un gérant a vraiment créé de la valeur.", s: "capm" },
    { t: "Prime de risque du marché", d: "r_m − r_f : rendement supplémentaire exigé pour détenir un portefeuille d’actions diversifié plutôt que l’actif sans risque.", s: "capm" },
    { t: "Risque systématique / diversifiable", d: "Diversifiable (spécifique) : éliminé avec 10 à 20 titres. Systématique (de marché) : reste dans un portefeuille diversifié ; seul rémunéré selon le CAPM.", s: "capm" },
    { t: "Dimson, Marsh & Staunton (2002)", d: "Étude estimant une prime de risque prospective de 5,3 % aux US, 3,6 % au UK et 3,9 % pour le monde, bien moins que les 7–8 % historiques.", s: "capm" },
    { t: "APT (arbitrage pricing theory)", d: "Modèle multifactoriel : la prime d’une action est la somme des primes de plusieurs facteurs économiques pondérées par sa sensibilité à chacun ; ne précise pas les facteurs.", s: "capm" },
    { t: "Free cash flow to the firm (FCFF)", d: "Cash d’exploitation après impôts et investissements nécessaires (CapEx, BFR), disponible pour les prêteurs puis les actionnaires. Ex. : 800 − 210 − 200 − 40 = 350.", s: "fcf" },
    { t: "WACC", d: "Coût moyen pondéré du capital : coût des fonds propres et coût effectif (après impôt) de la dette, pondérés par leurs valeurs de marché. Ex. : 10 % × 0,65 + 4,2 % × 0,35 = 8 %.", s: "fcf" },
    { t: "Coût effectif de la dette", d: "Taux d’intérêt × (1 − taux d’impôt), car les intérêts sont déductibles : 6 % × 0,7 = 4,2 %.", s: "fcf" },
    { t: "Actifs hors exploitation", d: "Placements (T-bills, actions cotées) et cash excédentaire, ajoutés à la VA des FCF pour obtenir la valeur de la firme.", s: "fcf" },
    { t: "Limits of arbitrage (Shleifer & Vishny, 1997)", d: "Les arbitragistes contraints en temps ou en crédit ne peuvent pas corriger les prix : « le marché peut rester irrationnel plus longtemps qu’ils ne restent solvables ».", s: "ltcm" },
    { t: "Noise traders", d: "Traders mus par des croyances non fondées sur la valeur (ici pessimistes) dont les chocs éloignent le prix de V.", s: "ltcm" },
    { t: "Arbitrage basé sur la performance", d: "Les fonds confiés aux arbitragistes dépendent de leurs performances passées : après des pertes, les investisseurs retirent leurs fonds, au pire moment.", s: "ltcm" },
    { t: "Convergence trading", d: "Stratégie de LTCM : exploiter, par des modèles quantitatifs, des écarts entre titres liquides proches (ex. ancien et nouveau benchmark), en pariant sur leur convergence.", s: "ltcm" },
    { t: "LTCM", d: "Hedge fund de Meriwether : 4,72 Md$ de fonds propres pour 124,5 Md$ d’emprunts (levier > 25:1) en 1998 ; sauvé par ses grands créanciers sous l’égide de la Fed de New York (3,625 Md$) ; pertes 4,6 Md$.", s: "ltcm" }
  ],
  exos: ["eps4", "ratios4", "gordon", "twostage", "capm", "wacc", "fcff", "evebitda"]
});
