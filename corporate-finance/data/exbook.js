/* Corrigés des exercise books (ch. 14, 15, 16). Énoncés résumés.
   Fichier séparé : les exercise books portent la mention « may not be shared, uploaded, or distributed » —
   le supprimer avant toute mise en ligne publique (la page disparaît alors du menu). */
EXBOOK.push(
  { id: "14.1", ch: "ch14", t: ["Acort Industries", "Acort Industries"],
    stmt: P("Acort’s assets will be worth $50 million with probability 80% and $20 million with probability 20% in one year. The risk-free rate is 5% and the assets’ cost of capital is 10%.", "Les actifs d’Acort vaudront 50 M$ avec une probabilité de 80 % et 20 M$ avec 20 % dans un an. Taux sans risque 5 %, coût du capital des actifs 10 %."),
    parts: [
      { q: ["a. If Acort is unlevered, what is the market value of its equity?", "a. Sans dette, quelle est la valeur de marché des actions ?"], a: `${F("Expected value", "0.8 × 50 + 0.2 × 20 = $44m")}${F("Equity", "44 / 1.10 = <b>$40m</b>")}` },
      { q: ["b. With debt of face value $20 million due in one year, what is the value of the equity according to MM?", "b. Avec une dette de 20 M$ de nominal due dans un an, que valent les actions selon MM ?"], a: `${P("The debt is always repaid (assets ≥ $20m), so it is risk free.", "La dette est toujours remboursée (actifs ≥ 20 M$) : elle est sans risque.")}${F("Debt", "20 / 1.05 = $19.05m")}${F("MM I", "E = 40 − 19.05 = <b>$20.95m</b>")}` },
      { q: ["c. Expected return of equity without and with leverage?", "c. Rentabilité espérée des actions sans et avec dette ?"], a: `${F("Unlevered", "44 / 40 − 1 = <b>10%</b>")}${F("Levered", "E[payoff] = 0.8 × 30 + 0.2 × 0 = 24 → 24 / 20.95 − 1 = <b>14.55%</b>")}${F("Check (MM II)", "10% + (19.05/20.95)(10% − 5%) = 14.55% ✓")}` }
    ] },
  { id: "14.2", ch: "ch14", t: ["ABC and XYZ: homemade leverage", "ABC et XYZ : levier maison"],
    stmt: P("No taxes. ABC has no debt; XYZ has $5000 of debt at 10% interest per year. Both have free cash flows of $800 or $1000 each year and pay all remaining cash flow as dividends.", "Pas d’impôts. ABC n’a pas de dette ; XYZ a 5 000 $ de dette à 10 % par an. Les deux ont des free cash flows de 800 $ ou 1 000 $ par an et distribuent tout le reste en dividendes."),
    parts: [
      { q: ["a. Fill in the payments to debt and equity holders of each firm.", "a. Complétez les versements aux créanciers et actionnaires de chaque entreprise."], a: TBL(["FCF", "ABC debt", "ABC equity", "XYZ debt", "XYZ equity"], [["$800", "0", "800", "500", "300"], ["$1000", "0", "1000", "500", "500"]]) },
      { q: ["b. You hold 10% of ABC’s equity. What other portfolio gives the same cash flows?", "b. Vous détenez 10 % des actions d’ABC. Quel autre portefeuille donne les mêmes flux ?"], a: `${P("Hold 10% of XYZ’s equity and 10% of XYZ’s debt.", "Détenir 10 % des actions et 10 % de la dette de XYZ.")}${F("Cash flows", "30 + 50 = $80 or 50 + 50 = $100 = 10% of ABC’s dividends")}` },
      { q: ["c. You hold 10% of XYZ’s equity. If you can borrow at 10%, what alternative strategy gives the same cash flows?", "c. Vous détenez 10 % des actions de XYZ. Si vous pouvez emprunter à 10 %, quelle stratégie donne les mêmes flux ?"], a: `${P("Buy 10% of ABC’s equity and borrow 10% × $5000 = $500 at 10% (interest $50 per year): homemade leverage.", "Acheter 10 % des actions d’ABC et emprunter 10 % × 5 000 $ = 500 $ à 10 % (50 $ d’intérêts par an) : levier maison.")}${F("Cash flows", "80 − 50 = $30 or 100 − 50 = $50 ✓")}` }
    ] },
  { id: "14.3", ch: "ch14", t: ["Hardmon: leveraged recapitalization", "Hardmon : recapitalisation par endettement"],
    stmt: P("Hardmon is all-equity with an expected return of 12%. It plans to borrow and repurchase shares.", "Hardmon, sans dette, a une rentabilité espérée de 12 %. Elle prévoit d’emprunter pour racheter des actions."),
    parts: [
      { q: ["a. D/E = 0.50 and r_D = 6%: expected return of equity?", "a. D/E = 0,50 et r_D = 6 % : rentabilité espérée des actions ?"], a: F("MM II", "12% + 0.5 × (12% − 6%) = <b>15%</b>") },
      { q: ["b. D/E = 1.50 and r_D = 8%: expected return of equity?", "b. D/E = 1,50 et r_D = 8 % : rentabilité espérée des actions ?"], a: F("MM II", "12% + 1.5 × (12% − 8%) = <b>18%</b>") },
      { q: ["c. A manager says shareholders are better off with the capital structure that gives the highest expected return. Respond.", "c. Un dirigeant dit que les actionnaires gagnent avec la structure qui donne la rentabilité espérée la plus élevée. Répondez."], a: P("The higher expected return only compensates shareholders for the higher financial risk of their equity. By MM I, in a perfect market the value of the firm and of the shareholders’ wealth does not depend on capital structure, so no structure makes them better off.", "La rentabilité plus élevée ne fait que compenser le risque financier plus élevé. D’après MM I, en marché parfait, la valeur de l’entreprise et la richesse des actionnaires ne dépendent pas de la structure du capital : aucune structure ne les enrichit.") }
    ] },
  { id: "15.1", ch: "ch15", t: ["Pelamed Pharmaceuticals", "Pelamed Pharmaceuticals"],
    stmt: P("Pelamed has EBIT of $325 million, interest expenses of $125 million and a corporate tax rate of 40%.", "Pelamed a un EBIT de 325 M$, 125 M$ d’intérêts et un taux d’impôt de 40 %."),
    parts: [
      { q: ["a. Net income?", "a. Résultat net ?"], a: F("Net income", "(325 − 125) × (1 − 0.40) = <b>$120m</b>") },
      { q: ["b. Net income plus interest payments?", "b. Résultat net plus intérêts ?"], a: F("Total", "120 + 125 = <b>$245m</b>") },
      { q: ["c. Net income without interest? Compare with (b).", "c. Résultat net sans intérêts ? Comparez avec (b)."], a: `${F("Without interest", "325 × 0.60 = <b>$195m</b>")}${P("$245m − $195m = $50m more is paid to all investors with leverage.", "Avec dette, 245 − 195 = 50 M$ de plus sont versés à l’ensemble des investisseurs.")}` },
      { q: ["d. Interest tax shield?", "d. Économie d’impôt ?"], a: F("ITS", "40% × 125 = <b>$50m</b> — exactly the difference found in (c)") }
    ] },
  { id: "15.2", ch: "ch15", t: ["ABC Industries: permanent debt", "ABC Industries : dette permanente"],
    stmt: P("ABC has just issued $100 million of debt and will pay interest only, permanently. Its marginal tax rate is 30%.", "ABC vient d’émettre 100 M$ de dette et ne paiera que les intérêts, indéfiniment. Taux marginal 30 %."),
    parts: [
      { q: ["a. Interest of 5%: annual interest tax shield?", "a. Intérêt de 5 % : économie d’impôt annuelle ?"], a: F("ITS", "30% × 5% × 100 = <b>$1.5m</b>") },
      { q: ["b. PV of the tax shield, with the same risk as the loan?", "b. VA de l’économie d’impôt, avec le risque du prêt ?"], a: F("PV", "1.5 / 0.05 = <b>$30m</b> = τc × D") },
      { q: ["c. PV if the interest rate is 8%?", "c. VA si le taux d’intérêt est de 8 % ?"], a: `${F("PV", "(30% × 8% × 100) / 0.08 = 2.4 / 0.08 = <b>$30m</b>")}${P("Same answer: with permanent debt the rate cancels out.", "Même résultat : avec une dette permanente, le taux se simplifie.")}` }
    ] },
  { id: "16.1", ch: "ch16", t: ["Gladstone: perfect market", "Gladstone : marché parfait"],
    stmt: P("Gladstone will be worth $150m, $135m, $95m or $80m next year, all equally likely (diversifiable risk). No payouts during the year; r_f = 5%; perfect capital markets.", "Gladstone vaudra 150, 135, 95 ou 80 M$ l’an prochain, de façon équiprobable (risque diversifiable). Aucune distribution ; r_f = 5 % ; marchés parfaits."),
    parts: [
      { q: ["a. Value of equity without leverage?", "a. Valeur des actions sans dette ?"], a: F("V^U", "(150 + 135 + 95 + 80)/4 = 115 → 115 / 1.05 = <b>$109.52m</b>") },
      { q: ["b. With zero-coupon debt of face value $100m: value of the debt?", "b. Avec une dette zéro-coupon de nominal 100 M$ : valeur de la dette ?"], a: F("Debt", "payoffs 100, 100, 95, 80 → mean 93.75 → 93.75 / 1.05 = <b>$89.29m</b>") },
      { q: ["c. Value of equity and total value with leverage?", "c. Valeur des actions et valeur totale avec dette ?"], a: `${F("Equity", "payoffs 50, 35, 0, 0 → mean 21.25 → <b>$20.24m</b>")}${F("Total", "89.29 + 20.24 = <b>$109.52m</b> = V^U (MM I)")}` }
    ] },
  { id: "16.2", ch: "ch16", t: ["Gladstone: costly bankruptcy", "Gladstone : faillite coûteuse"],
    stmt: P("Same Gladstone, but in default 25% of the value of the assets is lost to bankruptcy costs. No taxes.", "Même Gladstone, mais en cas de défaut 25 % de la valeur des actifs est perdue en coûts de faillite. Pas d’impôts."),
    parts: [
      { q: ["a. Value of equity without leverage?", "a. Valeur des actions sans dette ?"], a: F("V^U", "No debt, no default → <b>$109.52m</b>") },
      { q: ["b. Value of the $100m zero-coupon debt?", "b. Valeur de la dette zéro-coupon de 100 M$ ?"], a: `${P("Default when the firm is worth less than $100m: in the $95m and $80m states, debt holders get 75%.", "Défaut quand l’entreprise vaut moins de 100 M$ : dans les états 95 et 80, les créanciers reçoivent 75 %.")}${F("Debt", "payoffs 100, 100, 71.25, 60 → mean 82.81 → <b>$78.87m</b>")}` },
      { q: ["c. Value of equity and total value with leverage?", "c. Valeur des actions et valeur totale avec dette ?"], a: `${F("Equity", "unchanged: <b>$20.24m</b>")}${F("Total", "78.87 + 20.24 = <b>$99.11m</b>")}${P("The $10.42m difference with V^U is the PV of the expected bankruptcy costs: [(23.75 + 20) / 4] / 1.05.", "L’écart de 10,42 M$ avec V^U est la VA des coûts de faillite espérés ((23,75 + 20)/4 / 1,05).")}` }
    ] },
  { id: "16.3", ch: "ch16", t: ["General Motors’ 2008 dividend", "Le dividende 2008 de General Motors"],
    stmt: P("In May 2008 GM paid a dividend of $0.25 per share while losing $15.5 billion in the quarter; it asked for government aid and declared bankruptcy in June 2009.", "En mai 2008, GM a versé 0,25 $ par action en perdant 15,5 Md$ sur le trimestre ; elle a demandé l’aide de l’État et fait faillite en juin 2009."),
    parts: [
      { q: ["Ignoring a bailout, paying a dividend so close to distress is an example of what kind of cost?", "En ignorant un sauvetage, verser un dividende si près de la détresse est un exemple de quel coût ?"], a: P("An agency cost of debt: cashing out. Shareholders take money out of the firm before default, at the expense of debt holders.", "Un coût d’agence de la dette : le cashing out. Les actionnaires sortent l’argent avant le défaut, aux dépens des créanciers.") }
    ] },
  { id: "16.4", ch: "ch16", t: ["The vacant land: debt overhang", "Le terrain nu : surendettement"],
    stmt: P("A firm’s only asset is vacant land; its only liability is $15m of debt due in one year. Vacant, the land will be worth $10m; developed (cost $20m now) it will be worth $35m. r_f = 10%, all cash flows risk free, no taxes.", "Le seul actif est un terrain nu ; le seul passif, 15 M$ de dette dus dans un an. Nu, le terrain vaudra 10 M$ ; aménagé (coût 20 M$ maintenant), 35 M$. r_f = 10 %, flux sans risque, pas d’impôts."),
    parts: [
      { q: ["a. Without development: value of equity and debt today?", "a. Sans aménagement : valeur des actions et de la dette aujourd’hui ?"], a: `${F("Equity", "max(10 − 15, 0) = 0 → <b>$0</b>")}${F("Debt", "10 / 1.10 = <b>$9.09m</b>")}` },
      { q: ["b. NPV of developing the land?", "b. VAN de l’aménagement ?"], a: F("NPV", "−20 + 35 / 1.10 = <b>$11.82m</b>") },
      { q: ["c. If equity holders put in $20m to develop: value of equity and debt?", "c. Si les actionnaires apportent 20 M$ : valeur des actions et de la dette ?"], a: `${F("Equity", "(35 − 15) / 1.10 = <b>$18.18m</b>")}${F("Debt", "15 / 1.10 = <b>$13.64m</b>")}` },
      { q: ["d. Will equity holders provide the $20m?", "d. Les actionnaires apporteront-ils les 20 M$ ?"], a: P("No: they would pay $20m for equity worth $18.18m. Although NPV > 0, $4.55m of the value goes to debt holders (9.09 → 13.64): debt overhang and underinvestment.", "Non : ils paieraient 20 M$ pour des actions valant 18,18 M$. Bien que la VAN soit positive, 4,55 M$ de valeur vont aux créanciers (9,09 → 13,64) : surendettement et sous-investissement.") }
    ] },
  { id: "16.5", ch: "ch16", t: ["Zymase: strategy choice and agency costs", "Zymase : choix de stratégie et coûts d’agence"],
    stmt: `${P("Zymase must choose a research strategy (diversifiable risk):", "Zymase doit choisir une stratégie de recherche (risque diversifiable) :")}${TBL(["Strategy", "Probability", "Payoff ($m)"], [["A", "100%", "75"], ["B", "50% / 50%", "140 / 0"], ["C", "10% / 90%", "300 / 40"]])}`,
    parts: [
      { q: ["a. Which strategy has the highest expected payoff?", "a. Quelle stratégie a le gain espéré le plus élevé ?"], a: F("Expected", "A = 75 · B = 70 · C = 0.1×300 + 0.9×40 = 66 → <b>A</b>") },
      { q: ["b. With $40m of debt, which is best for equity holders?", "b. Avec 40 M$ de dette, laquelle est la meilleure pour les actionnaires ?"], a: F("Equity", "A = 35 · B = 0.5 × 100 = 50 · C = 0.1 × 260 = 26 → <b>B</b>") },
      { q: ["c. With $110m of debt?", "c. Avec 110 M$ de dette ?"], a: F("Equity", "A = 0 · B = 0.5 × 30 = 15 · C = 0.1 × 190 = 19 → <b>C</b>") },
      { q: ["d. Expected agency cost with $40m and with $110m of debt?", "d. Coût d’agence espéré avec 40 M$ et 110 M$ de dette ?"], a: `${F("$40m", "75 − 70 = <b>$5m</b>")}${F("$110m", "75 − 66 = <b>$9m</b>")}${P("The more debt, the riskier the strategy chosen by equity holders, and the larger the value destroyed.", "Plus il y a de dette, plus la stratégie choisie par les actionnaires est risquée, et plus la valeur détruite est grande.")}` }
    ] },
  { id: "16.6", ch: "ch16", t: ["Empire Industries: benefits of debt", "Empire Industries : avantages de la dette"],
    stmt: P("Empire forecasts EBIT of $1000k, no interest, taxes of $350k (35%) and net income of $650k. About $200k is needed for positive-NPV investments; managers waste 10% of net income on perks and pet projects; the rest is paid out through dividends and repurchases.", "Empire prévoit un EBIT de 1 000 k$, pas d’intérêts, 350 k$ d’impôt (35 %) et 650 k$ de résultat net. Environ 200 k$ servent à des investissements à VAN positive ; les dirigeants gaspillent 10 % du résultat net ; le reste est distribué."),
    parts: [
      { q: ["a. What are the two benefits of debt financing for Empire?", "a. Quels sont les deux avantages de la dette pour Empire ?"], a: P("The interest tax shield, and the agency benefit of debt: interest payments reduce the cash that managers can waste.", "L’économie d’impôt sur les intérêts, et le bénéfice d’agence de la dette : les intérêts réduisent le cash que les dirigeants peuvent gaspiller.") },
      { q: ["b. By how much does each $1 of interest reduce dividends and repurchases?", "b. De combien chaque 1 $ d’intérêts réduit-il dividendes et rachats ?"], a: F("Payout", "Payout = 0.9 × NI − 200 ; ΔNI = −(1 − 0.35) = −0.65 → Δpayout = 0.9 × (−0.65) = <b>−$0.585</b>") },
      { q: ["c. Increase in total funds paid to investors for each $1 of interest?", "c. Hausse des fonds totaux versés aux investisseurs pour 1 $ d’intérêts ?"], a: F("Total", "+1 (interest) − 0.585 = <b>+$0.415</b> = 0.35 tax shield + 0.065 less waste") }
    ] },
  { id: "16.7", ch: "ch16", t: ["Ralston: debt as a discipline", "Ralston : la dette comme discipline"],
    stmt: `${P("Ralston’s assets will be worth (in $m) with these probabilities:", "Les actifs de Ralston vaudront (en M$) avec ces probabilités :")}${TBL(["Probability", "1%", "6%", "24%", "38%", "24%", "6%", "1%"], [["Value", "70", "80", "90", "100", "110", "120", "130"]])}${P("The CEO is considering a decision that benefits her personally but reduces asset value by $10m in every state; she will go ahead unless it substantially increases the risk of bankruptcy.", "La PDG envisage une décision qui l’avantage mais réduit la valeur des actifs de 10 M$ dans chaque état ; elle la prendra sauf si elle augmente nettement le risque de faillite.")}`,
    parts: [
      { q: ["a. With $75m of debt, by how much does the decision increase the probability of bankruptcy?", "a. Avec 75 M$ de dette, de combien la décision augmente-t-elle la probabilité de faillite ?"], a: F("Bankruptcy if V < 75", "before: {70} = 1% · after: {60, 70} = 1% + 6% = 7% → <b>+6 points</b>") },
      { q: ["b. What level of debt gives the CEO the biggest incentive not to go ahead?", "b. Quel niveau de dette dissuade le plus la PDG ?"], a: P("Debt just above $90m (up to $100m): the $100m state (38% probability) then falls below the debt after the decision, so the probability of bankruptcy jumps by 38 points.", "Une dette juste au-dessus de 90 M$ (jusqu’à 100 M$) : l’état à 100 M$ (38 %) passe alors sous la dette après la décision, et la probabilité de faillite bondit de 38 points.") }
    ] }
);
