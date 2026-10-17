"use strict";
/* Calcul stochastique — exercices générés. Énoncés et solutions en LaTeX ($…$), réponses numériques simples
   (l’examen se passe sans calculatrice : les nombres restent entiers ou rationnels simples quand c’est possible).
   Outils (engine/helpers.js) : fmtN, rint, pick, S2, F, T. */
const fr = x => (Number.isInteger(x) ? String(x) : fmtN(x, 4).replace(/0+$/, "").replace(/\.$/, ""));
const sg = (x, first) => (x < 0 ? "-" : first ? "" : "+") + (Math.abs(x) === 1 ? "" : Math.abs(x));
const lin = terms => terms.filter(([c]) => c !== 0).map(([c, v], i) => sg(c, i === 0) + v).join("");

Object.assign(GEN, {
  /* ch0 — f.g.m. gaussienne */
  gaussMgf() {
    const m = rint(-2, 3), s2 = pick([1, 2, 4, 9]), l = pick([1, 2, 3, -1, -2]), ans = l * m + l * l * s2 / 2;
    return {
      title: ["Fonction génératrice d’une gaussienne", ""],
      html: S2(`$X\\sim\\Norm(${m},${s2})$. Calculer $\\ln\\E\\big[e^{${l}X}\\big]$.`),
      kind: "num", answer: ans,
      sol: F("", `$$\\E[e^{\\lambda X}]=e^{\\lambda m+\\frac{\\lambda^2\\sigma^2}{2}}\\ \\Rightarrow\\ \\ln\\E[e^{${l}X}]=${l}\\times${m < 0 ? `(${m})` : m}+\\frac{${l * l}\\times${s2}}{2}=${fr(ans)}$$`, "Compléter le carré dans l’intégrale gaussienne, ou citer la f.g.m. du cours.")
    };
  },
  /* ch1 — covariance de combinaisons de valeurs du MB */
  covMB() {
    const a = pick([1, 2, -1, 3]), b = pick([1, -1, 2]), c = pick([1, 2, -1]), d = pick([1, -2, 1, 3]);
    const s = rint(1, 3), t = s + rint(1, 3), u = rint(1, 4), v = u + rint(1, 3);
    const ans = a * c * Math.min(s, u) + a * d * Math.min(s, v) + b * c * Math.min(t, u) + b * d * Math.min(t, v);
    return {
      title: ["Covariance de valeurs du brownien", ""],
      html: S2(`Calculer $\\Cov\\big(${lin([[a, `B_{${s}}`], [b, `B_{${t}}`]])},\\ ${lin([[c, `B_{${u}}`], [d, `B_{${v}}`]])}\\big)$.`),
      kind: "num", answer: ans,
      sol: F("", `$$\\Cov=${lin([[a * c, `(${s}\\wedge ${u})`], [a * d, `(${s}\\wedge ${v})`], [b * c, `(${t}\\wedge ${u})`], [b * d, `(${t}\\wedge ${v})`]])}=${ans}$$`, "Bilinéarité de la covariance et $\\Cov(B_a,B_b)=a\\wedge b$.")
    };
  },
  /* ch1 — variation quadratique */
  varQuad() {
    if (Math.random() < 0.5) {
      const mu = rint(-3, 3), s = pick([2, 3, 4, 5]), T = rint(1, 6);
      return {
        title: ["Variation quadratique d’un MBA", ""],
        html: S2(`$X_t=${mu}t+${s}B_t$. Que vaut $\\langle X,X\\rangle_{${T}}$ ?`),
        kind: "num", answer: s * s * T,
        sol: F("", `$$\\langle X,X\\rangle_T=\\sigma^2T=${s}^2\\times${T}=${s * s * T}$$`, "La partie $\\mu t$ est à variation finie : elle ne contribue pas (covariation nulle, $(\\dd t)^2=0$).")
      };
    }
    const T = rint(1, 4), n = pick([10, 20, 50, 100]), ans = 2 * T * T / n;
    return {
      title: ["Variance de la somme des carrés des accroissements", ""],
      html: S2(`On découpe $[0,${T}]$ en $${n}$ pas égaux et on pose $V_2=\\sum_i(B_{t_{i+1}}-B_{t_i})^2$. Calculer $\\Var(V_2)$.`),
      kind: "num", answer: ans,
      sol: F("", `$$\\Var(V_2)=\\sum_i 2\\,\\Delta t^2=n\\cdot2\\Big(\\frac{T}{n}\\Big)^2=\\frac{2T^2}{n}=\\frac{2\\times${T * T}}{${n}}=${fr(ans)}$$`, "$\\Var(\\Delta^2)=\\E[\\Delta^4]-(\\E\\Delta^2)^2=3\\Delta t^2-\\Delta t^2$.")
    };
  },
  /* ch2 — martingale, sous- ou surmartingale ? */
  regime() {
    const cases = [
      () => { const m = pick([-2, -1, 1, 2, 0]); return [`${m === 0 ? "" : m + "t+"}B_t`, m > 0 ? 1 : m < 0 ? 2 : 0, `$\\E[X_t\\mid\\F_s]=X_s+(${m})(t-s)$ : le signe de la dérive décide.`]; },
      () => { const c = pick([0, 0.25, 0.5, 1]); return [`e^{B_t${c ? "-" + fr(c) + "t" : ""}}`, c === 0.5 ? 0 : c < 0.5 ? 1 : 2, `$\\E[e^{B_t-ct}\\mid\\F_s]=X_s\\,e^{(\\frac12-c)(t-s)}$ : martingale seulement pour $c=\\frac12$.`]; },
      () => { const c = pick([0, 1, 2]); return [`B_t^2${c ? "-" + (c === 1 ? "" : c) + "t" : ""}`, c === 1 ? 0 : c === 0 ? 1 : 2, `$\\E[B_t^2\\mid\\F_s]=B_s^2+(t-s)$ : il faut retrancher exactement $t$.`]; },
      () => { const u = pick([1, 2, 3]), c = pick([u * u / 2, u * u, u / 2]); return [`e^{${u}B_t-${fr(c)}t}`, c === u * u / 2 ? 0 : c > u * u / 2 ? 2 : 1, `Martingale exponentielle $e^{uB_t-\\frac{u^2}{2}t}$ : ici $\\frac{u^2}{2}=${fr(u * u / 2)}$ ; au-delà, surmartingale, en deçà, sous-martingale.`]; }
    ];
    const [x, ans, why] = pick(cases)();
    return {
      title: ["Martingale, sous-martingale ou surmartingale ?", ""],
      html: S2(`Pour la filtration naturelle du MB, le processus $X_t=${x}$ est :`),
      kind: "choice", choices: [["une martingale", ""], ["une sous-martingale stricte (tendance à la hausse)", ""], ["une surmartingale stricte (tendance à la baisse)", ""]], answer: ans,
      sol: `<p>${why}</p>`
    };
  },
  /* ch3 — moments croisés par conditionnement */
  momentsMB() {
    const s = rint(1, 4), t = s + rint(1, 4), k = rint(0, 2);
    const forms = [
      [`\\E[B_{${s}}^2B_{${t}}^2]`, 2 * s * s + s * t, `$$\\E[B_s^2(B_s^2+t-s)]=3s^2+s(t-s)=2s^2+st=${2 * s * s + s * t}$$`],
      [`\\Cov(B_{${s}}^2,B_{${t}}^2)`, 2 * s * s, `$$\\E[B_s^2B_t^2]-st=2s^2+st-st=2s^2=${2 * s * s}$$`],
      [`\\E[B_{${s}}B_{${t}}^3]`, 3 * s * s + 3 * s * (t - s), `$$\\E[B_t^3\\mid\\F_s]=B_s^3+3(t-s)B_s\\ \\Rightarrow\\ 3s^2+3s(t-s)=${3 * s * s + 3 * s * (t - s)}$$`]
    ][k];
    return {
      title: ["Moment croisé du brownien", ""],
      html: S2(`Calculer $${forms[0]}$.`),
      kind: "num", answer: forms[1],
      sol: `<p>On conditionne par $\\F_{${s}}$ (date la plus ancienne), on sort ce qui est connu (P4) et on utilise une martingale connue.</p>${F("", forms[2])}`
    };
  },
  /* ch3 — martingales d’Hermite : trouver la constante */
  hermiteC() {
    const forms = [["B_t^3-c\\,tB_t", 3, "$H_3=x^3-3tx$ : $\\partial_tf+\\frac12\\partial_{xx}f=-cx+3x=0$"], ["B_t^4-c\\,tB_t^2+3t^2", 6, "$H_4=x^4-6tx^2+3t^2$ : $\\partial_tf+\\frac12\\partial_{xx}f=(-cx^2+6t)+(6x^2-ct)=0$"], ["e^{t/2}\\,\\cos(c\\,B_t)", 1, "$\\partial_tf=\\frac12f$ et $\\frac12\\partial_{xx}f=-\\frac{c^2}{2}f$ : il faut $c^2=1$"]][rint(0, 2)];
    return {
      title: ["Trouver la martingale", ""],
      html: S2(`Pour quelle valeur de $c\\gt0$ le processus $${forms[0]}$ est-il une martingale ?`),
      kind: "num", answer: forms[1],
      sol: `<p>Critère : $f(t,B_t)$ est une martingale si $\\partial_tf+\\frac12\\partial_{xx}f=0$.</p><p>${forms[2]}, donc $c=${forms[1]}$.</p>`
    };
  },
  /* ch4 — dérive par la formule d’Itô */
  itoDrift() {
    const mu = rint(-2, 3), s = rint(1, 3), n = rint(2, 4), x0 = rint(1, 3);
    const ans = n * mu * x0 ** (n - 1) + n * (n - 1) / 2 * s * s * x0 ** (n - 2);
    return {
      title: ["Dérive par la formule d’Itô", ""],
      html: S2(`$\\dd X_t=${mu}\\,\\dd t+${s}\\,\\dd B_t$. On pose $Y_t=X_t^{${n}}$ et $\\dd Y_t=a_t\\,\\dd t+b_t\\,\\dd B_t$. Calculer $a_t$ à un instant où $X_t=${x0}$.`),
      kind: "num", answer: ans,
      sol: F("", `$$a=f'(X)\\,\\mu+\\tfrac12f''(X)\\,\\sigma^2=${n}\\cdot${x0}^{${n - 1}}\\cdot(${mu})+\\tfrac12\\cdot${n * (n - 1)}\\cdot${x0}^{${n - 2}}\\cdot${s * s}=${fr(ans)}$$`, "Sans le terme d’Itô $\\frac12f''\\sigma^2$, on trouverait seulement $f'\\mu$.")
    };
  },
  /* ch4 — log d’un MBG */
  mbgLog() {
    const mu = pick([0.05, 0.1, 0.08, 0.12]), s = pick([0.2, 0.3, 0.4, 0.5]), T = pick([1, 2, 4]), ans = (mu - s * s / 2) * T;
    return {
      title: ["Espérance du log d’un MBG", ""],
      html: S2(`$\\dd S=${mu}\\,S\\,\\dd t+${s}\\,S\\,\\dd B$. Calculer $\\E\\big[\\ln(S_{${T}}/S_0)\\big]$.`),
      kind: "num", answer: ans,
      sol: F("", `$$\\E\\Big[\\ln\\frac{S_T}{S_0}\\Big]=\\Big(\\mu-\\frac{\\sigma^2}{2}\\Big)T=\\Big(${mu}-\\frac{${fr(s * s)}}{2}\\Big)\\times${T}=${fr(ans)}$$`, "Itô sur $\\ln S$ : $\\dd\\ln S=(\\mu-\\sigma^2/2)\\dd t+\\sigma\\dd B$ ; à comparer à $\\ln\\E[S_T/S_0]=\\mu T$.")
    };
  },
  /* ch5 — isométrie d’Itô */
  isometry() {
    const T = rint(1, 3);
    const forms = [
      [`\\int_0^{${T}}t\\,\\dd B_t`, T ** 3 / 3, `\\int_0^{${T}}t^2\\,\\dd t=\\frac{${T}^3}{3}`],
      [`\\int_0^{${T}}B_t\\,\\dd B_t`, T * T / 2, `\\E\\int_0^{${T}}B_t^2\\,\\dd t=\\int_0^{${T}}t\\,\\dd t=\\frac{${T}^2}{2}`],
      [`\\int_0^{${T}}B_t^2\\,\\dd B_t`, T ** 3, `\\int_0^{${T}}\\E[B_t^4]\\,\\dd t=\\int_0^{${T}}3t^2\\,\\dd t=${T}^3`],
      [`\\int_0^{${T}}B_t\\,\\dd t`, T ** 3 / 3, `\\int_0^{${T}}(${T}-s)^2\\,\\dd s=\\frac{${T}^3}{3}\\ \\text{(intégrale de Wiener)}`]
    ][rint(0, 3)];
    return {
      title: ["Isométrie d’Itô", ""],
      html: S2(`Calculer $\\Var\\Big(${forms[0]}\\Big)$.`),
      kind: "num", answer: forms[1],
      sol: F("", `$$\\Var=${forms[2]}=${fr(forms[1])}$$`, "Isométrie : $\\E[(\\int X\\dd B)^2]=\\E\\int X^2\\dd t$, et l’intégrale d’Itô est d’espérance nulle.")
    };
  },
  /* ch6 — d1 et d2 de Black-Scholes */
  bsD() {
    const S0 = pick([90, 100, 110]), K = pick([95, 100, 105]), r = pick([0, 0.02, 0.05]), s = pick([0.2, 0.25, 0.4]), T = pick([0.25, 1, 4]), w = rint(1, 2);
    const d1 = (Math.log(S0 / K) + (r + s * s / 2) * T) / (s * Math.sqrt(T)), ans = w === 1 ? d1 : d1 - s * Math.sqrt(T);
    return {
      title: [`Calcul de $d_${w}$`, ""],
      html: S2(`$S_0=${S0}$, $K=${K}$, $r=${r}$, $\\sigma=${s}$, $T=${T}$. Calculer $d_${w}$ (calculatrice du téléphone autorisée ici).`),
      kind: "num", answer: ans,
      sol: F("", `$$d_${w}=\\frac{\\ln\\frac{${S0}}{${K}}+\\big(${r}${w === 1 ? "+" : "-"}\\frac{${fr(s * s)}}{2}\\big)\\times${T}}{${s}\\sqrt{${T}}}=${fmtN(ans, 4)}$$`, "$N(d_2)$ : probabilité d’exercice sous la mesure risque-neutre ; $N(d_1)$ : sous la mesure forward-neutre ; $d_1=d_2+\\sigma\\sqrt T$.")
    };
  },
  /* ch6 — ratio de Sharpe et changement de mesure */
  sharpe() {
    const mu = pick([0.06, 0.08, 0.1, 0.12]), r = pick([0.01, 0.02, 0.03]), s = pick([0.1, 0.2, 0.25, 0.4]), lam = (mu - r) / s;
    return {
      title: ["Densité de la mesure risque-neutre", ""],
      html: S2(`Sous la mesure historique, $\\dd S=${mu}\\,S\\,\\dd t+${s}\\,S\\,\\dd B$ et $r=${r}$. On écrit $\\tilde B_t=B_t+\\lambda t$, brownien sous la mesure risque-neutre. Calculer $\\lambda$.`),
      kind: "num", answer: lam,
      sol: F("", `$$\\lambda=\\frac{\\mu-r}{\\sigma}=\\frac{${mu}-${r}}{${s}}=${fr(lam)},\\qquad \\frac{\\dd\\tilde P}{\\dd P}\\Big|_{\\F_t}=e^{-\\lambda B_t-\\frac{\\lambda^2}{2}t}$$`, "$\\lambda$ est le ratio de Sharpe (prix de marché du risque).")
    };
  },
  /* ch7 — Girsanov dans une espérance */
  girsanovExp() {
    const a = pick([1, 2, 3]), T = pick([1, 2, 4]), c = rint(-1, 3), z = (a * T - c) / Math.sqrt(T);
    return {
      title: ["Girsanov dans un calcul d’espérance", ""],
      html: S2(`On écrit $\\E\\big[e^{${a}B_{${T}}}\\1_{\\{B_{${T}}\\gt ${c}\\}}\\big]=e^{\\kappa}\\,N(z)$. Donner $z$.`),
      kind: "num", answer: z,
      sol: F("", `$$e^{aB_T}=e^{\\frac{a^2T}{2}}e^{aB_T-\\frac{a^2T}{2}},\\quad B_T=\\bar B_T+aT\\ \\Rightarrow\\ z=\\frac{aT-c}{\\sqrt T}=\\frac{${a * T}-(${c})}{\\sqrt{${T}}}=${fmtN(z, 4)}$$`, `Et $\\kappa=\\frac{a^2T}{2}=${fr(a * a * T / 2)}$.`)
    };
  },
  /* ch8 — volatilité du ratio */
  ratioVol() {
    const s1 = pick([0.2, 0.3, 0.4]), s2 = pick([0.1, 0.2, 0.3]), rho = pick([-0.5, 0, 0.25, 0.5, 0.8]);
    const v = Math.sqrt(s1 * s1 - 2 * rho * s1 * s2 + s2 * s2);
    return {
      title: ["Volatilité de $S_1/S_2$", ""],
      html: S2(`$\\sigma_1=${s1}$, $\\sigma_2=${s2}$, $\\rho=${rho}$. Calculer la volatilité $\\sigma$ de $\\ln(S_1/S_2)$.`),
      kind: "num", answer: v,
      sol: F("", `$$\\sigma=\\sqrt{\\sigma_1^2-2\\rho\\sigma_1\\sigma_2+\\sigma_2^2}=\\sqrt{${fr(s1 * s1)}-2(${rho})(${s1})(${s2})+${fr(s2 * s2)}}=${fmtN(v, 4)}$$`, "C’est la volatilité des options d’échange et best-of.")
    };
  },
  /* ch8 — option d’échange : d+ */
  exchange() {
    const a = pick([0.9, 1, 1.1, 1.2]), s = pick([0.2, 0.3]), T = pick([1, 4]);
    const dp = (Math.log(a) + s * s * T / 2) / (s * Math.sqrt(T));
    return {
      title: ["Option d’échange : $d_+$", ""],
      html: S2(`Option d’échange $(S_1(T)-S_2(T))^+$ avec $S_1(0)/S_2(0)=${a}$, $\\sigma=${s}$ (volatilité du ratio), $T=${T}$. Calculer $d_+$.`),
      kind: "num", answer: dp,
      sol: F("", `$$d_+=\\frac{\\ln${a}+\\frac{${fr(s * s)}}{2}\\times${T}}{${s}\\sqrt{${T}}}=${fmtN(dp, 4)},\\qquad \\text{prix}=S_1(0)N(d_+)-S_2(0)N(d_+-\\sigma\\sqrt T)$$`, "Le taux sans risque n’apparaît pas : $S_2$ sert de numéraire.")
    };
  }
});
