/* Chapitre 3 : fiche de cours et définitions */
/* Chandeliers d’illustration : [open, high, low, close] */
const CANDLES = {
  standardUp: [[10,20.6,9.6,20]],
  standardDown: [[20,20.4,9.4,10]],
  spinning: [[13.5,20,8,14.8]],
  longdoji: [[14,20,8,14]],
  gravestone: [[10,20,9.9,10]],
  dragonfly: [[20,20.1,10,20]],
  dojistar: [[18,18.6,13.2,13.6],[13.2,14.2,12.2,13.2],[13.6,19.6,13.3,19.2]],
  hammer: [[19,19.5,16,16.4],[16.4,16.8,13.2,13.6],[12.6,13.3,8,13]],
  hanging: [[10,13.6,9.8,13.4],[13.4,17,13.2,16.8],[17.6,17.8,13,17.1]],
  shavenTop: [[11,17,9,17]],
  shavenBottom: [[17,19,11,11]],
  maruUp: [[10,20,10,20]],
  maruDown: [[20,20,10,10]],
  invhammer: [[19,19.3,16,16.2],[16.2,16.5,13,13.2],[12,17,11.9,12.6]],
  shooting: [[10,13.4,9.8,13.2],[13.2,16.6,13,16.4],[17,22.5,16.6,16.6]],
  bullEngulf: [[17,17.4,14,14.4],[14.4,14.8,12.6,13],[12.6,16.4,12.2,16]],
  bearEngulf: [[11,14,10.8,13.6],[13.6,15.6,13.4,15.2],[15.6,16,11.6,12.2]]
};

