"use strict";
/* Econometrics — exercices générés. Ajoute ici les générateurs : Object.assign(GEN, { nom() { return { title, html, kind, answer, unit, sol }; } }).
   Outils disponibles (engine/helpers.js) : fmtN, fmt0, pctS, rndf, rint, pick, rnd2, dl, dm, S2, tab, F, T. */

/* Loi normale centrée réduite : Φ(z) (approximation d’Abramowitz-Stegun, erreur < 1e-7). */
const PHI = z => {
  const t = 1 / (1 + 0.2316419 * Math.abs(z)), d = 0.3989422804014327 * Math.exp(-z * z / 2);
  const p = d * t * (0.31938153 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return z >= 0 ? 1 - p : p;
};
const f2 = x => fmtN(x, 2), f3 = x => fmtN(x, 3), f4 = x => fmtN(x, 4);
const sg = x => (x < 0 ? "− " + f2(-x) : "+ " + f2(x));   // « + 1.23 » / « − 1.23 » dans une équation
const CRIT = { 90: 1.645, 95: 1.96, 99: 2.58 };

Object.assign(GEN, {
  /* ——— Chapitres 1-3 ——— */
  diffmeans() {
    const ys = rnd2(rndf(650, 665), 1), yl = rnd2(ys - rndf(2, 10), 1), ss = rnd2(rndf(16, 21), 1), sl = rnd2(rndf(16, 21), 1), ns = rint(150, 260), nl = rint(150, 260);
    const se = Math.sqrt(ss * ss / ns + sl * sl / nl), t = (ys - yl) / se;
    return {
      title: ["Difference in means: t-statistic", "Différence de moyennes : statistique t"],
      html: S2("Small classes (STR < 20): mean score " + f2(ys) + ", s = " + f2(ss) + ", n = " + ns + ". Large classes (STR ≥ 20): mean " + f2(yl) + ", s = " + f2(sl) + ", n = " + nl + ". Compute the t-statistic for H₀: μ_s − μ_l = 0.", "Petites classes (STR < 20) : moyenne " + f2(ys) + ", s = " + f2(ss) + ", n = " + ns + ". Grandes classes (STR ≥ 20) : moyenne " + f2(yl) + ", s = " + f2(sl) + ", n = " + nl + ". Calculez la statistique t de H₀ : μ_s − μ_l = 0."),
      kind: "num", answer: t, unit: "",
      sol: F("t", `SE = √(${f2(ss)}²/${ns} + ${f2(sl)}²/${nl}) = ${f3(se)} ; t = (${f2(ys)} − ${f2(yl)}) / ${f3(se)} = <b>${f2(t)}</b>`, [Math.abs(t) > 1.96 ? "|t| > 1.96: reject equality of means at 5%." : "|t| ≤ 1.96: do not reject at 5%.", Math.abs(t) > 1.96 ? "|t| > 1,96 : on rejette l’égalité des moyennes à 5 %." : "|t| ≤ 1,96 : pas de rejet à 5 %."])
    };
  },
  samplemean() {
    const ybar = rnd2(rndf(15, 40), 2), s = rnd2(rndf(4, 15), 2), n = pick([64, 100, 144, 225, 400]), lv = pick([90, 95, 99]);
    const se = s / Math.sqrt(n), up = ybar + CRIT[lv] * se;
    return {
      title: ["Confidence interval for a mean", "Intervalle de confiance d’une moyenne"],
      html: S2(`Hourly earnings: Ȳ = ${f2(ybar)}, s_Y = ${f2(s)}, n = ${n}. Give the upper bound of the ${lv}% confidence interval for μ_Y.`, `Salaires horaires : Ȳ = ${f2(ybar)}, s_Y = ${f2(s)}, n = ${n}. Donnez la borne supérieure de l’IC à ${lv} % pour μ_Y.`),
      kind: "num", answer: up, unit: "",
      sol: F(`${lv}% CI`, `SE(Ȳ) = s_Y/√n = ${f2(s)}/${Math.sqrt(n)} = ${f4(se)} ; Ȳ ± ${CRIT[lv]} × SE = ${f2(ybar)} ± ${f3(CRIT[lv] * se)} → upper bound <b>${f3(up)}</b>`, ["By the CLT, Ȳ is approximately N(μ_Y, σ²_Y/n).", "Par le TCL, Ȳ suit approximativement N(μ_Y, σ²_Y/n)."])
    };
  },
  corrcalc() {
    const sx = rnd2(rndf(1, 6), 2), sy = rnd2(rndf(5, 25), 2), r = rnd2(rndf(-0.9, 0.9), 2), cov = rnd2(r * sx * sy, 3), corr = cov / (sx * sy);
    return {
      title: ["Correlation from a covariance", "Corrélation à partir d’une covariance"],
      html: S2(`cov(X, Y) = ${f3(cov)}, σ_X = ${f2(sx)}, σ_Y = ${f2(sy)}. What is corr(X, Y)?`, `cov(X, Y) = ${f3(cov)}, σ_X = ${f2(sx)}, σ_Y = ${f2(sy)}. Que vaut corr(X, Y) ?`),
      kind: "num", answer: corr, unit: "",
      sol: F("corr", `σ_XY / (σ_X σ_Y) = ${f3(cov)} / (${f2(sx)} × ${f2(sy)}) = <b>${f3(corr)}</b>`, ["The correlation is unit-free and lies between −1 and 1.", "La corrélation est sans unité et comprise entre −1 et 1."])
    };
  },

  /* ——— Chapitre 4 ——— */
  olsest() {
    const xb = rnd2(rndf(17, 23), 2), yb = rnd2(rndf(640, 670), 2), s2x = rnd2(rndf(2.5, 5), 2), b1 = rndf(-3, -1), sxy = rnd2(b1 * s2x, 3);
    const b1h = sxy / s2x, b0h = yb - b1h * xb;
    return {
      title: ["OLS estimates", "Estimations MCO"],
      html: S2(`Sample: X̄ = ${f2(xb)}, Ȳ = ${f2(yb)}, s²_X = ${f2(s2x)}, s_XY = ${f3(sxy)}. Compute the OLS intercept β̂₀.`, `Échantillon : X̄ = ${f2(xb)}, Ȳ = ${f2(yb)}, s²_X = ${f2(s2x)}, s_XY = ${f3(sxy)}. Calculez la constante MCO β̂₀.`),
      kind: "num", answer: b0h, unit: "",
      sol: F("OLS", `β̂₁ = s_XY / s²_X = ${f3(sxy)} / ${f2(s2x)} = ${f3(b1h)} ; β̂₀ = Ȳ − β̂₁X̄ = ${f2(yb)} − (${f3(b1h)}) × ${f2(xb)} = <b>${f2(b0h)}</b>`, ["The OLS line passes through (X̄, Ȳ).", "La droite MCO passe par (X̄, Ȳ)."])
    };
  },
  olspredict() {
    const b0 = rnd2(rndf(680, 720), 1), b1 = rnd2(rndf(-3, -1.5), 2), x = rnd2(rndf(15, 25), 1), yhat = b0 + b1 * x, y = rnd2(yhat + rndf(-20, 20), 1), res = y - yhat;
    return {
      title: ["Predicted value and residual", "Valeur prédite et résidu"],
      html: S2(`TestScore^ = ${f2(b0)} ${sg(b1)} × STR. A district has STR = ${f2(x)} and an actual score of ${f2(y)}. What is its residual?`, `TestScore^ = ${f2(b0)} ${sg(b1)} × STR. Un district a STR = ${f2(x)} et un résultat observé de ${f2(y)}. Quel est son résidu ?`),
      kind: "num", answer: res, unit: "",
      sol: F("û", `Ŷ = ${f2(b0)} ${sg(b1)} × ${f2(x)} = ${f2(yhat)} ; û = Y − Ŷ = ${f2(y)} − ${f2(yhat)} = <b>${f2(res)}</b>`, ["Residual = actual − predicted.", "Résidu = observé − prédit."])
    };
  },
  r2ser() {
    const n = rint(50, 500), tss = rint(80000, 200000), r2 = rndf(0.03, 0.6), ssr = Math.round(tss * (1 - r2)), ser = Math.sqrt(ssr / (n - 2)), R2 = 1 - ssr / tss;
    const ask = pick(["r2", "ser"]);
    return {
      title: ["R² and SER", "R² et SER"],
      html: S2(`n = ${n}, TSS = ${fmt0(tss)}, SSR = ${fmt0(ssr)}. Compute the ${ask === "r2" ? "R²" : "standard error of the regression (SER)"}.`, `n = ${n}, TSS = ${fmt0(tss)}, SSR = ${fmt0(ssr)}. Calculez ${ask === "r2" ? "le R²" : "l’erreur type de la régression (SER)"}.`),
      kind: "num", answer: ask === "r2" ? R2 : ser, unit: "",
      sol: ask === "r2" ? F("R²", `1 − SSR/TSS = 1 − ${fmt0(ssr)}/${fmt0(tss)} = <b>${f4(R2)}</b>`) : F("SER", `√(SSR/(n − 2)) = √(${fmt0(ssr)}/${n - 2}) = <b>${f3(ser)}</b>`, ["Divide by n − 2: two coefficients are estimated.", "On divise par n − 2 : deux coefficients sont estimés."])
    };
  },

  /* ——— Chapitre 5 ——— */
  ttest() {
    const se = rnd2(rndf(0.2, 2.5), 2), b = rnd2(rndf(-3, 3), 2), h0 = pick([0, 0, rnd2(b + rndf(-2, 2) * se, 1)]), t = (b - h0) / se, p = 2 * PHI(-Math.abs(t));
    return {
      title: ["t-statistic and p-value", "Statistique t et p-value"],
      html: S2(`β̂₁ = ${f2(b)}, SE(β̂₁) = ${f2(se)}. Compute the two-sided p-value for H₀: β₁ = ${f2(h0)}.`, `β̂₁ = ${f2(b)}, SE(β̂₁) = ${f2(se)}. Calculez la p-value bilatérale de H₀ : β₁ = ${f2(h0)}.`),
      kind: "num", answer: p, unit: "",
      sol: F("p", `t = (${f2(b)} − ${f2(h0)}) / ${f2(se)} = ${f3(t)} ; p = 2Φ(−|t|) = <b>${f4(p)}</b>`, [p < 0.05 ? "p < 5%: reject H₀ at the 5% level." : "p ≥ 5%: do not reject H₀ at the 5% level.", p < 0.05 ? "p < 5 % : on rejette H₀ à 5 %." : "p ≥ 5 % : pas de rejet à 5 %."])
    };
  },
  confint() {
    const se = rnd2(rndf(0.2, 3), 2), b = rnd2(rndf(-5, 5), 2), lv = pick([90, 95, 99]), side = pick(["lower", "upper"]), c = CRIT[lv];
    const v = side === "lower" ? b - c * se : b + c * se;
    return {
      title: ["Confidence interval for β₁", "Intervalle de confiance pour β₁"],
      html: S2(`β̂₁ = ${f2(b)}, SE(β̂₁) = ${f2(se)}. Give the ${side} bound of the ${lv}% confidence interval for β₁.`, `β̂₁ = ${f2(b)}, SE(β̂₁) = ${f2(se)}. Donnez la borne ${side === "lower" ? "inférieure" : "supérieure"} de l’IC à ${lv} % pour β₁.`),
      kind: "num", answer: v, unit: "",
      sol: F(`${lv}% CI`, `β̂₁ ± ${c} × SE = ${f2(b)} ± ${f3(c * se)} = (${f3(b - c * se)}, ${f3(b + c * se)}) → <b>${f3(v)}</b>`, ["The CI is the set of values not rejected by a two-sided test at the matching level.", "L’IC est l’ensemble des valeurs non rejetées par un test bilatéral au seuil correspondant."])
    };
  },
  dummyreg() {
    const b0 = rnd2(rndf(9, 20), 2), b1 = rnd2(rndf(0.5, 4), 2), se = rnd2(rndf(0.15, 0.8), 2), lo = b1 - 1.96 * se;
    return {
      title: ["Binary regressor", "Régresseur binaire"],
      html: S2(`Wage^ = ${f2(b0)} + ${f2(b1)} × Male, SE(β̂₁) = ${f2(se)}. Give the lower bound of the 95% confidence interval for the gender gap (in $ per hour).`, `Wage^ = ${f2(b0)} + ${f2(b1)} × Male, SE(β̂₁) = ${f2(se)}. Donnez la borne inférieure de l’IC à 95 % de l’écart hommes-femmes (en $ de l’heure).`),
      kind: "num", answer: lo, unit: "$",
      sol: F("95% CI", `β̂₁ − 1.96 × SE = ${f2(b1)} − 1.96 × ${f2(se)} = <b>${f3(lo)}</b>`, [`β₀ = ${f2(b0)} is the mean wage of women, β₀ + β₁ = ${f2(b0 + b1)} that of men; β₁ is the difference in group means.`, `β₀ = ${f2(b0)} est le salaire moyen des femmes, β₀ + β₁ = ${f2(b0 + b1)} celui des hommes ; β₁ est la différence des moyennes.`])
    };
  },

  /* ——— Chapitre 6 ——— */
  ovbsign() {
    const sc = pick([
      { x: ["class size (STR)", "la taille des classes (STR)"], y: ["test scores", "les résultats"], z: ["the share of English learners", "la part d’élèves allophones"], zy: -1, zx: 1 },
      { x: ["years of education", "les années d’études"], y: ["earnings", "le salaire"], z: ["ability", "les aptitudes"], zy: 1, zx: 1 },
      { x: ["police per capita", "les policiers par habitant"], y: ["the crime rate", "le taux de criminalité"], z: ["the fraction of young males", "la part de jeunes hommes"], zy: 1, zx: 1 },
      { x: ["weeks of job training", "les semaines de formation"], y: ["hourly wage", "le salaire horaire"], z: ["years of formal education", "les années d’études"], zy: 1, zx: 1 },
      { x: ["hours of sleep", "les heures de sommeil"], y: ["the death rate", "le taux de mortalité"], z: ["chronic illness", "les maladies chroniques"], zy: 1, zx: pick([1, -1]) },
      { x: ["fertilizer per acre", "l’engrais par hectare"], y: ["crop yield", "le rendement"], z: ["soil quality", "la qualité du sol"], zy: 1, zx: pick([-1, 0]) }
    ]);
    const prod = sc.zy * sc.zx, ans = prod > 0 ? 0 : prod < 0 ? 1 : 2;
    const rel = v => (v > 0 ? ["positively", "positivement"] : v < 0 ? ["negatively", "négativement"] : ["not", "pas"]);
    return {
      title: ["Direction of omitted variable bias", "Sens du biais de variable omise"],
      html: S2(`You regress ${sc.y[0]} on ${sc.x[0]} only. The omitted variable, ${sc.z[0]}, ${sc.zy > 0 ? "raises" : "lowers"} ${sc.y[0]} and is ${rel(sc.zx)[0]} correlated with ${sc.x[0]}. What is the direction of the bias of β̂₁?`, `On régresse ${sc.y[1]} sur ${sc.x[1]} seul. La variable omise, ${sc.z[1]}, ${sc.zy > 0 ? "augmente" : "diminue"} ${sc.y[1]} et est ${rel(sc.zx)[1]} corrélée avec ${sc.x[1]}. Quel est le sens du biais de β̂₁ ?`),
      kind: "choice", choices: [["Upward: β̂₁ > β₁", "Vers le haut : β̂₁ > β₁"], ["Downward: β̂₁ < β₁", "Vers le bas : β̂₁ < β₁"], ["No omitted variable bias", "Pas de biais de variable omise"]], answer: ans,
      sol: F("Bias", `β̂₁ →<sup>p</sup> β₁ + (σ<sub>u</sub>/σ<sub>X</sub>)ρ<sub>Xu</sub> ; sign(ρ<sub>Xu</sub>) = sign(effect of Z on Y) × sign(corr(X, Z)) = (${sc.zy > 0 ? "+" : "−"}) × (${sc.zx > 0 ? "+" : sc.zx < 0 ? "−" : "0"}) → <b>${["upward", "downward", "no bias"][ans]}</b>`, ["Both conditions are needed: Z determines Y and is correlated with X.", "Il faut les deux conditions : Z détermine Y et est corrélée avec X."])
    };
  },
  adjr2() {
    const n = rint(40, 600), k = rint(2, 8), r2 = rnd2(rndf(0.1, 0.9), 3), ask = pick(["adj", "r2"]);
    const adj = 1 - (n - 1) / (n - k - 1) * (1 - r2);
    return ask === "adj" ? {
      title: ["Adjusted R²", "R² ajusté"],
      html: S2(`A regression with n = ${n} observations and k = ${k} regressors has R² = ${f3(r2)}. Compute R̄².`, `Une régression avec n = ${n} observations et k = ${k} régresseurs a R² = ${f3(r2)}. Calculez R̄².`),
      kind: "num", answer: adj, unit: "",
      sol: F("R̄²", `1 − [(n − 1)/(n − k − 1)](1 − R²) = 1 − (${n - 1}/${n - k - 1}) × ${f3(1 - r2)} = <b>${f4(adj)}</b>`, ["Always below R²; the gap shrinks when n is large relative to k.", "Toujours inférieur au R² ; l’écart diminue quand n est grand devant k."])
    } : {
      title: ["R² from the adjusted R²", "R² à partir du R² ajusté"],
      html: S2(`A regression with n = ${n} and k = ${k} reports R̄² = ${f4(adj)}. Compute R².`, `Une régression avec n = ${n} et k = ${k} affiche R̄² = ${f4(adj)}. Calculez R².`),
      kind: "num", answer: r2, unit: "",
      sol: F("R²", `1 − [(n − k − 1)/(n − 1)](1 − R̄²) = 1 − (${n - k - 1}/${n - 1}) × ${f4(1 - adj)} = <b>${f3(r2)}</b>`)
    };
  },
  mrpredict() {
    const bBath = rnd2(rndf(15, 35), 1), bH = rnd2(rndf(0.1, 0.3), 3), bPoor = rnd2(rndf(-60, -20), 1), dB = pick([1, 1, 2]), dH = pick([0, 50, 80, 100, 150]), poor = pick([0, 0, 1]);
    const dP = bBath * dB + bH * dH + bPoor * poor;
    return {
      title: ["Multiple regression: predicted change", "Régression multiple : variation prédite"],
      html: S2(`Price^ (in $1000s) = 110 + 0.57 BDR + ${f2(bBath)} Bath + ${f3(bH)} Hsize + 0.005 Lsize + 0.1 Age ${sg(bPoor)} Poor. A homeowner adds ${dB} bathroom(s), which increases the house size by ${dH} square feet${poor ? ", and lets the house become “poor”" : ""}. Expected change in price, in $1000s?`, `Price^ (en milliers de $) = 110 + 0,57 BDR + ${f2(bBath)} Bath + ${f3(bH)} Hsize + 0,005 Lsize + 0,1 Age ${sg(bPoor)} Poor. Un propriétaire ajoute ${dB} salle(s) de bains, ce qui augmente la surface de ${dH} pieds carrés${poor ? ", et laisse la maison devenir « en mauvais état »" : ""}. Variation de prix attendue, en milliers de $ ?`),
      kind: "num", answer: dP, unit: "k$",
      sol: F("ΔPrice", `${f2(bBath)} × ${dB} + ${f3(bH)} × ${dH}${poor ? ` ${sg(bPoor)} × 1` : ""} = <b>${f2(dP)}</b> thousand dollars`, ["Each coefficient is the effect of its regressor holding the others constant: add up the changes.", "Chaque coefficient est l’effet de son régresseur, les autres constants : on additionne les variations."])
    };
  }
});

Object.assign(GEN, {
  /* ——— Chapitre 7 ——— */
  fstat2() {
    const t1 = rnd2(rndf(-3, 3), 2), t2 = rnd2(rndf(-3, 3), 2), r = pick([0, 0, rnd2(rndf(-0.6, 0.6), 2)]);
    const Fv = 0.5 * (t1 * t1 + t2 * t2 - 2 * r * t1 * t2) / (1 - r * r);
    return {
      title: ["F-statistic for two restrictions", "Statistique F pour deux restrictions"],
      html: S2(`Testing H₀: β₁ = 0 and β₂ = 0, you obtain t₁ = ${f2(t1)}, t₂ = ${f2(t2)} and ρ̂(t₁, t₂) = ${f2(r)}. Compute the F-statistic.`, `Pour tester H₀ : β₁ = 0 et β₂ = 0, on obtient t₁ = ${f2(t1)}, t₂ = ${f2(t2)} et ρ̂(t₁, t₂) = ${f2(r)}. Calculez la statistique F.`),
      kind: "num", answer: Fv, unit: "",
      sol: F("F", `½ × (${f2(t1)}² + ${f2(t2)}² − 2 × ${f2(r)} × ${f2(t1)} × ${f2(t2)}) / (1 − ${f2(r)}²) = <b>${f3(Fv)}</b>`, [Fv > 3 ? "F > 3.00 (5% critical value of χ²₂/2): reject the joint hypothesis." : "F ≤ 3.00 (5% critical value of χ²₂/2): do not reject.", Fv > 3 ? "F > 3,00 (valeur critique à 5 % de χ²₂/2) : on rejette l’hypothèse jointe." : "F ≤ 3,00 (valeur critique à 5 % de χ²₂/2) : pas de rejet."])
    };
  },
  mrsig() {
    const se = rnd2(rndf(0.01, 0.5), 3), t = pick([rndf(0.2, 1.5), rndf(1.7, 1.9), rndf(2.0, 2.5), rndf(2.7, 6)]) * pick([1, -1]), b = rnd2(t * se, 3), tt = b / se, a = Math.abs(tt);
    const ans = a > 2.58 ? 0 : a > 1.96 ? 1 : a > 1.645 ? 2 : 3;
    return {
      title: ["Significance of a coefficient", "Significativité d’un coefficient"],
      html: S2(`In a multiple regression (n = 420, robust SEs), a coefficient is estimated at ${f3(b)} with a standard error of ${f3(se)}. At which levels is it significantly different from zero (two-sided)?`, `Dans une régression multiple (n = 420, SE robustes), un coefficient vaut ${f3(b)} avec une erreur type de ${f3(se)}. À quels seuils est-il significativement différent de zéro (bilatéral) ?`),
      kind: "choice", choices: [["At 1% (and therefore 5% and 10%)", "À 1 % (donc aussi 5 % et 10 %)"], ["At 5% but not at 1%", "À 5 % mais pas à 1 %"], ["At 10% but not at 5%", "À 10 % mais pas à 5 %"], ["Not even at 10%", "Pas même à 10 %"]], answer: ans,
      sol: F("t", `${f3(b)} / ${f3(se)} = <b>${f2(tt)}</b> ; critical values 1.645 (10%), 1.96 (5%), 2.58 (1%)`)
    };
  },
  cidelta() {
    const b = rnd2(rndf(0.005, 0.03), 3), se = rnd2(b * rndf(0.08, 0.4), 3), dx = pick([5, 10, 15, 20]), side = pick(["lower", "upper"]);
    const v = dx * (side === "lower" ? b - 1.96 * se : b + 1.96 * se);
    return {
      title: ["Confidence interval for the effect of a change", "IC de l’effet d’une variation"],
      html: S2(`ln(earnings) is regressed on age and other controls: β̂_Age = ${f3(b)}, SE = ${f3(se)}. Give the ${side} bound of the 95% CI for the expected difference in ln(earnings) between two otherwise identical workers whose ages differ by ${dx} years.`, `ln(salaire) est régressé sur l’âge et d’autres contrôles : β̂_Age = ${f3(b)}, SE = ${f3(se)}. Donnez la borne ${side === "lower" ? "inférieure" : "supérieure"} de l’IC à 95 % de l’écart attendu de ln(salaire) entre deux travailleurs identiques dont l’âge diffère de ${dx} ans.`),
      kind: "num", answer: v, unit: "",
      sol: F("95% CI", `${dx} × (${f3(b)} ± 1.96 × ${f3(se)}) = [${f4(dx * (b - 1.96 * se))}, ${f4(dx * (b + 1.96 * se))}] → <b>${f4(v)}</b>`, ["Multiply both bounds of the CI for β by the change Δx; in log points ≈ percentage difference.", "On multiplie les deux bornes de l’IC de β par Δx ; en points de log ≈ écart en pourcentage."])
    };
  }
});

Object.assign(GEN, {
  /* ——— Chapitre 8 ——— */
  quadeffect() {
    const b1 = rnd2(rndf(2.5, 5), 2), b2 = rnd2(rndf(0.02, 0.06), 4), x0 = rint(5, 40), dx = pick([1, 2, 5, 10]);
    const d = b1 * dx - b2 * ((x0 + dx) ** 2 - x0 ** 2);
    return {
      title: ["Quadratic: predicted change", "Quadratique : variation prédite"],
      html: S2(`TestScore^ = 607.3 + ${f2(b1)} Income − ${f4(b2)} Income² (Income in $1000s per capita). Predicted change in TestScore when income rises from ${x0} to ${x0 + dx}?`, `TestScore^ = 607,3 + ${f2(b1)} Income − ${f4(b2)} Income² (Income en milliers de $ par habitant). Variation prédite de TestScore quand le revenu passe de ${x0} à ${x0 + dx} ?`),
      kind: "num", answer: d, unit: "",
      sol: F("ΔŶ", `${f2(b1)} × ${dx} − ${f4(b2)} × (${x0 + dx}² − ${x0}²) = ${f3(b1 * dx)} − ${f4(b2)} × ${(x0 + dx) ** 2 - x0 ** 2} = <b>${f3(d)}</b>`, ["Key Concept 8.1: difference of predicted values; the constant cancels out.", "Concept clé 8.1 : différence des valeurs prédites ; la constante s’annule."])
    };
  },
  logspec() {
    const kind = pick(["linlog", "loglin", "loglog"]), b = kind === "linlog" ? rnd2(rndf(10, 60), 2) : kind === "loglin" ? rnd2(rndf(0.005, 0.12), 3) : rnd2(rndf(-1.6, 1.2), 2), dx = kind === "loglin" ? pick([1, 2, 3, 5]) : pick([1, 2, 5, 10]);
    const eq = { linlog: `Y = β₀ + ${f2(b)} ln(X)`, loglin: `ln(Y) = β₀ + ${f3(b)} X`, loglog: `ln(Y) = β₀ ${sg(b)} ln(X)` }[kind];
    const ans = kind === "linlog" ? 0.01 * b * dx : kind === "loglin" ? 100 * b * dx : b * dx;
    const what = kind === "linlog" ? [`X increases by ${dx}%. Predicted change in Y (in units of Y)?`, `X augmente de ${dx} %. Variation prédite de Y (en unités de Y) ?`] : kind === "loglin" ? [`X increases by ${dx} unit(s). Approximate predicted percentage change in Y?`, `X augmente de ${dx} unité(s). Variation prédite approximative de Y en % ?`] : [`X increases by ${dx}%. Approximate predicted percentage change in Y?`, `X augmente de ${dx} %. Variation prédite approximative de Y en % ?`];
    return {
      title: ["Interpreting a log specification", "Interpréter une spécification logarithmique"],
      html: S2(`Estimated model: ${eq}. ${what[0]}`, `Modèle estimé : ${eq}. ${what[1]}`),
      kind: "num", answer: ans, unit: kind === "linlog" ? "" : "%",
      sol: F({ linlog: "linear-log", loglin: "log-linear", loglog: "log-log" }[kind], kind === "linlog" ? `0.01 × ${f2(b)} × ${dx} = <b>${f3(ans)}</b> units` : kind === "loglin" ? `100 × ${f3(b)} × ${dx} = <b>${f2(ans)}%</b>` : `${f2(b)} × ${dx} = <b>${f2(ans)}%</b> (elasticity ${f2(b)})`, ["Uses ln(x + Δx) − ln(x) ≅ Δx/x, accurate for small changes.", "Repose sur ln(x + Δx) − ln(x) ≅ Δx/x, précis pour de petites variations."])
    };
  },
  interacteff() {
    const type = pick(["bc", "cc", "bb"]);
    if (type === "bc") {
      const b2 = rnd2(rndf(-1.5, -0.5), 2), b3 = rnd2(rndf(-2, 0.5), 2), b1 = rnd2(rndf(-10, 10), 1), dx = pick([-2, -1, 1, 2, 3]);
      const d = (b2 + b3) * dx;
      return {
        title: ["Binary × continuous interaction", "Interaction binaire × continue"],
        html: S2(`TestScore^ = 682.2 ${sg(b2)} STR ${sg(b1)} HiEL ${sg(b3)} (STR × HiEL). In a district with HiEL = 1, STR changes by ${dx}. Predicted change in TestScore?`, `TestScore^ = 682,2 ${sg(b2)} STR ${sg(b1)} HiEL ${sg(b3)} (STR × HiEL). Dans un district avec HiEL = 1, STR varie de ${dx}. Variation prédite de TestScore ?`),
        kind: "num", answer: d, unit: "",
        sol: F("ΔŶ", `(β₂ + β₃ × 1) × ΔSTR = (${f2(b2)} ${sg(b3)}) × ${dx} = <b>${f3(d)}</b>`, ["ΔY/ΔX = β₂ + β₃D: the HiEL = 1 line has slope β₂ + β₃; β₁ only shifts the intercept.", "ΔY/ΔX = β₂ + β₃D : la droite HiEL = 1 a pour pente β₂ + β₃ ; β₁ ne déplace que la constante."])
      };
    }
    if (type === "cc") {
      const b1 = rnd2(rndf(-1.5, -0.5), 2), b3 = rnd2(rndf(-0.02, 0.02), 4), x2 = rint(0, 60), dx = pick([-2, -1, 1, 2]);
      const d = (b1 + b3 * x2) * dx;
      return {
        title: ["Continuous × continuous interaction", "Interaction continue × continue"],
        html: S2(`TestScore^ = 686.3 ${sg(b1)} STR − 0.67 PctEL ${b3 < 0 ? "− " + f4(-b3) : "+ " + f4(b3)} (STR × PctEL). With PctEL = ${x2}, STR changes by ${dx}. Predicted change in TestScore?`, `TestScore^ = 686,3 ${sg(b1)} STR − 0,67 PctEL ${b3 < 0 ? "− " + f4(-b3) : "+ " + f4(b3)} (STR × PctEL). Avec PctEL = ${x2}, STR varie de ${dx}. Variation prédite de TestScore ?`),
        kind: "num", answer: d, unit: "",
        sol: F("ΔŶ", `(β₁ + β₃ × PctEL) × ΔSTR = (${f2(b1)} + ${f4(b3)} × ${x2}) × ${dx} = <b>${f3(d)}</b>`, ["ΔY/ΔX₁ = β₁ + β₃X₂.", "ΔY/ΔX₁ = β₁ + β₃X₂."])
      };
    }
    const b0 = rnd2(rndf(650, 670), 1), b1 = rnd2(rndf(-25, -10), 1), b2 = rnd2(rndf(-4, 0), 1), b3 = rnd2(rndf(-6, 2), 1), d1 = pick([0, 1]), d2 = pick([0, 1]);
    const m = b0 + b1 * d1 + b2 * d2 + b3 * d1 * d2;
    return {
      title: ["Binary × binary interaction: cell mean", "Interaction binaire × binaire : moyenne de cellule"],
      html: S2(`TestScore^ = ${f2(b0)} ${sg(b1)} HiEL ${sg(b2)} HiSTR ${sg(b3)} (HiSTR × HiEL). Predicted mean score for districts with HiEL = ${d1} and HiSTR = ${d2}?`, `TestScore^ = ${f2(b0)} ${sg(b1)} HiEL ${sg(b2)} HiSTR ${sg(b3)} (HiSTR × HiEL). Résultat moyen prédit pour les districts avec HiEL = ${d1} et HiSTR = ${d2} ?`),
      kind: "num", answer: m, unit: "",
      sol: F("Ŷ", `${f2(b0)} ${sg(b1)} × ${d1} ${sg(b2)} × ${d2} ${sg(b3)} × ${d1 * d2} = <b>${f2(m)}</b>`, ["With a full set of interactions, the four coefficients reproduce the four cell means.", "Avec l’interaction, les quatre coefficients reproduisent les quatre moyennes de cellules."])
    };
  }
});

Object.assign(GEN, {
  /* ——— Chapitre 9 ——— */
  threatid() {
    const TH = [["Omitted variable bias", "Biais de variable omise"], ["Wrong functional form", "Forme fonctionnelle erronée"], ["Errors-in-variables bias", "Biais d’erreurs sur les variables"], ["Sample selection bias", "Biais de sélection de l’échantillon"], ["Simultaneous causality bias", "Biais de causalité simultanée"], ["A threat to external validity only", "Une menace à la seule validité externe"]];
    const sc = pick([
      [4, "Cities with high crime rates hire more police, and police reduce crime. You regress crime on police per capita.", "Les villes à forte criminalité embauchent plus de policiers, et la police réduit la criminalité. On régresse la criminalité sur les policiers par habitant."],
      [3, "To compare managed funds with the S&P 500, you use the funds still open today and their returns over the last 10 years.", "Pour comparer les fonds gérés au S&P 500, on prend les fonds encore ouverts aujourd’hui et leurs rendements sur 10 ans."],
      [3, "Earnings of employed women are regressed on their number of children; women not working are not in the data.", "Le salaire des femmes actives est régressé sur le nombre d’enfants ; les femmes inactives ne sont pas dans les données."],
      [2, "The regressor is last year’s income as recalled by survey respondents.", "Le régresseur est le revenu de l’an dernier tel que s’en souviennent les enquêtés."],
      [2, "Hours of drinking and driving are self-reported in a survey and used as a regressor.", "Les heures de conduite après avoir bu sont déclarées dans une enquête et utilisées comme régresseur."],
      [0, "Wages are regressed on years of schooling without any measure of ability.", "Les salaires sont régressés sur les années d’études sans aucune mesure des aptitudes."],
      [0, "Test scores are regressed on STR only; the share of English learners is excluded.", "Les résultats sont régressés sur STR seul ; la part d’élèves allophones est exclue."],
      [1, "Test scores are regressed linearly on district income although the effect of income declines as income rises.", "Les résultats sont régressés linéairement sur le revenu du district alors que l’effet du revenu décroît avec le revenu."],
      [1, "The effect of STR depends on the share of English learners, but no interaction term is included.", "L’effet de STR dépend de la part d’allophones, mais aucune interaction n’est incluse."],
      [4, "Districts with poor test scores receive extra teachers through a political process; you regress scores on STR.", "Les districts aux mauvais résultats reçoivent des enseignants via un processus politique ; on régresse les résultats sur STR."],
      [5, "A careful class size study for California is used to set class sizes in Mexico.", "Une étude soignée sur la taille des classes en Californie sert à fixer la taille des classes au Mexique."],
      [3, "Mean height of male students is estimated by measuring students entering the basketball locker room.", "On estime la taille moyenne des étudiants en mesurant ceux qui entrent dans le vestiaire de basket."]
    ]);
    return {
      title: ["Which threat?", "Quelle menace ?"],
      html: S2(sc[1] + " What is the main threat?", sc[2] + " Quelle est la principale menace ?"),
      kind: "choice", choices: TH, answer: sc[0],
      sol: F("Answer", `<b>${TH[sc[0]][0]}</b>`, [["Omitted factor that determines Y and is correlated with X: E(u|X) ≠ 0.", "Wrong specification of f(X): include logs, polynomials or interactions.", "The regressor is mis-measured, so it is correlated with the error term.", "Data availability depends on Y (or u).", "Y also causes X: feedback makes corr(X, u) ≠ 0.", "Different population or setting: generalization is the issue."][sc[0]], ["Facteur omis qui détermine Y et est corrélé avec X : E(u|X) ≠ 0.", "Mauvaise spécification de f(X) : ajouter logs, polynômes ou interactions.", "Le régresseur est mal mesuré, donc corrélé avec l’erreur.", "La disponibilité des données dépend de Y (ou u).", "Y cause aussi X : la rétroaction rend corr(X, u) ≠ 0.", "Population ou cadre différents : c’est la généralisation qui pose problème."][sc[0]]])
    };
  },
  attenuation() {
    const vx = rnd2(rndf(1, 10), 1), vw = rnd2(rndf(0.2, 6), 1), b = rnd2(rndf(-3, 3), 2) || 1.5, plim = vx / (vx + vw) * b;
    return {
      title: ["Measurement error: attenuation (textbook)", "Erreur de mesure : atténuation (manuel)"],
      html: S2(`Y = β₀ + β₁X + u with β₁ = ${f2(b)}. You observe X̃ = X + w, where w is pure noise independent of X and u. var(X) = ${f2(vx)}, var(w) = ${f2(vw)}. What is the probability limit of the OLS slope of Y on X̃?`, `Y = β₀ + β₁X + u avec β₁ = ${f2(b)}. On observe X̃ = X + w, où w est un bruit pur indépendant de X et u. var(X) = ${f2(vx)}, var(w) = ${f2(vw)}. Quelle est la limite en probabilité de la pente MCO de Y sur X̃ ?`),
      kind: "num", answer: plim, unit: "",
      sol: F("plim β̂₁", `[σ²_X / (σ²_X + σ²_w)] β₁ = [${f2(vx)} / ${f2(vx + vw)}] × ${f2(b)} = <b>${f3(plim)}</b>`, ["Biased toward zero (attenuation); the slides show why cov(X̃, X − X̃) ≠ 0 creates the bias. Formula from the textbook (off slides).", "Biais vers zéro (atténuation) ; les slides montrent pourquoi cov(X̃, X − X̃) ≠ 0 crée le biais. Formule du manuel (hors slides)."])
    };
  }
});

Object.assign(GEN, {
  /* ——— Chapitre 10 ——— */
  livessaved() {
    const b = rnd2(rndf(-1.1, -0.3), 2), se = rnd2(rndf(0.15, 0.4), 2), pop = rnd2(rndf(1, 20), 2), dt = pick([0.5, 1, 1.5, 2]);
    const units = pop * 100, lives = -b * dt * units;
    return {
      title: ["Panel regression: lives saved by a tax", "Régression de panel : vies sauvées par une taxe"],
      html: S2(`State fixed effects regression: FatalityRate (deaths per 10,000) on BeerTax gives β̂ = ${f2(b)} (SE ${f2(se)}). A state with ${f2(pop)} million residents raises its beer tax by $${f2(dt)}. How many lives would be saved next year?`, `Régression à effets fixes État : FatalityRate (décès pour 10 000) sur BeerTax donne β̂ = ${f2(b)} (SE ${f2(se)}). Un État de ${f2(pop)} millions d’habitants augmente sa taxe de ${f2(dt)} $. Combien de vies seraient sauvées l’année suivante ?`),
      kind: "num", answer: lives, unit: "",
      sol: F("Lives", `population in units of 10,000 = ${f2(pop)} × 100 = ${fmtN(units, 0)} ; ΔFR = ${f2(dt)} × ${f2(b)} = ${f3(dt * b)} ; lives saved = ${f3(-dt * b)} × ${fmtN(units, 0)} = <b>${fmtN(lives, 0)}</b>`, [`95% CI: ${f2(dt)} × (${f2(-b)} ± 1.96 × ${f2(se)}) × ${fmtN(units, 0)} = [${fmtN(dt * (-b - 1.96 * se) * units, 0)}, ${fmtN(dt * (-b + 1.96 * se) * units, 0)}].`, `IC à 95 % : ${f2(dt)} × (${f2(-b)} ± 1,96 × ${f2(se)}) × ${fmtN(units, 0)} = [${fmtN(dt * (-b - 1.96 * se) * units, 0)} ; ${fmtN(dt * (-b + 1.96 * se) * units, 0)}].`])
    };
  },
  fecount() {
    const n = rint(10, 60), T = rint(3, 12), kind = pick(["entity", "time", "both"]);
    const ans = kind === "entity" ? n - 1 : kind === "time" ? T - 1 : n - 1 + T - 1;
    const lab = { entity: ["entity fixed effects", "des effets fixes individuels"], time: ["time fixed effects", "des effets fixes temporels"], both: ["both entity and time fixed effects", "des effets fixes individuels et temporels"] }[kind];
    return {
      title: ["Counting binary regressors", "Compter les indicatrices"],
      html: S2(`A balanced panel has n = ${n} entities observed over T = ${T} years (${n * T} observations). You estimate a regression with ${lab[0]} using binary regressors and an intercept. How many binary regressors do you include?`, `Un panel cylindré compte n = ${n} entités observées sur T = ${T} ans (${n * T} observations). On estime une régression avec ${lab[1]} par des indicatrices et une constante. Combien d’indicatrices inclut-on ?`),
      kind: "num", answer: ans, unit: "",
      sol: F("Count", kind === "entity" ? `n − 1 = <b>${ans}</b>` : kind === "time" ? `T − 1 = <b>${ans}</b>` : `(n − 1) + (T − 1) = ${n - 1} + ${T - 1} = <b>${ans}</b>`, ["One category of each set is omitted to avoid perfect multicollinearity with the intercept (dummy variable trap).", "On omet une catégorie de chaque ensemble pour éviter la colinéarité parfaite avec la constante (piège des indicatrices)."])
    };
  },
  fdpredict() {
    const a = rnd2(rndf(-0.15, 0.1), 3), b = rnd2(rndf(-1.5, -0.4), 2), x0 = rnd2(rndf(0.2, 1.5), 2), x1 = rnd2(x0 + rndf(-0.4, 0.8), 2), y0 = rnd2(rndf(1.5, 3), 2);
    const y1 = y0 + a + b * (x1 - x0);
    return {
      title: ["Changes regression: predicted fatality rate", "Régression en différences : taux prédit"],
      html: S2(`Changes regression (1982 → 1988): ΔFR^ = ${f3(a)} ${sg(b)} ΔBeerTax. A state had FR = ${f2(y0)} and BeerTax = $${f2(x0)} in 1982; in 1988 its beer tax is $${f2(x1)}. Predicted fatality rate in 1988?`, `Régression en différences (1982 → 1988) : ΔFR^ = ${f3(a)} ${sg(b)} ΔBeerTax. Un État avait FR = ${f2(y0)} et BeerTax = ${f2(x0)} $ en 1982 ; en 1988 sa taxe vaut ${f2(x1)} $. Taux de mortalité prédit en 1988 ?`),
      kind: "num", answer: y1, unit: "",
      sol: F("FR 1988", `${f2(y0)} + [${f3(a)} ${sg(b)} × (${f2(x1)} − ${f2(x0)})] = ${f2(y0)} + ${f3(a + b * (x1 - x0))} = <b>${f3(y1)}</b>`, ["The intercept is the mean change common to all states (a time effect); the slope uses only within-state changes.", "La constante est la variation moyenne commune (effet temporel) ; la pente n’utilise que les variations intra-État."])
    };
  }
});

Object.assign(GEN, {
  /* ——— Chapitre 11 ——— */
  probitprob() {
    const b0 = rnd2(rndf(-3, -1.5), 2), b1 = rnd2(rndf(1.5, 4), 2), b2 = rnd2(rndf(0.3, 0.9), 2), x = rnd2(pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.5]), 2), d = pick([0, 1]);
    const z = b0 + b1 * x + b2 * d, p = PHI(z);
    return {
      title: ["Probit: predicted probability", "Probit : probabilité prédite"],
      html: S2(`Pr(deny = 1)^ = Φ(${f2(b0)} + ${f2(b1)} P/I + ${f2(b2)} black). Predicted probability of denial for a ${d ? "black" : "white"} applicant with P/I = ${f2(x)}?`, `Pr(deny = 1)^ = Φ(${f2(b0)} + ${f2(b1)} P/I + ${f2(b2)} black). Probabilité prédite de refus pour un demandeur ${d ? "noir" : "blanc"} avec P/I = ${f2(x)} ?`),
      kind: "num", answer: p, unit: "",
      sol: F("Pr", `z = ${f2(b0)} + ${f2(b1)} × ${f2(x)} + ${f2(b2)} × ${d} = ${f3(z)} ; Φ(${f3(z)}) = <b>${f4(p)}</b>`, ["Compute the z-index first, then the area under the standard normal to the left of z.", "On calcule d’abord l’indice z, puis l’aire sous la normale à gauche de z."])
    };
  },
  logitprob() {
    const b0 = rnd2(rndf(-5, -2), 2), b1 = rnd2(rndf(2, 6), 2), x = rnd2(rndf(0.1, 0.8), 2), z = b0 + b1 * x, p = 1 / (1 + Math.exp(-z));
    return {
      title: ["Logit: predicted probability", "Logit : probabilité prédite"],
      html: S2(`Pr(Y = 1|X) = F(${f2(b0)} + ${f2(b1)} X), with F the logistic CDF. Predicted probability for X = ${f2(x)}?`, `Pr(Y = 1|X) = F(${f2(b0)} + ${f2(b1)} X), F étant la répartition logistique. Probabilité prédite pour X = ${f2(x)} ?`),
      kind: "num", answer: p, unit: "",
      sol: F("Pr", `z = ${f2(b0)} + ${f2(b1)} × ${f2(x)} = ${f3(z)} ; 1/(1 + e<sup>−(${f3(z)})</sup>) = <b>${f4(p)}</b>`, ["Logit coefficients are not comparable with probit coefficients; compare probabilities.", "Les coefficients logit ne se comparent pas à ceux du probit ; on compare les probabilités."])
    };
  },
  probiteffect() {
    const b0 = rnd2(rndf(-4.5, -2), 3), b1 = rnd2(rndf(0.15, 0.35), 3), s0 = rint(8, 14), ds = pick([1, 2, 4]);
    const p0 = PHI(b0 + b1 * s0), p1 = PHI(b0 + b1 * (s0 + ds)), d = (p1 - p0) * 100;
    return {
      title: ["Probit: effect of a change in X", "Probit : effet d’une variation de X"],
      html: S2(`Pr(Gov = 1)^ = Φ(${f3(b0)} + ${f3(b1)} Schooling). By how many percentage points does the probability of a government job change when schooling rises from ${s0} to ${s0 + ds} years?`, `Pr(Gov = 1)^ = Φ(${f3(b0)} + ${f3(b1)} Schooling). De combien de points de pourcentage la probabilité d’emploi public varie-t-elle quand les études passent de ${s0} à ${s0 + ds} ans ?`),
      kind: "num", answer: d, unit: "pts",
      sol: F("ΔPr", `Φ(${f3(b0 + b1 * (s0 + ds))}) − Φ(${f3(b0 + b1 * s0)}) = ${f4(p1)} − ${f4(p0)} = <b>${f2(d)} points</b>`, ["Difference of predicted probabilities: the effect depends on the starting value of X; β₁ itself is the effect on the z-index.", "Différence de probabilités prédites : l’effet dépend du X de départ ; β₁ est l’effet sur l’indice z."])
    };
  }
});

