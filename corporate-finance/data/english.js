/* Exam English : tournures pour rédiger, groupées par usage. Chaque phrase se traduit au clic. */
const ENGLISH = {
  tips: `<h4 style="margin-top:0">Méthode pour une question ouverte en anglais</h4>
<ol>
<li><b>Définir</b> avec la phrase du cours (apprise par cœur dans les flashcards).</li>
<li><b>Expliquer le mécanisme</b> : « because… », « as a result… ».</li>
<li><b>Chiffrer</b> si l’énoncé donne des nombres : formule, puis calcul, puis phrase de conclusion.</li>
<li><b>Conclure</b> en reprenant les mots de la question.</li>
</ol>
<p class="small muted">Des phrases courtes et simples rapportent plus que des phrases longues avec des fautes. Évite les traductions mot à mot du français : <i>« the firm’s value »</i>, pas <i>« the value of the firm’s »</i> ; <i>« it depends on »</i>, pas <i>« it depends of »</i> ; <i>« to pay a dividend »</i>, pas <i>« to pay out a dividends »</i>.</p>`,
  phrases: [
    { g: "Définir", items: [
      ["X is defined as …", "X se définit comme …"],
      ["X refers to the situation in which a firm …", "X désigne la situation dans laquelle une entreprise …"],
      ["By definition, …", "Par définition, …"],
      ["In other words, …", "Autrement dit, …"],
      ["There are two / three types of …: first, … ; second, … ; finally, …", "Il existe deux / trois types de … : d’abord … ; ensuite … ; enfin …"]
    ] },
    { g: "Poser le cadre", items: [
      ["In a perfect capital market, …", "Dans un marché des capitaux parfait, …"],
      ["Assuming no taxes, no bankruptcy costs and no information asymmetry, …", "En supposant l’absence d’impôts, de coûts de faillite et d’asymétrie d’information, …"],
      ["Holding the investment policy fixed, …", "À politique d’investissement donnée, …"],
      ["In reality, capital markets are not perfect, so …", "En réalité, les marchés ne sont pas parfaits, donc …"],
      ["Once we take taxes into account, …", "Une fois les impôts pris en compte, …"]
    ] },
    { g: "Expliquer un mécanisme", items: [
      ["This is because …", "C’est parce que …"],
      ["As a result, … / Therefore, … / Hence, …", "En conséquence, … / Donc, … / D’où …"],
      ["The reason is that …", "La raison est que …"],
      ["This leads to … / This results in …", "Cela entraîne … / Cela aboutit à …"],
      ["Debt holders get safe cash flows, while equity holders are left with the risky ones.", "Les créanciers reçoivent des flux sûrs, tandis que les actionnaires gardent les flux risqués."],
      ["Anticipating this behavior, debt holders will pay less for the debt.", "En anticipant ce comportement, les créanciers paieront la dette moins cher."]
    ] },
    { g: "Comparer et nuancer", items: [
      ["Unlike X, Y …", "Contrairement à X, Y …"],
      ["Whereas X …, Y …", "Alors que X …, Y …"],
      ["Both X and Y …, but …", "X et Y … tous les deux, mais …"],
      ["On the one hand, … On the other hand, …", "D’un côté, … De l’autre, …"],
      ["The key difference is that …", "La différence essentielle est que …"],
      ["However, this only holds if …", "Cependant, cela n’est vrai que si …"]
    ] },
    { g: "Présenter un calcul", items: [
      ["The value of the firm is equal to the present value of its expected cash flows: 1150 / 1.15 = $1000.", "La valeur de l’entreprise est égale à la valeur actuelle de ses flux espérés : 1 150 / 1,15 = 1 000 $."],
      ["Applying MM Proposition II, we get r_E = 15% + (500/500)(15% − 5%) = 25%.", "En appliquant MM II, on obtient r_E = 15 % + (500/500)(15 % − 5 %) = 25 %."],
      ["The annual interest tax shield is 35% × $350 million = $122.5 million.", "L’économie d’impôt annuelle est de 35 % × 350 M$ = 122,5 M$."],
      ["Discounting at the risk-free rate gives a present value of $145.31 million.", "En actualisant au taux sans risque, on obtient une valeur actuelle de 145,31 M$."],
      ["The arbitrage profit is $10 today, with zero cash flow in both states next year.", "Le profit d’arbitrage est de 10 $ aujourd’hui, avec un flux nul dans les deux états l’an prochain."],
      ["Equity holders would invest $100 to receive only $50, so they would refuse.", "Les actionnaires investiraient 100 $ pour ne recevoir que 50 $ : ils refuseraient."]
    ] },
    { g: "Conclure", items: [
      ["To conclude, …", "Pour conclure, …"],
      ["Therefore, the firm’s value is unchanged.", "Donc, la valeur de l’entreprise ne change pas."],
      ["Shareholders are indifferent between the two options.", "Les actionnaires sont indifférents entre les deux options."],
      ["This shows that capital structure matters only because of market imperfections.", "Cela montre que la structure du capital ne compte qu’à cause des imperfections de marché."],
      ["The optimal level of debt is the one that maximizes the value of the levered firm.", "Le niveau de dette optimal est celui qui maximise la valeur de l’entreprise endettée."]
    ] },
    { g: "Petits mots utiles", items: [
      ["to increase / to rise ≠ to decrease / to fall / to decline", "augmenter / monter ≠ diminuer / baisser / reculer"],
      ["to borrow (from) ≠ to lend (to)", "emprunter (à) ≠ prêter (à)"],
      ["to pay out ≠ to retain", "distribuer ≠ conserver"],
      ["to issue shares / debt", "émettre des actions / de la dette"],
      ["to buy back / to repurchase shares", "racheter des actions"],
      ["to go bankrupt / to default on a debt", "faire faillite / faire défaut sur une dette"],
      ["worth (adj.): the firm is worth $100 million", "worth (adj.) : l’entreprise vaut 100 M$"],
      ["it does not affect … / it has no effect on …", "cela n’affecte pas … / cela n’a aucun effet sur …"]
    ] }
  ]
};