CHAPTERS.push({
  id: "ch3", num: 3,
  title: "Analyse technique",
  en: "Technical analysis",
  blurb: "Théorie de Dow, tendances et changements de tendance, principes de Merrill, indicateurs de tendance, chandeliers japonais (les 8 essentiels), engulfing, 4-bar fractal et divergences.",
  sections: [
    { id: "hist", t: "Origines et définitions", html: `
<ul>
<li><b>Charles H. Dow</b> (co-fondateur de Dow Jones et du <i>Wall Street Journal</i>) : la <b>théorie de Dow</b> pose les bases de l’analyse technique occidentale : <b>les marchés évoluent en tendances</b>, <b>le prix intègre toute l’information connue</b>, <b>le volume confirme le mouvement</b>.</li>
<li>Origines plus anciennes : <b>Japon (XVIe–XVIIIe s.)</b>, marchands de riz et graphiques en <b>chandeliers</b>. <b>Munehisa Homma</b> formalise la technique (action des prix, psychologie, patterns). Doji, Hammer, Engulfing viennent de cette époque.</li>
</ul>
<table><tr><th>Époque</th><th>Développement</th><th>Figures</th></tr>
<tr><td>1600s (Japon)</td><td>Graphiques du prix du riz</td><td>Munehisa Homma</td></tr>
<tr><td>Fin XIXe (USA)</td><td>Théorie de Dow, analyse de tendance</td><td>Charles H. Dow</td></tr>
<tr><td>Début XXe</td><td>Systématisation de la théorie de Dow</td><td>Hamilton, Rhea</td></tr>
<tr><td>1970s → aujourd’hui</td><td>Indicateurs techniques, informatique</td><td>Wilder, Pring, Murphy</td></tr></table>
<div class="two">
<div class="note up"><b>Tendance haussière (up-trend)</b> : le marché fait des <b>plus hauts plus hauts</b> et des <b>plus bas plus hauts</b> (higher highs, higher lows).</div>
<div class="note down"><b>Tendance baissière (down-trend)</b> : le marché fait des <b>plus hauts plus bas</b> et des <b>plus bas plus bas</b> (lower highs, lower lows).</div>
</div>` },
    { id: "dow", t: "La théorie de Dow", html: `
<p>Issue des écrits de Charles Dow, formalisée par <b>William Hamilton</b> et <b>Robert Rhea</b>. Principe central : <b>les marchés évoluent selon des tendances et des cycles discernables</b>.</p>

<h4>Les 6 idées clés</h4>
<ol>
<li>Le marché a <b>trois tendances</b> : <b>primaire, secondaire, mineure</b>.</li>
<li>Les tendances ont <b>trois phases</b> : <b>accumulation, participation du public, spéculation</b>.</li>
<li>Les moyennes <b>intègrent tout</b> (discount everything).</li>
<li>Les moyennes doivent <b>se confirmer mutuellement</b>.</li>
<li>Le <b>volume confirme</b> la tendance.</li>
<li>Une tendance reste en vigueur <b>jusqu’à des signaux clairs de retournement</b>.</li>
</ol>
<h4>Résumé « mathématique »</h4>
<div class="formulas">
<div class="formula"><span>(A1)</span> Pₜ = Tₜ⁽¹⁾ + Tₜ⁽²⁾ + Tₜ⁽³⁾<small>Le prix = somme des tendances primaire, secondaire, mineure.</small></div>
<div class="formula"><span>(A2)</span> Hausse : accumulation → participation → spéculation · Baisse : <b>distribution → panique → désespoir</b></div>
<div class="formula"><span>(A3)</span> Pₜ = f(toute l’information connue et anticipée en t)</div>
<div class="formula"><span>(A4)</span> ΔIₜ · ΔTₜ &gt; 0 ⇒ tendance valide<small>Iₜ = moyenne industrielle (DJIA), Tₜ = moyenne des transports (DJTA) : elles doivent aller dans le même sens.</small></div>
<div class="formula"><span>(A5)</span> Hausse : ΔPₜ &gt; 0 ⇒ ΔVₜ &gt; 0 · Baisse : ΔPₜ &lt; 0 ⇒ ΔVₜ &gt; 0<small>Le volume augmente dans le sens de la tendance.</small></div>
<div class="formula"><span>(A6)</span> La tendance primaire persiste jusqu’à la cassure d’un support/résistance significatif.</div>
</div>
<h4>Exemple : krach COVID-19 et reprise (2020)</h4>
<ul>
<li>Tendance primaire haussière 2010–2019. Réaction secondaire : krach février–mars 2020 (S&amp;P 500 ≈ <b>−34 %</b>).</li>
<li>Phases baissières : <b>distribution</b> (début 2020), <b>panique</b> (mars 2020), <b>désespoir</b> (creux du <b>23 mars</b>).</li>
<li>Confirmation : DJIA et DJTA s’effondrent ensemble. Retournement au printemps avec les politiques publiques ; confirmation à l’été 2020 (cassure des résistances avec volume).</li>
</ul>
<h4>Dow vs Hypothèse d’efficience (EMH)</h4>
<table><tr><th>Théorie de Dow</th><th>EMH</th></tr>
<tr><td>Chercher la confirmation entre moyennes et par le volume. Ex. DJIA et DJTA font des plus hauts sur fort volume → signal d’achat.</td><td>Ces signaux devraient avoir un pouvoir prédictif <b>nul</b> une fois coûts et risques pris en compte.</td></tr>
<tr><td>Premières études (<b>Cowles, 1934</b>) : peu de pouvoir prédictif. Plus récemment : effets <b>momentum</b> cohérents avec la poursuite des tendances.</td><td>Soutenue sous forme faible (les prix intègrent vite l’info passée). <b>Anomalies</b> : momentum, value, post-earnings drift.</td></tr>
<tr><td>« Les marchés ont des <b>marées, des vagues et des rides</b> : apprenez à les lire. »</td><td>« Les marchés sont des <b>pile ou face efficients</b> : inutile de les lire. »</td></tr>
<tr><td>COVID : le krach de mars confirme une tendance baissière ; la cassure de l’été sur fort volume confirme une nouvelle tendance haussière → <b>prévisibilité</b>.</td><td>Krach et rebond reflètent de <b>nouvelles informations</b> (pandémie, réponse budgétaire/monétaire) → <b>imprévisibilité</b>.</td></tr></table>` },
    { id: "trend", t: "Tendances et changement de tendance", html: `
<ul>
<li>Tendance haussière : les creux 1, 3, 5 sont chacun plus hauts que le précédent, et les sommets 2, 4, 6 aussi.</li>
<li><b>Vente à découvert</b> : vendre maintenant et racheter plus tard (si possible moins cher) ; on empoche la différence → on peut gagner en tendance baissière.</li>
<li>Exemple d’une action : tendance haussière jusqu’en 2001, <b>double top</b> fin 2001, puis baisse : la <b>moyenne mobile</b> s’oriente à la baisse, le prix passe <b>sous</b> la moyenne mobile, plus hauts et plus bas descendants ; tentative de reprise en 2005 qui échoue.</li>
<li>Dollar australien : deux sommets rapprochés, puis forte baisse sous le dernier creux, puis range qui n’atteint jamais l’ancien sommet → passage en tendance baissière.</li>
</ul>
<div class="shots">${FIG("c3-p016", "Sommets et creux montants, ligne de tendance", "sm")}${FIG("c3-p020", "Une action : phases haussières (bleu) puis baissières (rouge)", "sm")}${FIG("c3-p023", "Dollar australien : de la hausse à la baisse", "sm")}</div>
<div class="note"><b>Définition du changement de tendance (haussière → baissière)</b> :<br>1. le marché fait d’abord un <b>plus haut plus bas</b> (lower high) ;<br>2. puis un <b>plus bas plus bas</b> (lower low) ;<br>3. puis il <b>passe sous ce lower low</b> ;<br>4. s’il casse le lower low → <b>confirmation</b> du changement de tendance.</div>
<ul>
<li>Exemple de l’or : au point 1 un lower high, au point 2 un lower low, au point 3 la baisse est confirmée ; dès que le prix passe sous le point 2, on peut parler de changement de tendance.</li>
<li><b>Lower high + lower low = WARNING</b>, mais pas encore un changement de tendance : tant que le lower low n’est pas cassé, la tendance haussière reste en place. Il peut s’agir d’une correction en deux jambes, un <b>ABCD</b>. La probabilité de retournement est plus faible que celle de continuation.</li>
<li>Si le warning n’aboutit pas et que le prix repasse au-dessus de l’ancien swing high → signal de <b>« continuation buy »</b>.</li>
<li>Se tromper (vendre sous le point 6 alors que le marché remonte) n’est pas catastrophique : <b>accepter vite la perte</b>, couper la position, passer à l’opportunité suivante.</li>
<li>Un changement de tendance confirmé sur une <b>petite unité de temps</b> ne signifie <b>pas</b> que la tendance a changé sur une unité plus grande. Pour un trade de 5–10 minutes sur un graphique 5 min, la tendance daily/weekly a peu d’importance → <b>choisir son unité de temps</b> est une étape clé.</li>
</ul>
<div class="shots">${FIG("c3-p026", "Or : 1 lower high, 2 lower low, 3 confirmation", "sm")}${FIG("c3-p057", "Lower high + lower low = warning", "sm")}${FIG("c3-p065", "Lower low cassé = confirmation", "sm")}${FIG("c3-p071", "Correction ABCD", "sm")}${FIG("c3-p070", "Continuation buy", "sm")}${FIG("c3-p067", "EUR/USD : points 1 à 7", "sm")}</div>
<div class="note"><b>Range-bound / ranging market</b> : ni haussier ni baissier, le marché évolue <b>dans une fourchette</b> (plus bas plus hauts <i>et</i> plus hauts plus bas). Certains traders préfèrent les ranges, d’autres les tendances. L’AT sert à lire l’humeur du marché, donner des entrées et placer les <b>stop-loss</b>.</div>
${FIG("c3-p027", "Un marché en range", "sm")}` },
    { id: "merrill", t: "Les 4 principes de l’action des prix (Merrill)", html: `
<p><b>Arthur Merrill</b> : les mouvements de prix viennent de l’offre et de la demande, elles-mêmes façonnées par le comportement humain.</p>
<ol>
<li><b>Le prix est la seule vérité absolue</b> du marché ; il ne peut pas être falsifié.</li>
<li>Un marché en tendance a <b>plus de chances de continuer</b> que de se retourner.</li>
<li>La <b>fin des tendances</b> peut être classée en catégories distinctes.</li>
<li>Le marché <b>alterne</b> entre phases de range et phases de tendance.</li>
</ol>
<h4>Principe 1 : « la valeur n’existe pas »</h4>
<ul>
<li>Au supermarché, un riz moins cher attire ; en bourse, c’est différent. Il n’y a <b>ni cher ni bon marché, seulement « le prix »</b>. Une action passée de 1 $ à 0,50 $ n’est pas « bon marché » : il faut se demander pourquoi elle a chuté de 50 %.</li>
<li>Exemple 2008 : un investisseur achète une banque en chute parce qu’elle est « bon marché »… elle fait faillite. <b>Lehman Brothers 2004–2009</b> : de moins en moins chère chaque jour, jusqu’à valoir <b>zéro</b>.</li>
<li>Les tendances persistent parce que les évolutions <b>s’auto-renforcent</b> ; une baisse persistante est vue comme le signe d’un problème.</li>
<li>Quand un marché baisse, accepter de ne pas savoir pourquoi ; quand il monte sans raison évidente, ne pas ignorer la hausse : le marché est plus grand que nous. En bourse, il faut s’entraîner à <b>acheter parce que le prix a monté</b> (contrairement au beurre au supermarché).</li>
</ul>
${FIG("c3-p036", "Lehman Brothers 2004–2009", "sm")}
<h4>Principe 2 : « suivre le troupeau, suivre la tendance »</h4>
<ul>
<li>Suivre la tendance = suivre la majorité ; privilégier la <b>tendance longue</b> sur les fluctuations courtes.</li>
<li>Daily haussier mais 60 min baissier → trader contre la baisse du 60 min dans le sens du daily : <b>« fading the 60-minute trend in the direction of the Daily trend »</b>.</li>
<li>Euro-Yen : tendance forte (bleu) et contre-mouvements faibles (vert) utilisés comme points d’entrée. Euro-Dollar : daily baissier sur 4 mois, confirmé par le 30 min (avril–juillet 2018) ; la tendance de l’unité de temps supérieure prime.</li>
<li><b>Fading a rally</b> : vendre pendant une remontée temporaire dans une tendance baissière, en pariant que la tendance dominante reprendra ; le prix plus haut offre une meilleure entrée short.</li>
<li>« <b>Top pickers and bottom pickers soon become cotton pickers</b> » : chercher le point de retournement exact est un travail pénible et inutile ; suivre la tendance est plus efficace.</li>
<li>Observations : une fois la tendance établie, anticiper la <b>continuation</b> ; les grandes tendances se terminent rarement sans <b>signes d’alerte</b> (pics de prix, volume inhabituel, euphorie médiatique, passage en range) ; une grande partie du mouvement arrive <b>à la toute fin</b>.</li>
</ul>
<div class="shots">${FIG("c3-p039", "Euro-Yen : tendance forte (bleu) et faible (vert)", "sm")}${FIG("c3-p041", "Euro-Dollar : tendance baissière daily", "sm")}${FIG("c3-p043", "Vendre les rallyes (traits orange)", "sm")}</div>
<h4>Principe 3 : la fin de tendance</h4>
<ol>
<li>Le marché atteint un <b>niveau de prix significatif</b> (ancien plus haut/bas, chiffre rond, prix « trop beau pour être vrai »).</li>
<li><b>Pic de volume</b> à ce niveau → changement de tendance imminent.</li>
<li><b>Sommet / creux émotionnel</b> (à repérer dans les médias) : <b>selling spike</b> (peur, krach) ou phase d’<b>euphorie « frenzy and hype »</b>.</li>
</ol>
<p>Ou simplement le marché atteint un niveau clé et passe en « 2 pas en avant, 2 pas en arrière » : un <b>range</b>, qui peut se résoudre dans le sens précédent ou par un retournement.</p>
<h4>Principe 4 : range → tendance → range</h4>
<ul>
<li>Tous les marchés alternent entre range et tendance. Ex. l’or : en range (plus bas plus hauts et plus hauts plus bas), puis cassure brutale à la baisse → nouvelle tendance ; les longs vendent de plus en plus bas.</li>
<li>Le marché évolue en <b>swings</b> dans une tendance plus large. Objectif : <b>trader dans le sens de la tendance longue</b>, en entrant lors des mouvements temporaires contraires (vendre les rebonds en baisse, acheter les replis en hausse). La différence entre pros et novices : l’<b>expérience</b>.</li>
</ul>
<div class="shots">${FIG("c3-p053", "Or : du range à la tendance", "sm")}${FIG("c3-p056", "Points de retournement et tendance de fond", "sm")}</div>
<h4>« The market is always right »</h4>
<ul>
<li>Contester le prix est futile : une action à 100 $ qui a valu 200 $ vaut 100 $ aujourd’hui. Le prix est la <b>vérité de consensus</b> du moment (on n’est pas obligé d’être d’accord). Cette vérité est <b>dynamique</b>.</li>
<li>D’où l’intérêt de l’<b>ATR (Average True Range)</b> : moyenne des écarts entre plus haut et plus bas sur une période → mesure de combien la « vérité » du marché peut changer.</li>
<li><b>Panique de 1907</b> (Bankers’ / Rich Man’s Panic) : environ 3 semaines dès mi-octobre, NYSE ≈ −50 % depuis son sommet de l’année précédente ; contraction de liquidité de banques new-yorkaises, perte de confiance des déposants, <b>bucket shops</b>. Leçon : une seule action peut affecter tout le marché ; on vend des titres sains par panique.</li>
</ul>` },
    { id: "indic", t: "Indicateurs de tendance et routine quotidienne", html: `
<h4>Le 3-day swing</h4>
<ul>
<li>Construit à partir des plus hauts et plus bas des derniers jours. Règle : si le prix passe <b>sous le plus bas des 3 derniers jours</b>, la tendance est <b>baissière</b> (et au-dessus du plus haut des 3 derniers jours → haussière).</li>
<li>Ce niveau est la <b>ligne de partage</b> entre tendance haussière et baissière. « C’est aussi simple que ça. »</li>
</ul>
<div class="shots">${FIG("c3-p076", "Le 3-day swing", "sm")}${FIG("c3-p078", "3-day swing sur l’Euro-Dollar", "sm")}</div>
<h4>Cassure de ligne de tendance (trendline break)</h4>
<ul>
<li>Relier un creux à un <b>creux plus haut</b> et prolonger → zone de <b>support</b>. Si la ligne est cassée → signal de vente potentiel.</li>
<li>Relier un sommet à un <b>sommet plus bas</b> en tendance baissière : la cassure de cette ligne → position longue potentielle.</li>
</ul>
${FIG("c3-p080", "Euro-Dollar : cassures de lignes de tendance", "sm")}
<h4>Routine quotidienne</h4>
<ul>
<li>Processus systématique de préparation, qui doit devenir une seconde nature (quelques minutes par instrument).</li>
<li>Se limiter à un petit nombre d’instruments (ex. EUR/USD, GBP/USD, USD/CHF, USD/JPY, EUR/JPY, GBP/JPY ; en day trading : GBP/USD, EUR/USD ou l’EUR/JPY plus volatil) pour en connaître les comportements.</li>
<li><b>Biais hebdomadaire</b> : chercher une confirmation dans une direction (long ou short) ; utile mais peut réduire la flexibilité.</li>
<li>Méthode du <b>3-bar break</b> : regarder les 3 dernières barres (semaines ou jours), noter le <b>plus haut</b> et le <b>plus bas</b> ; une cassure au-dessus / en dessous signale un changement de tendance potentiel. Le graphique hebdo se revoit le <b>dimanche soir</b> ; même méthode sur le daily (parfois confirmation plus précoce).</li>
</ul>
${FIG("c3-p084", "Euro-Dollar hebdomadaire : plus haut et plus bas des 3 dernières barres", "sm")}` },
    { id: "candles", t: "Les chandeliers japonais", html: `
<ul>
<li>Un chandelier utilise 4 données : <b>OPEN, HIGH, LOW, CLOSE</b> sur la période (5 min, 1 h, jour…). Un bar chart utilise les mêmes, mais le chandelier ajoute un <b>code couleur</b> (rouge : clôture &lt; ouverture ; vert/bleu : clôture &gt; ouverture) qui montre quelle « force » domine : <b>bulls</b> (hausse) ou <b>bears</b> (baisse).</li>
<li>C’est avant tout un <b>système de reconnaissance de patterns</b>.</li>
<li>Deux composantes : le <b>corps (body)</b>, entre l’ouverture et la clôture, et l’<b>ombre (shadow / tail)</b> au-dessus et en dessous. Les deux sont aussi importants.</li>
<li>Objectif : savoir qui gagne la bataille entre <b>pression acheteuse et vendeuse</b>, et être le premier à voir le rapport de force basculer. Il y a de faux signaux : ne pas les utiliser seuls.</li>
<li>« L’ouverture est faite par les amateurs, la clôture par les pros » : à prendre avec des pincettes. <b>Trader ce qu’on voit, pas ce qu’on pense</b>.</li>
</ul>
${FIG("c3-p087", "Construction d’un chandelier haussier et baissier", "sm")}
<h4>L’ombre (tail)</h4>
<ol>
<li>Elle montre <b>où le pouvoir bascule</b> d’un camp à l’autre (aux extrêmes de la période).</li>
<li>Elle indique une <b>incertitude</b> sur la suite : l’échec d’un camp est-il temporaire ou durable ?</li>
</ol>
<ul>
<li>En tendance haussière, les <b>ombres hautes</b> = échec des bulls à dominer ; de longues ombres baissières peuvent annoncer la suite (l’offre a été absorbée pour l’instant).</li>
<li>En tendance baissière : ombres hautes = les bulls rassemblent leurs forces ; ombres basses = les bears n’ont pas tenu leur avantage.</li>
</ul>` },
    { id: "patterns", t: "Les 8 patterns essentiels", html: `
<p>Une simplification des centaines de patterns : il est « idiot » de vouloir tous les apprendre.</p>
${FIG("c3-p094", "Les 8 patterns essentiels", "sm")}
<div class="pgrid">
<div class="pcard"><div class="pc" data-c="standardUp"></div><div><b>1. Standard pattern</b><p>Clôture forte, petites ombres de chaque côté. Pattern de <b>continuation</b> : le marché continue ce qu’il fait (vert → hausse, rouge → baisse). Ne donne <b>aucun indice de retournement</b>.</p></div></div>
<div class="pcard"><div class="pc" data-c="spinning"></div><div><b>2. Spinning top</b><p>Petit corps, longues ombres des deux côtés. <b>Neutre</b>, consolidation, peu de conviction ; avertit d’une pause. Signe de faiblesse, mais attendre que le prix passe sous son plus bas pour confirmer un short.</p></div></div>
<div class="pcard"><div class="pc" data-c="longdoji"></div><div><b>3a. Doji / Long-legged doji</b><p>« La même chose » en japonais : ouverture = clôture. Pattern de <b>retournement</b>, zone où bulls et bears se rencontrent ; <b>indécision</b>. En position longue : remonter le stop-loss sous le plus bas du doji, prendre ses profits ou attendre ; pas de short immédiat.</p></div></div>
<div class="pcard"><div class="pc" data-c="gravestone"></div><div><b>3b. Gravestone doji</b><p>Clôture au plus bas après une tentative de hausse : « pierre tombale des bulls ». Après une hausse : setback court (peu probable), range (plus probable) ou sommet (plus probable). Associé à un <b>signal de vente</b>, à confirmer par une cassure de son plus bas.</p></div></div>
<div class="pcard"><div class="pc" data-c="dragonfly"></div><div><b>3c. Dragonfly doji</b><p>Opposé du gravestone, forme en « T » : longue ombre basse, ouverture/haut/clôture au même niveau. Souvent aux <b>creux</b> : « les vendeurs ont essayé, les acheteurs sont revenus en force ». Stop sous son plus bas, attendre une bougie de confirmation.</p></div></div>
<div class="pcard"><div class="pc" data-c="dojistar"></div><div><b>3d. Doji star (pattern of three)</b><p>Un des retournements les plus forts, aux sommets comme aux creux. Regarder la bougie avant et après : ici la bougie après clôture <b>au-dessus du plus haut</b> de celle d’avant → hausse probable.</p></div></div>
<div class="pcard"><div class="pc" data-c="hammer"></div><div><b>4a. Umbrella : Hammer</b><p>Petit corps, peu ou pas d’ombre haute, <b>ombre basse 2 à 3 fois le corps</b>. Au <b>creux</b> d’une baisse : fort retournement haussier (forte demande, bon support). Couleur peu importante.</p></div></div>
<div class="pcard"><div class="pc" data-c="hanging"></div><div><b>4b. Umbrella : Hanging man</b><p>Même forme au <b>sommet</b> d’une hausse : le marché teste agressivement la baisse mais clôture bien au-dessus du plus bas. Confirmation requise : clôture sous le support dans les <b>3 périodes</b> suivantes ou cassure d’une ligne de tendance.</p></div></div>
<div class="pcard"><div class="pc" data-c="shavenTop"></div><div><b>5. Shaven top</b><p><b>Pas d’ombre haute</b> (plus haut = ouverture ou clôture). Momentum haussier : acheteurs aux commandes jusqu’en haut. En fin de rallye, peut signaler une tendance surétendue, voire une résistance. Continuation, moins important.</p></div></div>
<div class="pcard"><div class="pc" data-c="shavenBottom"></div><div><b>6. Shaven bottom</b><p><b>Pas d’ombre basse</b>. Momentum baissier : vendeurs dominants. Après une forte baisse, peut indiquer un support. À utiliser avec une bougie de confirmation.</p></div></div>
<div class="pcard"><div class="pc" data-c="maruUp"></div><div><b>7. Marubozu</b><p><b>Aucune ombre</b>. Haussier : open = low, close = high ; baissier : open = high, close = low. <b>Conviction totale</b>, confirmation ou début de tendance. Fréquent sur les graphiques courts après des <b>publications économiques</b>.</p></div></div>
<div class="pcard"><div class="pc" data-c="shooting"></div><div><b>8. Inverted hammer / Shooting star</b><p>Opposé de l’umbrella : petit corps <b>en bas</b>, <b>longue ombre haute</b>. <b>Inverted hammer</b> après une baisse (support, achat après confirmation). <b>Shooting star</b> après une hausse, puissant retournement baissier <b>seulement sur un nouveau plus haut</b>.</p></div></div>
</div>
<h4>Support et résistance</h4>
<div class="shots">${FIG("c3-p104", "Long-legged doji au sommet", "sm")}${FIG("c3-p108", "Gravestone doji", "sm")}${FIG("c3-p111", "Dragonfly doji", "sm")}${FIG("c3-p115", "Doji star", "sm")}${FIG("c3-p121", "Hanging man", "sm")}${FIG("c3-p123", "Hammer", "sm")}${FIG("c3-p124", "Shaven patterns", "sm")}${FIG("c3-p132", "Marubozu", "sm")}</div>
<div class="two">
<div class="note"><b>Résistance</b> : niveau où la pression vendeuse dépasse la pression acheteuse et empêche la hausse. Clôture au plus haut près d’une résistance → les acheteurs tentent de la casser.</div>
<div class="note"><b>Support</b> : niveau où la pression acheteuse dépasse la pression vendeuse et empêche la baisse. Clôture forte au-dessus du support → il tient.</div>
</div>` },
    { id: "engulf", t: "Engulfing, timeframes et entrées", html: `
<h4>L’engulfing line</h4>
<div class="pgrid two-col">
<div class="pcard"><div class="pc" data-c="bullEngulf"></div><div><b>Bullish engulfing</b><p>Petite bougie baissière puis grande bougie haussière dont le <b>corps englobe</b> celui de la précédente (les ombres comptent peu). Après une baisse ou un repli, plus fiable sur un support / en survente, avec <b>plus de volume</b> sur la 2e bougie. Entrée : long à la clôture ou à l’ouverture suivante.</p></div></div>
<div class="pcard"><div class="pc" data-c="bearEngulf"></div><div><b>Bearish engulfing</b><p>Le marché casse un ancien plus haut, la hausse semble solide, puis une bougie baissière englobe la précédente : elle donne le ton d’une <b>nouvelle tendance baissière</b>. Les 2 bougies combinées ressemblent à un <b>shooting star</b>.</p></div></div>
</div>
<ul>
<li>Pattern de retournement <b>à 2 barres</b> parmi les plus forts. Il faut une tendance préalable. L’écart entre l’ouverture et la clôture précédente compte sur un daily (pas sur un 5 min).</li>
<li>Plus la 2e bougie est grande par rapport à la 1re, plus le signal est fort.</li>
</ul>
<div class="shots">${FIG("c3-p140", "Engulfing, partie 1 : la tendance", "sm")}${FIG("c3-p141", "Partie 2 : le gap", "sm")}${FIG("c3-p143", "Parties 3 et 4 : l’engulfing", "sm")}${FIG("c3-p147", "Bearish engulfing classique", "sm")}</div>
<h4>Unités de temps (timeframes)</h4>
<ul>
<li>Choisir son unité de temps selon ses objectifs, sa tolérance au risque et son style (tick charts, 5 min, horaire, daily), puis trader <b>dans le sens de la tendance de cet horizon</b>. Les chandeliers fonctionnent sur toutes les unités de temps.</li>
<li><b>Daily</b> : identification de la tendance (règle des 3 jours). <b>1 h et 4 h</b> : swing trading, patterns plus longs. <b>15 min</b> : bon compromis court/long terme. <b>Unités plus courtes</b> : entrées, exécution.</li>
</ul>
<h4>Les faux mouvements (fake moves)</h4>
<ul>
<li>On cherche à profiter des <b>cassures</b> (long au-dessus d’un ancien plus haut, short sous un ancien plus bas), mais beaucoup échouent : test de l’ancien extrême puis <b>retour dans le range</b>.</li>
<li><b>Fake-out</b> = fausse cassure haussière ; <b>fake-down</b> = fausse cassure baissière.</li>
</ul>
${FIG("c3-p151", "Fake-down et fake-out", "sm")}
<h4>Engulfing en day trading : entrée</h4>
<ol>
<li><b>Agressive</b> : entrer en supposant que l’engulfing se forme ; sortir s’il ne se forme pas.</li>
<li><b>Normale</b> : attendre que le pattern soit complet.</li>
<li><b>Prudente</b> : attendre que la barre suivante dépasse le haut (achat) / le bas (vente) de la barre engulfing.</li>
</ol>
<p>Un ordre juste au-dessus du plus haut de la barre engulfing peut automatiser l’entrée. Les longues barres d’un marché qui a déjà beaucoup baissé sont des « <b>road map bars</b> » : si le stop est large, trader plus petit.</p>
<div class="shots">${FIG("c3-p154", "Entrée et stop-loss", "sm")}${FIG("c3-p156", "Barre engulfing et stop", "sm")}${FIG("c3-p157", "Bullish engulfing : 7–8 points sur le S&P 500", "sm")}${FIG("c3-p158", "Bearish engulfing : 8 points", "sm")}</div>
<h4>Engulfing : sortie</h4>
<ul>
<li>Le but est d’attraper un « <b>runner</b> » : ne pas prendre ses profits sur un critère monétaire.</li>
<li>Si le marché part dans le bon sens → stop à <b>break-even</b>. Si une tendance se développe → remonter le stop progressivement.</li>
<li>Si un pattern de retournement (ex. doji) apparaît → <b>resserrer le stop</b>. Pic de volume sur un support/résistance → stop serré ou prise de profit.</li>
<li>Sinon : <b>patience</b> ; un bon engulfing sur 10 min peut durer une heure ou plus.</li>
</ul>` },
    { id: "fractal", t: "4-bar fractal et divergences", html: `
<h4>Le 4-bar fractal</h4>
<p>Mesure <b>mécanique</b> et simple d’un point de retournement, sur <b>4 bougies</b>, valable sur toute unité de temps (plus l’unité est longue, plus le signal a d’impact). Considéré comme l’un des indicateurs de changement de tendance les plus solides ; on aura aussi des petites pertes et petits gains (stops).</p>
<p>Bougies numérotées de la plus récente (1) à la plus ancienne (4) :</p>
<div class="two">
<div class="note up"><b>Signal d’achat</b> : la <b>clôture</b> de la barre 1 est <b>supérieure au plus haut</b> de la barre 2 <b>et</b> au <b>plus haut</b> de la barre 4 (trois barres en arrière).</div>
<div class="note down"><b>Signal de vente</b> : la <b>clôture</b> de la barre 1 est <b>inférieure au plus bas</b> de la barre 2 <b>et</b> au <b>plus bas</b> de la barre 4.</div>
</div>
<div class="shots">${FIG("c3-p162", "4-bar fractal : signal d’achat", "sm")}${FIG("c3-p163", "4-bar fractal : signal de vente", "sm")}</div>
<h4>Divergences</h4>
<ul>
<li>Un <b>oscillateur</b> évolue entre deux bornes (ex. 0 à 100). Le <b>stochastique</b> compare la clôture actuelle à la fourchette haut-bas d’une période.</li>
<li>Normalement, quand le prix fait un nouveau plus haut, l’oscillateur aussi (ou atteint son dernier plus haut).</li>
<li><b>Divergence</b> : prix et oscillateur ne vont pas dans le même sens (ex. lower high sur le prix, higher high sur l’oscillateur). C’est un <b>avertissement</b> : attendre la confirmation, par exemple un <b>signal de vente du 4-bar fractal</b>.</li>
</ul>
<div class="shots">${FIG("c3-p165", "Situation normale : pas de divergence", "sm")}${FIG("c3-p167", "Divergence : plus haut plus bas du prix, plus haut plus haut de l’oscillateur", "sm")}</div>
<table><tr><th>Divergence régulière</th><th>Prix</th><th>Indicateur</th><th>Signal</th></tr>
<tr><td><b>Baissière</b> (bearish regular)</td><td>Plus hauts plus hauts</td><td>Plus hauts plus bas</td><td>La tendance peut se retourner <b>à la baisse</b></td></tr>
<tr><td><b>Haussière</b> (bullish regular)</td><td>Plus bas plus bas</td><td>Plus bas plus hauts</td><td>La tendance peut se retourner <b>à la hausse</b></td></tr></table>` }
  ],
  defs: [
    { t: "Théorie de Dow", d: "Approche de Charles Dow (formalisée par Hamilton et Rhea) : les marchés évoluent en tendances (primaire, secondaire, mineure) et en phases ; les moyennes intègrent tout, doivent se confirmer, le volume confirme ; une tendance dure jusqu’à un signal clair de retournement.", s: "dow" },
    { t: "Munehisa Homma", d: "Marchand de riz japonais légendaire, crédité de la formalisation de l’analyse en chandeliers (action des prix, psychologie, patterns).", s: "hist" },
    { t: "Tendance haussière (up-trend)", d: "Suite de plus hauts plus hauts et de plus bas plus hauts (higher highs, higher lows).", s: "hist" },
    { t: "Tendance baissière (down-trend)", d: "Suite de plus hauts plus bas et de plus bas plus bas (lower highs, lower lows).", s: "hist" },
    { t: "Tendances primaire / secondaire / mineure", d: "Les trois niveaux de tendance de la théorie de Dow, du plus long au plus court ; le prix en est la somme.", s: "dow" },
    { t: "Accumulation / participation / spéculation", d: "Les trois phases d’une tendance haussière selon Dow.", s: "dow" },
    { t: "Distribution / panique / désespoir", d: "Les trois phases d’une tendance baissière selon Dow (ex. COVID 2020 : creux du 23 mars).", s: "dow" },
    { t: "Confirmation des moyennes", d: "Principe de Dow : le Dow Jones Industrial (DJIA) et le Dow Jones Transportation (DJTA) doivent aller dans le même sens pour valider la tendance.", s: "dow" },
    { t: "Range-bound market", d: "Marché sans tendance, qui évolue dans une fourchette (plus bas plus hauts et plus hauts plus bas).", s: "trend" },
    { t: "Vente à découvert (short selling)", d: "Vendre maintenant un actif pour le racheter plus tard, si possible moins cher, en empochant la différence.", s: "trend" },
    { t: "Changement de tendance (définition)", d: "Pour passer de haussier à baissier : un lower high, puis un lower low, puis une cassure de ce lower low, qui confirme le changement.", s: "trend" },
    { t: "Warning (lower high + lower low)", d: "Signal d’alerte : la tendance haussière n’est pas encore cassée tant que le lower low n’est pas enfoncé ; la continuation reste plus probable.", s: "trend" },
    { t: "ABCD", d: "Correction en deux jambes (deux mouvements consécutifs contre la tendance), très fréquente ; après elle, la tendance reprend souvent.", s: "trend" },
    { t: "Continuation buy", d: "Signal d’achat quand un warning n’aboutit pas et que le prix repasse au-dessus de l’ancien swing high.", s: "trend" },
    { t: "Double top", d: "Deux sommets proches qui échouent au même niveau ; souvent le début d’une tendance baissière.", s: "trend" },
    { t: "Arthur Merrill", d: "Auteur influent sur l’action des prix : les prix sont gouvernés par l’offre et la demande, elles-mêmes façonnées par le comportement humain ; 4 principes.", s: "merrill" },
    { t: "Principe 1 : « la valeur n’existe pas »", d: "Il n’y a ni cher ni bon marché, seulement le prix ; une action qui chute n’est pas une bonne affaire (Lehman Brothers).", s: "merrill" },
    { t: "Fading", d: "Trader contre un mouvement de court terme dans le sens de la tendance dominante (ex. vendre un rebond dans une tendance baissière).", s: "merrill" },
    { t: "« Top pickers and bottom pickers soon become cotton pickers »", d: "Vouloir saisir le point exact de retournement mène à un travail pénible et inutile ; mieux vaut suivre la tendance.", s: "merrill" },
    { t: "Selling spike / frenzy and hype", d: "Fins de tendance émotionnelles : pic de ventes par peur (krach) ou phase d’euphorie où le marché semble ne jamais s’arrêter.", s: "merrill" },
    { t: "« The market is always right »", d: "Le prix du marché est la vérité de consensus du moment ; contester le prix est futile, même si on n’est pas d’accord.", s: "merrill" },
    { t: "ATR (Average True Range)", d: "Moyenne des écarts entre plus haut et plus bas sur une période ; mesure de volatilité, de combien la « vérité » du marché peut changer.", s: "merrill" },
    { t: "Panique de 1907", d: "Bankers’ / Rich Man’s Panic : NYSE ≈ −50 % ; contraction de liquidité, perte de confiance, bucket shops. Une seule action peut affecter tout le marché.", s: "merrill" },
    { t: "Bucket shop", d: "Forme ancienne et non réglementée de maison de courtage où se pratiquait une spéculation sauvage (impliquée dans la panique de 1907).", s: "merrill" },
    { t: "3-day swing", d: "Indicateur de tendance : si le prix passe sous le plus bas des 3 derniers jours, la tendance est baissière (au-dessus du plus haut → haussière).", s: "indic" },
    { t: "Trendline (ligne de tendance)", d: "Ligne reliant un creux à un creux plus haut (support) ou un sommet à un sommet plus bas (résistance), prolongée dans le futur.", s: "indic" },
    { t: "Trendline break", d: "Cassure d’une ligne de tendance : signal de vente potentiel (ligne de support cassée) ou d’achat (ligne de résistance cassée en tendance baissière).", s: "indic" },
    { t: "Biais (bias)", d: "Direction privilégiée (long ou short) pour la semaine, pour laquelle on cherche une confirmation ; peut réduire la flexibilité.", s: "indic" },
    { t: "3-bar break", d: "Méthode de biais : noter le plus haut et le plus bas des 3 dernières barres ; une cassure au-dessus/en dessous signale un changement de tendance potentiel.", s: "indic" },
    { t: "Chandelier (OHLC)", d: "Barre construite avec Open, High, Low, Close d’une période, avec un code couleur selon que la clôture est au-dessus ou en dessous de l’ouverture.", s: "candles" },
    { t: "Corps (body)", d: "Partie du chandelier entre l’ouverture et la clôture.", s: "candles" },
    { t: "Ombre / mèche (shadow, tail)", d: "Partie du chandelier au-dessus et en dessous du corps, jusqu’au plus haut et au plus bas ; montre où le pouvoir bascule et l’incertitude.", s: "candles" },
    { t: "Bulls / bears", d: "Bulls : acheteurs qui veulent la hausse. Bears : vendeurs qui veulent la baisse.", s: "candles" },
    { t: "Standard pattern", d: "Bougie à clôture forte et petites ombres : pattern de continuation, sans indice de retournement.", s: "patterns", c: "standardUp" },
    { t: "Spinning top", d: "Petit corps et longues ombres de chaque côté : pattern neutre, consolidation, peu de conviction.", s: "patterns", c: "spinning" },
    { t: "Doji", d: "« La même chose » en japonais : ouverture = clôture. Pattern de retournement / indécision, où bulls et bears se rencontrent.", s: "patterns", c: "longdoji" },
    { t: "Long-legged doji", d: "Doji avec de longues ombres des deux côtés et pas de corps (aussi appelé doji star) ; forte indécision.", s: "patterns", c: "longdoji" },
    { t: "Gravestone doji", d: "Doji qui clôture à son plus bas après avoir tenté de monter ; « pierre tombale des bulls », associé à un signal de vente.", s: "patterns", c: "gravestone" },
    { t: "Dragonfly doji", d: "Doji en forme de T : longue ombre basse, ouverture/haut/clôture au même niveau ; souvent aux creux (les acheteurs reviennent en force).", s: "patterns", c: "dragonfly" },
    { t: "Doji star (pattern of three)", d: "Doji entre deux bougies : retournement fort s’il est confirmé par la bougie suivante (ex. clôture au-dessus du plus haut de la bougie d’avant).", s: "patterns", c: "dojistar" },
    { t: "Umbrella pattern", d: "Petit corps, peu ou pas d’ombre haute, ombre basse 2 à 3 fois le corps. Hammer au creux, hanging man au sommet.", s: "patterns", c: "hammer" },
    { t: "Hammer", d: "Umbrella au creux d’une tendance baissière : important retournement haussier, forte demande, bon support.", s: "patterns", c: "hammer" },
    { t: "Hanging man", d: "Umbrella au sommet d’une tendance haussière : signe de faiblesse, à confirmer par une clôture sous le support dans les 3 périodes suivantes.", s: "patterns", c: "hanging" },
    { t: "Shaven top", d: "Bougie sans ombre haute : fort momentum haussier ; en fin de rallye, peut signaler une tendance surétendue.", s: "patterns", c: "shavenTop" },
    { t: "Shaven bottom", d: "Bougie sans ombre basse : fort momentum baissier ; après une forte baisse, peut signaler un support.", s: "patterns", c: "shavenBottom" },
    { t: "Marubozu", d: "Bougie sans aucune ombre : haussier (open = low, close = high) ou baissier (open = high, close = low) ; conviction totale d’un camp.", s: "patterns", c: "maruUp" },
    { t: "Inverted hammer", d: "Petit corps en bas, longue ombre haute, après une baisse : retournement haussier potentiel, à confirmer.", s: "patterns", c: "invhammer" },
    { t: "Shooting star", d: "Petit corps en bas, longue ombre haute, après une hausse : retournement baissier puissant, seulement sur un nouveau plus haut.", s: "patterns", c: "shooting" },
    { t: "Résistance", d: "Niveau où la pression vendeuse dépasse la pression acheteuse et empêche le prix de monter.", s: "patterns" },
    { t: "Support", d: "Niveau où la pression acheteuse dépasse la pression vendeuse et empêche le prix de baisser.", s: "patterns" },
    { t: "Engulfing (avalement)", d: "Pattern à 2 barres où le corps de la barre actuelle englobe celui de la précédente ; un des retournements les plus forts.", s: "engulf", c: "bullEngulf" },
    { t: "Bullish engulfing", d: "Petite bougie baissière puis grande bougie haussière qui englobe son corps : retournement haussier, renforcé par le volume.", s: "engulf", c: "bullEngulf" },
    { t: "Bearish engulfing", d: "Petite bougie haussière puis grande bougie baissière qui englobe son corps : début possible d’une tendance baissière.", s: "engulf", c: "bearEngulf" },
    { t: "Stop-loss", d: "Ordre préétabli qui ferme automatiquement la position si le prix atteint un certain niveau, pour limiter les pertes.", s: "engulf" },
    { t: "Break-even", d: "Placer le stop-loss au prix d’entrée : le trade ne peut plus perdre.", s: "engulf" },
    { t: "Fake-out / fake-down", d: "Fausse cassure haussière (fake-out) ou baissière (fake-down) : le prix teste l’extrême puis revient dans le range.", s: "engulf" },
    { t: "Runner", d: "Trade qui continue longtemps dans le bon sens ; on le laisse courir avec un stop suiveur plutôt qu’un objectif monétaire.", s: "engulf" },
    { t: "Road map bars", d: "Longues barres dans un marché qui a déjà beaucoup bougé ; si le stop est large, trader plus petit.", s: "engulf" },
    { t: "4-bar fractal", d: "Signal mécanique : achat si la clôture de la barre 1 dépasse le plus haut des barres 2 et 4 ; vente si elle est sous le plus bas des barres 2 et 4.", s: "fractal" },
    { t: "Oscillateur", d: "Indicateur qui évolue entre deux bornes (ex. 0 à 100) au gré du marché.", s: "fractal" },
    { t: "Stochastique", d: "Oscillateur qui compare la clôture actuelle à la fourchette haut-bas d’une période.", s: "fractal" },
    { t: "Divergence", d: "Désaccord entre le prix et un oscillateur ; avertissement qui demande une confirmation (ex. 4-bar fractal).", s: "fractal" },
    { t: "Divergence baissière régulière", d: "Prix : plus hauts plus hauts ; indicateur : plus hauts plus bas → la tendance peut se retourner à la baisse.", s: "fractal" },
    { t: "Divergence haussière régulière", d: "Prix : plus bas plus bas ; indicateur : plus bas plus hauts → la tendance peut se retourner à la hausse.", s: "fractal" }
  ],
  exos: ["fractal", "threebar", "trendid", "pattern"]
});