Object.assign(GEN, {
  /* ——— Chapitre 12 ——— */
  tslsest() {
    if (pick([0, 1])) {
      const pi = rnd2(rndf(0.2, 1.2), 3) * pick([1, -1]), beta = rnd2(rndf(-2, 2), 2) || 0.5, ga = rnd2(pi * beta, 3), b = ga / pi;
      return {
        title: ["IV estimate from the first stage and the reduced form", "Estimation IV à partir de la première étape et de la forme réduite"],
        html: S2(`First stage: X on Z gives π̂₁ = ${f3(pi)}. Reduced form: Y on Z gives γ̂₁ = ${f3(ga)}. What is the IV (TSLS) estimate of β₁?`, `Première étape : X sur Z donne π̂₁ = ${f3(pi)}. Forme réduite : Y sur Z donne γ̂₁ = ${f3(ga)}. Que vaut l’estimation IV (TSLS) de β₁ ?`),
        kind: "num", answer: b, unit: "",
        sol: F("β̂₁^IV", `γ̂₁ / π̂₁ = ${f3(ga)} / ${f3(pi)} = <b>${f3(b)}</b>`, ["Same as s_YZ/s_XZ: divide both slopes by s²_Z. Example in the slides: −0.241/−0.668 = 0.360.", "Identique à s_YZ/s_XZ : les deux pentes ont s²_Z au dénominateur. Exemple des slides : −0,241/−0,668 = 0,360."])
      };
    }
    const sxz = rnd2(rndf(0.1, 2), 3), syz = rnd2(sxz * rndf(-3, 3), 3), sxy = rnd2(rndf(-2, 4), 2), s2x = rnd2(rndf(1, 5), 2), ask = pick(["iv", "ols"]);
    return {
      title: ["OLS versus TSLS from sample covariances", "MCO contre TSLS à partir des covariances"],
      html: S2(`Sample moments: s_XY = ${f2(sxy)}, s²_X = ${f2(s2x)}, s_YZ = ${f3(syz)}, s_XZ = ${f3(sxz)}. Compute the ${ask === "iv" ? "TSLS" : "OLS"} estimate of β₁ in Y = β₀ + β₁X + u.`, `Moments empiriques : s_XY = ${f2(sxy)}, s²_X = ${f2(s2x)}, s_YZ = ${f3(syz)}, s_XZ = ${f3(sxz)}. Calculez l’estimation ${ask === "iv" ? "TSLS" : "MCO"} de β₁ dans Y = β₀ + β₁X + u.`),
      kind: "num", answer: ask === "iv" ? syz / sxz : sxy / s2x, unit: "",
      sol: ask === "iv" ? F("β̂₁^TSLS", `s_YZ / s_XZ = ${f3(syz)} / ${f3(sxz)} = <b>${f3(syz / sxz)}</b>`, [`OLS would give s_XY/s²_X = ${f3(sxy / s2x)}, inconsistent if X is endogenous.`, `Les MCO donneraient s_XY/s²_X = ${f3(sxy / s2x)}, non convergent si X est endogène.`]) : F("β̂₁^OLS", `s_XY / s²_X = ${f2(sxy)} / ${f2(s2x)} = <b>${f3(sxy / s2x)}</b>`, [`TSLS would give s_YZ/s_XZ = ${f3(syz / sxz)}.`, `TSLS donnerait s_YZ/s_XZ = ${f3(syz / sxz)}.`])
    };
  },
  identif() {
    const k = rint(1, 3), r = rint(0, 4), m = Math.max(0, k + pick([-1, 0, 0, 1, 2])), ans = m === k ? 0 : m > k ? 1 : 2;
    return {
      title: ["Identification in IV regression", "Identification en régression IV"],
      html: S2(`A regression has ${k} endogenous regressor(s), ${r} included exogenous regressor(s) (W’s) and ${m} instrument(s) (excluded exogenous variables). The coefficients on the endogenous regressors are:`, `Une régression compte ${k} régresseur(s) endogène(s), ${r} régresseur(s) exogène(s) inclus (W) et ${m} instrument(s) (exogènes exclus). Les coefficients des régresseurs endogènes sont :`),
      kind: "choice", choices: [["Exactly identified", "Exactement identifiés"], ["Overidentified (a J-test is possible)", "Suridentifiés (test J possible)"], ["Underidentified (more instruments are needed)", "Sous-identifiés (il faut d’autres instruments)"]], answer: ans,
      sol: F("Rule", `m = ${m}, k = ${k} → <b>${["m = k: exactly identified", "m > k: overidentified", "m < k: underidentified"][ans]}</b>`, ["Only the excluded exogenous variables (Z’s) count as instruments; the W’s are already in the regression.", "Seules les exogènes exclues (Z) comptent comme instruments ; les W sont déjà dans la régression."])
    };
  },
  weakiv() {
    const F1 = rnd2(pick([rndf(1, 6), rndf(6, 9.9), rndf(10.5, 30), rndf(30, 120)]), 2), m = rint(1, 4), ans = F1 < 10 ? 1 : 0;
    return {
      title: ["Weak instruments: the first-stage F", "Instruments faibles : le F de première étape"],
      html: S2(`With one endogenous regressor and ${m} instrument(s), the first-stage F-statistic testing that the coefficients on the instruments are all zero is ${f2(F1)}. What do you conclude?`, `Avec un régresseur endogène et ${m} instrument(s), la statistique F de première étape testant la nullité des coefficients des instruments vaut ${f2(F1)}. Que concluez-vous ?`),
      kind: "choice", choices: [["Strong instruments: use TSLS", "Instruments forts : utiliser TSLS"], ["Weak instruments: TSLS is biased and its t-statistic is not normal — take some action", "Instruments faibles : TSLS est biaisé et son t non normal — il faut agir"], ["The instruments are endogenous: run the J-test and drop them", "Les instruments sont endogènes : faire le test J et les abandonner"]], answer: ans,
      sol: F("Rule of thumb", `F = ${f2(F1)} ${F1 < 10 ? "<" : ">"} 10 → <b>${F1 < 10 ? "weak" : "strong"}</b>`, ["F > 10 ⇔ TSLS bias relative to OLS below 10%. The first-stage F says nothing about exogeneity.", "F > 10 ⇔ biais de TSLS relatif aux MCO inférieur à 10 %. Le F ne dit rien de l’exogénéité."])
    };
  }
});
