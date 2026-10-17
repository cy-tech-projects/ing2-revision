/* Chapitre 4 — Différentielle stochastique : EDS et formule d'Itô (cours « Introduction aux EDS » + « stochastic differentiation »).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch4", num: 4, title: "EDS et formule d’Itô", fr: "",
  blurb: "Équations différentielles stochastiques (MBA, MBG), solution forte, existence et unicité (Lipschitz), solution faible (Tanaka), formule d’Itô et sa preuve, $\\int B\\,\\dd B$, exponentielle stochastique, Itô multidimensionnel, règle du produit, modèle de Vasicek.",
  sections: [
    { id: "eds", t: "Équations différentielles stochastiques", tf: "", html: R`
${DEF("EDS, diffusion", R`<p>Une EDS s’écrit $\dd X_t=a(\cdot)\,\dd t+b(\cdot)\,\dd B_t$ : $a$ est la <b>dérive</b> (<i>drift</i>), $b$ le coefficient de <b>diffusion</b>. C’est un raccourci pour la forme intégrale
$$X_t=X_0+\int_0^ta(\cdot)\,\dd s+\int_0^tb(\cdot)\,\dd B_s$$
(Riemann + intégrale d’Itô). Si $a=a(X_t,t)$ et $b=b(X_t,t)$, $X$ est une <b>diffusion</b> (homogène si les coefficients ne dépendent pas de $t$) ; une diffusion est markovienne.</p>`)}
<p>Lecture sur un petit pas $h$ (schéma d’Euler) : $\E[X_{t+h}-X_t\mid\F_t]\approx a\,h$ et $\Var(X_{t+h}-X_t\mid\F_t)\approx b^2h$.</p>
${PROP("deux exemples fondamentaux", R`<ul><li><b>MBA</b> : $\dd X=\mu\,\dd t+\sigma\,\dd B$, solution $X_t=X_0+\mu t+\sigma B_t$ (gaussien, peut être négatif).</li><li><b>MBG</b> : $\dd X=\mu X\,\dd t+\sigma X\,\dd B$, solution $X_t=X_0\exp\big((\mu-\frac{\sigma^2}{2})t+\sigma B_t\big)$ : log-normal, strictement positif ; c’est le <b>rendement</b> $\dd X/X$ qui suit un MBA. Modèle standard des actions et des taux de change.</li></ul>`)}
${DEF("solution forte (processus d’Itô)", R`<p>$X$ est une solution forte de $\dd X=a(X,t)\dd t+b(X,t)\dd B$, $X(0)=X_0$, si : (i) $X$ est adapté à la filtration de $(X_0,B)$ ; (ii) $\int_0^t(a^2+b^2)(X_s,s)\,\dd s\lt\infty$ p.s. ; (iii) $X_t=X_0+\int_0^ta\,\dd s+\int_0^tb\,\dd B_s$ p.s. pour tout $t$.</p>`)}
${THM("existence et unicité", R`<p>Si $\E[X_0^2]\lt\infty$ et, uniformément en $t$ :
$$|a(t,x)-a(t,y)|+|b(t,x)-b(t,y)|\le K|x-y|\quad(\text{Lipschitz}),\qquad |a(t,x)|+|b(t,x)|\le K(1+|x|)\quad(\text{croissance linéaire}),$$
alors l’EDS admet une unique solution forte. Lipschitz empêche deux solutions de se séparer ; la croissance linéaire empêche l’explosion. Des dérivées $\partial_xa,\partial_xb$ bornées suffisent pour Lipschitz.</p>`)}
${PROOF(R`<p>Unicité : $D_t=X_t-Y_t$ ; avec $(u+v)^2\le2u^2+2v^2$, Cauchy–Schwarz pour l’intégrale en $\dd s$ et l’isométrie d’Itô pour l’intégrale en $\dd B$, $\E[D_t^2]\le2(T+1)K^2\int_0^t\E[D_s^2]\,\dd s$ ; Gronwall donne $\E[D_t^2]=0$. Existence : itérations de Picard, suite de Cauchy dans $L^2$.</p>`, "Idée de la démonstration")}
${DEF("solution faible", R`<p>Solution « en loi » : le brownien est construit en même temps que $X$, sur un espace élargi ; la croissance linéaire reste nécessaire mais Lipschitz peut être relâchée. Exemple : <b>Tanaka</b> $\dd X=\mathrm{sgn}(X)\,\dd B$ — pas de solution forte ($\mathrm{sgn}$ discontinue), mais le MB en est l’unique solution faible.</p>`)}
${TBL(["", "solution forte", "solution faible"], [["brownien", "donné à l’avance", "construit avec la solution"], ["unicité", "trajectorielle", "en loi"], ["on obtient", "$X=F(X_0,B)$", "seulement la loi de $X$"]], 9)}` },
    { id: "ito", t: "La formule d’Itô", tf: "", html: R`
${TRAP(R`Le calcul classique donne $\dd(B_t^2)=2B_t\,\dd B_t$, soit $B_t^2=2\int_0^tB\,\dd B$ : faux, car le membre de gauche a pour espérance $t$ et celui de droite $0$. Il manque le terme d’Itô : $\dd(B_t^2)=2B_t\,\dd B_t+\dd t$.`)}
${THM("formule d’Itô", R`<p>Soit $f(t,x)$ de classe $C^{1,2}$ et $\dd X_t=\mu_t\,\dd t+\sigma_t\,\dd B_t$ ($\mu,\sigma$ adaptés). Alors
$$\dd f(t,X_t)=\partial_tf\,\dd t+\partial_xf\,\dd X_t+\frac12\partial_{xx}f\,(\dd X_t)^2,\qquad (\dd X_t)^2=\sigma_t^2\,\dd t,$$
soit
$$\dd f(t,X_t)=\Big(\partial_tf+\mu_t\partial_xf+\frac12\sigma_t^2\partial_{xx}f\Big)\dd t+\sigma_t\,\partial_xf\,\dd B_t .$$
Pour $X=B$ : $\dd f(t,B_t)=\big(\partial_tf+\frac12\partial_{xx}f\big)\dd t+\partial_xf\,\dd B_t$.</p>`)}
${PROOF(R`<p>Taylor à l’ordre 2 sur chaque $[t_i,t_{i+1}]$ :
$$\Delta f=\partial_tf\,\Delta t+\partial_xf\,\Delta X+\tfrac12\partial_{xx}f\,(\Delta X)^2+\tfrac12\partial_{tt}f\,(\Delta t)^2+\partial_{tx}f\,\Delta t\,\Delta X+\dots$$
Quand $\|\Pi\|\to0$ : $(\dd t)^2=0$ ($\sum\Delta t_i^2\le T\|\Pi\|$) ; $\dd t\,\dd B=0$ (covariation d’une fonction à variation finie et d’une fonction continue) ; $(\dd B)^2=\dd t$ (variation quadratique : $\E[(\Delta B)^2]=\Delta t$ et $\Var((\Delta B)^2)=2\Delta t^2$ négligeable). Donc $(\dd X)^2=\mu^2(\dd t)^2+2\mu\sigma\,\dd t\,\dd B+\sigma^2(\dd B)^2=\sigma^2\dd t$, $\dd t\,\dd X=0$ et $(\dd X)^3=\sigma^2\dd t\,\dd X=0$ : tous les termes d’ordre $\ge3$ disparaissent.</p><p>Point rigoureux : si $g$ est adapté, continu, borné, $\sum_ig_{t_i}(\Delta B_i)^2\to\int_0^Tg_s\,\dd s$ dans $L^2$ (les termes $g_{t_i}((\Delta B_i)^2-\Delta t_i)$ sont orthogonaux, de variance $\le 2C^2\Delta t_i^2$).</p>`)}
${METH("appliquer la formule d’Itô", R`<ol><li>Écrire $\dd X=\mu\,\dd t+\sigma\,\dd B$ et $(\dd X)^2=\sigma^2\dd t$.</li><li>Calculer $\partial_tf$, $\partial_xf$, $\partial_{xx}f$ en $(t,X_t)$.</li><li>Assembler et regrouper les termes en $\dd t$ et en $\dd B$.</li><li>Intégrer de $0$ à $t$ si besoin.</li></ol>`)}
${PROP("forme intégrale", R`<p>$f(t,X_t)=f(0,X_0)+\int_0^t\big(\partial_tf+\mu_s\partial_xf+\frac12\sigma_s^2\partial_{xx}f\big)\dd s+\int_0^t\sigma_s\partial_xf\,\dd B_s$ : les fonctions $C^{1,2}$ de processus d’Itô sont des processus d’Itô.</p>`)}` },
    { id: "applis", t: "Applications : $\\int B\\,\\dd B$, critère de martingale, exponentielle stochastique", tf: "", html: R`
${PROP("", R`<p>$$\int_0^tB_s\,\dd B_s=\frac{B_t^2}{2}-\frac t2 .$$
Itô avec $f(x)=x^2$ : $\dd(B_t^2)=2B_t\,\dd B_t+\dd t$, puis on intègre.</p>`)}
${PROP("critère de martingale", R`<p>Si $\partial_tf+\mu_t\partial_xf+\frac12\sigma_t^2\partial_{xx}f=0$ le long de $(t,X_t)$ (et $\E\int\sigma^2(\partial_xf)^2\lt\infty$), alors $f(t,X_t)=f(0,X_0)+\int\sigma\partial_xf\,\dd B$ est une martingale. Pour $X=B$ : équation de la chaleur rétrograde $\partial_tf+\frac12\partial_{xx}f=0$.</p>
<ul><li>$\dd(B_t^2-t)=2B_t\,\dd B_t$ ;</li><li>$\dd\,e^{uB_t-u^2t/2}=u\,e^{uB_t-u^2t/2}\,\dd B_t$ ;</li><li>$\dd(B_t^3-3tB_t)=3(B_t^2-t)\,\dd B_t$.</li></ul>`)}
${LEM("exponentielle stochastique", R`<p>Si $\dd Y_t=Y_t\,\dd X_t$, alors
$$Y_t=Y_0\exp\Big(X_t-X_0-\frac12\langle X,X\rangle_t\Big).$$
Avec $X=uB$ : $\mathcal E(uB)_t=e^{uB_t-u^2t/2}$, la martingale exponentielle. Le cours de l’action est l’exponentielle stochastique de son rendement.</p>`)}
${PROOF(R`<p>Itô sur $\ln Y$ : $\dd\ln Y=\frac{\dd Y}{Y}-\frac12\frac{(\dd Y)^2}{Y^2}=\dd X-\frac12\dd\langle X,X\rangle_t$, puis on intègre et on passe à l’exponentielle.</p>`)}` },
    { id: "multi", t: "Itô multidimensionnel et règle du produit", tf: "", html: R`
${THM("formule d’Itô multidimensionnelle", R`<p>Pour $\dd X_i=\mu_i\,\dd t+\sigma_i\,\dd B_i$ avec $\dd\langle B_i,B_j\rangle_t=\rho_{ij}\,\dd t$ :
$$\dd f(t,X_1,\dots,X_n)=\partial_tf\,\dd t+\sum_i\partial_{x_i}f\,\dd X_i+\frac12\sum_{i,j}\partial_{x_ix_j}f\,\dd X_i\,\dd X_j,\qquad \dd X_i\,\dd X_j=\rho_{ij}\sigma_i\sigma_j\,\dd t .$$</p>`)}
${PROP("règle du produit stochastique", R`<p>$$\dd(X_tY_t)=X_t\,\dd Y_t+Y_t\,\dd X_t+\dd\langle X,Y\rangle_t .$$
Si l’un des deux est à variation finie (ex. $g(t)$ déterministe), le terme de covariation est nul : $\dd(g(t)X_t)=g'(t)X_t\,\dd t+g(t)\,\dd X_t$.</p>`)}
${KEY(R`Deux browniens indépendants : $\dd(B_1B_2)=B_2\dd B_1+B_1\dd B_2$, martingale. Corrélés : $+\rho\,\dd t$, et c’est $B_1B_2-\rho t$ qui est une martingale.`)}` },
    { id: "vasicek", t: "Le modèle de Vasicek", tf: "", html: R`
${DEF("modèle de Vasicek", R`<p>$\dd r_t=a(b-r_t)\,\dd t+\sigma\,\dd B_t$, $a,b,\sigma\gt0$ : $b$ est le taux d’équilibre de long terme, $a$ la vitesse de <b>retour à la moyenne</b> (temps caractéristique $1/a$). C’est un processus d’Ornstein–Uhlenbeck.</p>`)}
${PROP("solution et loi", R`<p>$$r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(s-t)}\,\dd B_s,$$
$$r_t\sim\Norm\Big(b+e^{-at}(r_0-b),\ \frac{\sigma^2}{2a}\big(1-e^{-2at}\big)\Big)\xrightarrow[t\to\infty]{}\Norm\Big(b,\frac{\sigma^2}{2a}\Big).$$</p>`)}
${PROOF(R`<p>Itô (règle du produit) sur $f(t,r_t)=e^{at}r_t$ : $\dd(e^{at}r_t)=ae^{at}r_t\,\dd t+e^{at}\dd r_t=ae^{at}b\,\dd t+\sigma e^{at}\dd B_t$ (les termes $\pm ae^{at}r_t$ se compensent). On intègre : $e^{at}r_t=r_0+b(e^{at}-1)+\sigma\int_0^te^{as}\dd B_s$, puis on multiplie par $e^{-at}$. L’intégrale de Wiener est gaussienne centrée de variance $\sigma^2\int_0^te^{2a(s-t)}\dd s=\frac{\sigma^2}{2a}(1-e^{-2at})$.</p>`)}
${TRAP(R`Les taux de Vasicek sont gaussiens : $\P(r_t\lt0)\gt0$. Le modèle à un facteur ne se calibre pas sur la courbe des taux ; extension G2++ : $r=x_1+x_2+\phi(t)$ avec deux Ornstein–Uhlenbeck corrélés.`)}` }
  ],
  defs: [
    { s: "eds", t: [R`EDS`, ""], d: [R`$\dd X_t=a\,\dd t+b\,\dd B_t$, notation de $X_t=X_0+\int_0^ta\,\dd s+\int_0^tb\,\dd B_s$ ; $a$ dérive, $b$ diffusion.`, ""] },
    { s: "eds", t: [R`Solution du MBG`, ""], d: [R`$\dd X=\mu X\dd t+\sigma X\dd B\iff X_t=X_0\exp\big((\mu-\frac{\sigma^2}{2})t+\sigma B_t\big)$.`, ""] },
    { s: "eds", t: [R`Solution forte`, ""], d: [R`Processus adapté à la filtration de $(X_0,B)$, avec $\int_0^t(a^2+b^2)\,\dd s\lt\infty$ p.s., vérifiant la forme intégrale de l’EDS.`, ""] },
    { s: "eds", t: [R`Théorème d’existence et d’unicité`, ""], d: [R`$\E[X_0^2]\lt\infty$, coefficients Lipschitz et à croissance linéaire, uniformément en $t$ $\Rightarrow$ unique solution forte.`, ""] },
    { s: "eds", t: [R`Solution faible (Tanaka)`, ""], d: [R`Solution en loi, brownien construit avec la solution. $\dd X=\mathrm{sgn}(X)\dd B$ : pas de solution forte, le MB est l’unique solution faible.`, ""] },
    { s: "ito", t: [R`Formule d’Itô`, ""], d: [R`$\dd f(t,X_t)=\big(\partial_tf+\mu\partial_xf+\frac12\sigma^2\partial_{xx}f\big)\dd t+\sigma\partial_xf\,\dd B_t$ pour $\dd X=\mu\dd t+\sigma\dd B$, $f\in C^{1,2}$.`, ""] },
    { s: "applis", t: [R`$\int_0^tB\,\dd B$`, ""], d: [R`$\int_0^tB_s\,\dd B_s=\frac12(B_t^2-t)$ (Itô sur $x^2$).`, ""] },
    { s: "applis", t: [R`Critère de martingale par Itô`, ""], d: [R`Terme en $\dd t$ nul : $\partial_tf+\mu\partial_xf+\frac12\sigma^2\partial_{xx}f=0$ ; pour $X=B$ : $\partial_tf+\frac12\partial_{xx}f=0$.`, ""] },
    { s: "applis", t: [R`Exponentielle stochastique`, ""], d: [R`$\dd Y=Y\,\dd X\iff Y_t=Y_0\exp\big(X_t-X_0-\frac12\langle X,X\rangle_t\big)$.`, ""] },
    { s: "multi", t: [R`Règle du produit`, ""], d: [R`$\dd(XY)=X\,\dd Y+Y\,\dd X+\dd\langle X,Y\rangle$ ; covariation nulle si l’un est à variation finie.`, ""] },
    { s: "multi", t: [R`Itô multidimensionnel`, ""], d: [R`$\dd f=\partial_tf\dd t+\sum_i\partial_if\,\dd X_i+\frac12\sum_{i,j}\partial_{ij}f\,\dd X_i\dd X_j$, avec $\dd X_i\dd X_j=\rho_{ij}\sigma_i\sigma_j\dd t$.`, ""] },
    { s: "vasicek", t: [R`Modèle de Vasicek`, ""], d: [R`$\dd r=a(b-r)\dd t+\sigma\dd B$ ; $r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(s-t)}\dd B_s\sim\Norm\big(b+e^{-at}(r_0-b),\frac{\sigma^2}{2a}(1-e^{-2at})\big)$.`, ""] }
  ],
  formulas: [
    { n: ["Formule d’Itô", ""], f: R`$$\dd f(t,X_t)=\partial_tf\,\dd t+\partial_xf\,\dd X_t+\tfrac12\partial_{xx}f\,(\dd X_t)^2$$` },
    { n: ["Itô développé ($\\dd X=\\mu\\dd t+\\sigma\\dd B$)", ""], f: R`$$\dd f=\Big(\partial_tf+\mu\,\partial_xf+\tfrac12\sigma^2\partial_{xx}f\Big)\dd t+\sigma\,\partial_xf\,\dd B_t$$` },
    { n: ["Solution du MBG", ""], f: R`$$S_t=S_0\exp\Big(\big(\mu-\tfrac{\sigma^2}{2}\big)t+\sigma B_t\Big),\qquad \dd\ln S_t=\big(\mu-\tfrac{\sigma^2}{2}\big)\dd t+\sigma\,\dd B_t$$` },
    { n: ["$\\int B\\,\\dd B$", ""], f: R`$$\int_0^tB_s\,\dd B_s=\frac{B_t^2-t}{2}$$` },
    { n: ["Exponentielle stochastique", ""], f: R`$$\dd Y=Y\,\dd X\iff Y_t=Y_0\,e^{X_t-X_0-\frac12\langle X,X\rangle_t}$$` },
    { n: ["Règle du produit", ""], f: R`$$\dd(XY)=X\,\dd Y+Y\,\dd X+\dd\langle X,Y\rangle$$` },
    { n: ["Vasicek", ""], f: R`$$r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(s-t)}\dd B_s,\qquad \Var r_t=\frac{\sigma^2}{2a}\big(1-e^{-2at}\big)$$` },
    { n: ["Existence-unicité", ""], f: R`$$|a(t,x)-a(t,y)|+|b(t,x)-b(t,y)|\le K|x-y|,\qquad |a(t,x)|+|b(t,x)|\le K(1+|x|)$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "ito", q: [R`Que vaut $\dd(B_t^2)$ ?`, ""], o: [[R`$2B_t\,\dd B_t+\dd t$`, ""], [R`$2B_t\,\dd B_t$`, ""], [R`$2B_t\,\dd B_t+2\,\dd t$`, ""], [R`$2B_t\,\dd B_t+\frac12\dd t$`, ""]], e: R`$f=x^2$, $f'=2x$, $f''=2$ : $\dd f=2B\,\dd B+\frac12\cdot2\,\dd t$. Le calcul classique oublie le terme d’Itô ; $2\,\dd t$ oublie le $\frac12$ ; $\frac12\dd t$ oublie $f''=2$.` },
    { lv: 3, s: "ito", q: [R`$\dd S=\mu S\,\dd t+\sigma S\,\dd B$. Que vaut $\dd\ln S_t$ ?`, ""], o: [[R`$(\mu-\frac{\sigma^2}{2})\dd t+\sigma\,\dd B_t$`, ""], [R`$\mu\,\dd t+\sigma\,\dd B_t$`, ""], [R`$(\mu+\frac{\sigma^2}{2})\dd t+\sigma\,\dd B_t$`, ""], [R`$(\mu-\sigma^2)\dd t+\sigma\,\dd B_t$`, ""]], e: R`$f=\ln x$ : $\frac{\dd S}{S}-\frac12\frac{(\dd S)^2}{S^2}=\mu\dd t+\sigma\dd B-\frac{\sigma^2}{2}\dd t$. Le signe $+$ vient d’un $f''$ pris positif ; $\mu\dd t$ seul est le calcul classique.` },
    { lv: 3, s: "ito", q: [R`$\dd X=\mu\,\dd t+\sigma\,\dd B$. Que vaut $\dd(X_t^3)$ ?`, ""], o: [[R`$(3\mu X^2+3\sigma^2X)\dd t+3\sigma X^2\dd B$`, ""], [R`$3\mu X^2\dd t+3\sigma X^2\dd B$`, ""], [R`$(3\mu X^2+6\sigma^2X)\dd t+3\sigma X^2\dd B$`, ""], [R`$(3\mu X^2+3\sigma X)\dd t+3\sigma X^2\dd B$`, ""]], e: R`$f'=3x^2$, $f''=6x$ : terme d’Itô $\frac12\cdot6X\cdot\sigma^2=3\sigma^2X$. $6\sigma^2X$ oublie le $\frac12$ ; $3\sigma X$ oublie le carré de $\sigma$ dans $(\dd X)^2$.` },
    { lv: 2, s: "applis", q: [R`Que vaut $\int_0^TB_t\,\dd B_t$ ?`, ""], o: [[R`$\frac12(B_T^2-T)$`, ""], [R`$\frac12B_T^2$`, ""], [R`$\frac12(B_T^2+T)$`, ""], [R`$B_T^2-T$`, ""]], e: R`Itô sur $x^2$. $\frac12B_T^2$ est la réponse du calcul classique (somme au point milieu) ; $\frac12(B_T^2+T)$ est la limite des sommes à droite.` },
    { lv: 4, s: "applis", q: [R`Pour quelle fonction $f$ le processus $f(t,B_t)$ est-il une martingale ?`, ""], o: [[R`$e^{t/2}\cos B_t$`, ""], [R`$e^{-t/2}\cos B_t$`, ""], [R`$e^{t}\sin B_t$`, ""], [R`$e^{t/2}\cosh B_t$`, ""]], e: R`Il faut $\partial_tf+\frac12\partial_{xx}f=0$. Pour $e^{t/2}\cos x$ : $\frac12f-\frac12f=0$ ✓. $e^{-t/2}\cos$ donne $-f$ ; $e^t\sin$ donne $\frac12f$ ; $e^{t/2}\cosh$ donne $f$ (il faudrait $e^{-t/2}\cosh$).` },
    { lv: 3, s: "eds", q: [R`À quelle EDS le théorème d’existence et d’unicité (Lipschitz + croissance linéaire) s’applique-t-il ?`, ""], o: [[R`$\dd X=-X\,\dd t+\dd B$`, ""], [R`$\dd X=X^2\,\dd t+\dd B$`, ""], [R`$\dd X=\sqrt{|X|}\,\dd B$`, ""], [R`$\dd X=\mathrm{sgn}(X)\,\dd B$`, ""]], e: R`$-x$ est lipschitzienne à croissance linéaire (Ornstein–Uhlenbeck). $x^2$ n’est pas à croissance linéaire (explosion) ; $\sqrt{|x|}$ n’est pas lipschitzienne en $0$ ; $\mathrm{sgn}$ est discontinue (Tanaka).` },
    { lv: 4, s: "vasicek", q: [R`Vasicek $\dd r=a(b-r)\dd t+\sigma\dd B$. Quelle est la variance stationnaire de $r_t$ ?`, ""], o: [[R`$\frac{\sigma^2}{2a}$`, ""], [R`$\frac{\sigma^2}{a}$`, ""], [R`$\sigma^2$`, ""], [R`$\frac{\sigma^2}{2a}e^{-2at}$`, ""]], e: R`$\Var r_t=\sigma^2\int_0^te^{2a(s-t)}\dd s=\frac{\sigma^2}{2a}(1-e^{-2at})\to\frac{\sigma^2}{2a}$ (isométrie de l’intégrale de Wiener). $\frac{\sigma^2}{a}$ oublie le 2 de l’exposant $2a$.` },
    { lv: 3, s: "multi", q: [R`$\dd X=\mu_1X\dd t+\sigma_1X\dd B_1$, $\dd Y=\mu_2Y\dd t+\sigma_2Y\dd B_2$, $\dd\langle B_1,B_2\rangle=\rho\,\dd t$. Quelle est la dérive relative de $Z=XY$ ?`, ""], o: [[R`$\mu_1+\mu_2+\rho\sigma_1\sigma_2$`, ""], [R`$\mu_1+\mu_2$`, ""], [R`$\mu_1\mu_2+\rho\sigma_1\sigma_2$`, ""], [R`$\mu_1+\mu_2-\rho\sigma_1\sigma_2$`, ""]], e: R`$\dd Z=X\dd Y+Y\dd X+\dd X\dd Y=Z\big[(\mu_1+\mu_2+\rho\sigma_1\sigma_2)\dd t+\sigma_1\dd B_1+\sigma_2\dd B_2\big]$. Oublier la covariation donne $\mu_1+\mu_2$.` },
    { lv: 4, s: "applis", q: [R`Soit $Y=1/S$ avec $\dd S=\mu S\,\dd t+\sigma S\,\dd B$. Quelle est l’EDS de $Y$ ?`, ""], o: [[R`$\dd Y=(\sigma^2-\mu)Y\,\dd t-\sigma Y\,\dd B$`, ""], [R`$\dd Y=-\mu Y\,\dd t-\sigma Y\,\dd B$`, ""], [R`$\dd Y=(\mu-\sigma^2)Y\,\dd t+\sigma Y\,\dd B$`, ""], [R`$\dd Y=(\sigma^2-\mu)Y\,\dd t+\sigma Y\,\dd B$`, ""]], e: R`$f=1/x$, $f'=-1/x^2$, $f''=2/x^3$ : $\dd Y=-\frac{\dd S}{S^2}+\frac{(\dd S)^2}{S^3}=Y(-\mu\dd t-\sigma\dd B+\sigma^2\dd t)$. $Y$ est un MBG de paramètres $(\sigma^2-\mu,-\sigma)$.` }
  ],
  open: [
    { lv: 2, s: "ito", type: "calc", q: [R`Soit $\dd X=\mu X\,\dd t+\sigma X\,\dd B$. En appliquant la formule d’Itô à $\ln X_t$, montrer que $X_t=X_0\exp\big((\mu-\frac{\sigma^2}{2})t+\sigma B_t\big)$.`, ""], a: [
      [R`$f(x)=\ln x$ : $f'(x)=1/x$, $f''(x)=-1/x^2$ ; $(\dd X)^2=\sigma^2X^2\,\dd t$.`, ""],
      [R`$\dd\ln X_t=\frac{\dd X_t}{X_t}-\frac12\frac{(\dd X_t)^2}{X_t^2}=\mu\,\dd t+\sigma\,\dd B_t-\frac{\sigma^2}{2}\dd t$.`, ""],
      [R`On intègre de $0$ à $t$ : $\ln X_t-\ln X_0=(\mu-\frac{\sigma^2}{2})t+\sigma B_t$, puis on passe à l’exponentielle.`, ""]],
      k: [[R`Dérivées de $\ln$`, ""], [R`$(\dd X)^2=\sigma^2X^2\dd t$`, ""], [R`Terme correctif $-\sigma^2/2$`, ""]] },
    { lv: 2, s: "applis", type: "calc", q: [R`Démontrer que $\int_0^tB_s\,\dd B_s=\frac{B_t^2}{2}-\frac t2$.`, ""], a: [
      [R`Formule d’Itô avec $f(x)=x^2$ et $X=B$ ($\mu=0$, $\sigma=1$) : $\dd(B_t^2)=2B_t\,\dd B_t+\frac12\cdot2\,\dd t$.`, ""],
      [R`On intègre : $B_t^2-B_0^2=2\int_0^tB_s\,\dd B_s+t$, avec $B_0=0$.`, ""],
      [R`D’où $\int_0^tB_s\,\dd B_s=\frac{B_t^2-t}{2}$. Vérification : les deux membres sont d’espérance nulle.`, ""]],
      k: [[R`Itô sur $x^2$`, ""], [R`Terme $\dd t$`, ""], [R`Cohérence des espérances`, ""]] },
    { lv: 3, s: "applis", type: "calc", q: [R`Soit $f\in C^2$. Démontrer que $\langle f(B),B\rangle_t=\int_0^tf'(B_s)\,\dd s$.`, ""], a: [
      [R`Itô : $\dd f(B_t)=f'(B_t)\,\dd B_t+\frac12f''(B_t)\,\dd t$.`, ""],
      [R`$\dd\langle f(B),B\rangle_t=\dd f(B_t)\cdot\dd B_t=f'(B_t)(\dd B_t)^2+\frac12f''(B_t)\,\dd t\,\dd B_t=f'(B_t)\,\dd t$.`, ""],
      [R`On intègre : $\langle f(B),B\rangle_t=\int_0^tf'(B_s)\,\dd s$.`, ""]],
      k: [[R`$\dd\langle X,Y\rangle=\dd X\,\dd Y$`, ""], [R`$(\dd B)^2=\dd t$, $\dd t\,\dd B=0$`, ""]] },
    { lv: 2, s: "applis", type: "calc", q: [R`Retrouver la solution du MBG à l’aide du lemme de l’exponentielle stochastique.`, ""], a: [
      [R`$\dd X=X\,\dd R$ avec le rendement $R_t=\mu t+\sigma B_t$ : $X$ est l’exponentielle stochastique de $R$.`, ""],
      [R`$\langle R,R\rangle_t=\sigma^2t$, donc $X_t=X_0\exp\big(R_t-R_0-\frac12\sigma^2t\big)=X_0\exp\big((\mu-\frac{\sigma^2}{2})t+\sigma B_t\big)$.`, ""]],
      k: [[R`Identifier $R$`, ""], [R`$\langle R,R\rangle_t=\sigma^2t$`, ""]] },
    { lv: 3, s: "vasicek", type: "calc", q: [R`Dans le modèle de Vasicek $\dd r=a(b-r)\dd t+\sigma\dd B$, appliquer Itô à $f(t,r_t)=e^{at}r_t$ pour obtenir $r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(s-t)}\dd B_s$. Donner la loi de $r_t$.`, ""], a: [
      [R`$\partial_tf=ae^{at}r$, $\partial_rf=e^{at}$, $\partial_{rr}f=0$ : $\dd(e^{at}r_t)=ae^{at}r_t\,\dd t+e^{at}\big(a(b-r_t)\dd t+\sigma\dd B_t\big)=abe^{at}\dd t+\sigma e^{at}\dd B_t$.`, ""],
      [R`On intègre : $e^{at}r_t=r_0+b(e^{at}-1)+\sigma\int_0^te^{as}\dd B_s$ ; on multiplie par $e^{-at}$ : $r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(s-t)}\dd B_s$.`, ""],
      [R`L’intégrande étant déterministe, l’intégrale est gaussienne centrée de variance $\sigma^2\int_0^te^{2a(s-t)}\dd s=\frac{\sigma^2}{2a}(1-e^{-2at})$.`, ""],
      [R`$r_t\sim\Norm\big(b+e^{-at}(r_0-b),\frac{\sigma^2}{2a}(1-e^{-2at})\big)$, loi limite $\Norm(b,\frac{\sigma^2}{2a})$.`, ""]],
      k: [[R`Compensation des termes en $r_t$`, ""], [R`Intégration puis multiplication par $e^{-at}$`, ""], [R`Intégrale de Wiener gaussienne, isométrie`, ""]] },
    { lv: 3, s: "applis", type: "calc", q: [R`Par Itô sur $B_t^n$, montrer que $\E[B_t^n]=\frac{n(n-1)}{2}\int_0^t\E[B_s^{n-2}]\,\dd s$ ; en déduire $\E[B_t^4]$ et $\E[B_t^6]$.`, ""], a: [
      [R`$\dd(B_t^n)=nB_t^{n-1}\dd B_t+\frac{n(n-1)}{2}B_t^{n-2}\dd t$. L’intégrale d’Itô est d’espérance nulle : $\E[B_t^n]=\frac{n(n-1)}{2}\int_0^t\E[B_s^{n-2}]\dd s$.`, ""],
      [R`$n=4$ : $\E[B_t^4]=6\int_0^ts\,\dd s=3t^2$.`, ""],
      [R`$n=6$ : $\E[B_t^6]=15\int_0^t3s^2\,\dd s=15t^3$.`, ""]],
      k: [[R`Itô sur $x^n$`, ""], [R`Espérance nulle de l’intégrale d’Itô`, ""], [R`Récurrence`, ""]] },
    { lv: 4, s: "applis", type: "case", q: [R`Soit $\dd S=rS\,\dd t+\sigma S\,\dd B$ et $V(t,x)\in C^{1,2}$. Donner la dynamique de $e^{-rt}V(t,S_t)$ et en déduire une EDP suffisante pour que ce processus soit une martingale.`, ""], a: [
      [R`Itô : $\dd V=\big(V_t+rSV_x+\frac12\sigma^2S^2V_{xx}\big)\dd t+\sigma SV_x\,\dd B$.`, ""],
      [R`Règle du produit avec $e^{-rt}$ (variation finie) : $\dd(e^{-rt}V)=e^{-rt}\big(V_t+rSV_x+\frac12\sigma^2S^2V_{xx}-rV\big)\dd t+e^{-rt}\sigma SV_x\,\dd B$.`, ""],
      [R`Le terme en $\dd t$ est nul si $V_t+rxV_x+\frac12\sigma^2x^2V_{xx}-rV=0$ : c’est l’<b>EDP de Black-Scholes</b>. Le prix actualisé est alors une intégrale d’Itô, donc une martingale (sous intégrabilité).`, ""]],
      k: [[R`Itô sur $V(t,S_t)$`, ""], [R`Produit avec $e^{-rt}$`, ""], [R`EDP de Black-Scholes`, ""]] }
  ],
  studies: [
    { lv: 3, t: ["Intégration par parties : $\\int_0^t s\\,\\dd B_s$", ""], intro: R`<p>On veut exprimer $J_t=\int_0^ts\,\dd B_s$ et donner sa loi.</p>`, steps: [
      { q: [R`Appliquer la règle du produit à $tB_t$.`, ""], a: R`<p>$\dd(tB_t)=B_t\,\dd t+t\,\dd B_t$ (pas de covariation : $t$ est à variation finie).</p>` },
      { q: [R`En déduire $J_t$.`, ""], a: R`<p>$tB_t=\int_0^tB_s\,\dd s+\int_0^ts\,\dd B_s$, donc $J_t=tB_t-\int_0^tB_s\,\dd s$.</p>` },
      { q: [R`Donner la loi de $J_t$.`, ""], a: R`<p>Intégrale de Wiener : $J_t\sim\Norm\big(0,\int_0^ts^2\dd s\big)=\Norm(0,t^3/3)$.</p>` }
    ] },
    { lv: 3, t: ["$B_t^3-3tB_t$ par la formule d’Itô", ""], intro: R`<p>$f(t,x)=x^3-3tx$.</p>`, steps: [
      { q: [R`Calculer les dérivées.`, ""], a: R`<p>$\partial_tf=-3x$, $\partial_xf=3x^2-3t$, $\partial_{xx}f=6x$.</p>` },
      { q: [R`Écrire $\dd f(t,B_t)$.`, ""], a: R`<p>$\big(-3B_t+\frac12\cdot6B_t\big)\dd t+3(B_t^2-t)\dd B_t=3(B_t^2-t)\,\dd B_t$.</p>` },
      { q: [R`Conclure.`, ""], a: R`<p>$M_t=\int_0^t3(B_s^2-s)\dd B_s$ avec $\E\int_0^t9(B_s^2-s)^2\dd s=9\int_0^t2s^2\dd s\lt\infty$ : intégrande dans $\LdT$, donc vraie martingale.</p>` }
    ] },
    { lv: 4, t: ["Moments et covariance du processus de Vasicek", ""], intro: R`<p>$r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(u-t)}\dd B_u$, $s\le t$.</p>`, steps: [
      { q: [R`$\E[r_t]$ et $\Var(r_t)$.`, ""], a: R`<p>$\E[r_t]=b+e^{-at}(r_0-b)$ ; $\Var(r_t)=\frac{\sigma^2}{2a}(1-e^{-2at})$.</p>` },
      { q: [R`$\Cov(r_s,r_t)$.`, ""], a: R`<p>Isométrie polarisée : $\sigma^2e^{-a(s+t)}\int_0^se^{2au}\dd u=\frac{\sigma^2}{2a}e^{-a(s+t)}(e^{2as}-1)=\frac{\sigma^2}{2a}\big(e^{-a(t-s)}-e^{-a(t+s)}\big)$.</p>` },
      { q: [R`Limite de $\P(r_t\lt0)$.`, ""], a: R`<p>$r_\infty\sim\Norm(b,\frac{\sigma^2}{2a})$ : $\P(r_t\lt0)\to N\Big(-\frac{b\sqrt{2a}}{\sigma}\Big)\gt0$.</p>` }
    ] }
  ],
  exos: ["itoDrift", "mbgLog"]
});
})();
