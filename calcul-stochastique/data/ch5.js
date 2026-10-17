/* Chapitre 5 — Construction de l'intégrale d'Itô (cours « construction of the Ito integral »).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch5", num: 5, title: "Construction de l’intégrale d’Itô", fr: "",
  blurb: "Pourquoi évaluer à gauche, processus simples, isométrie discrète, espaces $\\mathcal L^2_T$ et $\\mathcal K^2_T$, théorème de définition et sa démonstration (Cauchy, complétude, unicité), propriétés de martingale et d’isométrie, intégrale de Wiener. Question I de l’examen 2025.",
  sections: [
    { id: "intro", t: "Une intégrale d’un genre nouveau", tf: "", html: R`
<p>Dans la forme intégrée de la formule d’Itô apparaît $\int_0^t\partial_xf\,\sigma\,\dd B_s$ : une intégrale par rapport au brownien. Riemann–Stieltjes exige un intégrateur à variation finie, ce que $B$ n’est pas : il faut <b>construire</b> l’intégrale.</p>
${DEF("intégrale d’Itô (idée)", R`<p>$$\int_0^TX(t)\,\dd B(t)=\lim_{\|\Pi\|\to0}\sum_iX(t_i)\big(B(t_{i+1})-B(t_i)\big),$$
limite en moyenne quadratique (ou en probabilité). Deux différences avec Riemann : (1) c’est une <b>variable aléatoire</b> ; (2) l’intégrande est évalué au <b>point gauche</b> $t_i$.</p>`)}
${PROP("le point d’évaluation compte", R`<p>$\E\big[\sum_iB(t_i)\Delta B_i\big]=0$ mais $\E\big[\sum_iB(t_{i+1})\Delta B_i\big]=\sum_i\Delta t_i=T$. Les sommes à gauche tendent vers $\frac12(B_T^2-T)$, à droite vers $\frac12(B_T^2+T)$, au milieu vers $\frac12B_T^2$ : l’écart est la variation quadratique.</p>`)}
${KEY(R`Non-anticipation : $X(t_i)$ = nombre de titres choisi en $t_i$, <b>avant</b> de connaître la variation $\Delta B_i$. Évaluer à droite reviendrait à un délit d’initié. L’intégrale d’Itô est le gain d’une stratégie autofinancée.`)}` },
    { id: "simple", t: "Processus simples et isométrie discrète", tf: "", html: R`
${DEF("processus simple", R`<p>Sur une subdivision $\Pi=\{0=t_0\lt\dots\lt t_n=T\}$ : $X^{(n)}(t)=\sum_{i=0}^{n-1}\phi_i\,\1_{[t_i,t_{i+1}[}(t)$. Si les $\phi_i=c_i$ sont des constantes, il est non aléatoire. $\mathcal E^2_T$ désigne les processus simples aléatoires avec (i) $\E[\phi_i^2]\lt\infty$ et (ii) $\phi_i$ $\F_{t_i}$-mesurable ($B$ étant un $(\F_t)$-brownien).</p>`)}
${DEF("intégrale d’Itô discrète", R`<p>$$I_T(X^{(n)})=\sum_{i=0}^{n-1}\phi_i\,\big(B(t_{i+1})-B(t_i)\big)=\sum_i\phi_i\,\Delta B_i .$$</p>`)}
${PROP("cas déterministe", R`<p>Si $\phi_i=c_i$ : $I_T(X^{(n)})\sim\Norm\big(0,\sum_ic_i^2\Delta t_i\big)=\Norm\big(0,\int_0^T(X^{(n)})^2\dd t\big)$ (combinaison de gaussiennes indépendantes).</p>`)}
${THM("isométrie de l’intégrale discrète", R`<p>Pour $X^{(n)}\in\mathcal E^2_T$ : $\E[I_T(X^{(n)})]=0$ et
$$\E\big[I_T(X^{(n)})^2\big]=\sum_{i=0}^{n-1}\E[\phi_i^2]\,\Delta t_i=\E\int_0^T\big(X^{(n)}(t)\big)^2\dd t .$$</p>`)}
${PROOF(R`<p><b>Espérance</b> : $\E[\phi_i\Delta B_i]=\E\big[\phi_i\E[\Delta B_i\mid\F_{t_i}]\big]=\E[\phi_i]\cdot0$ (P2, P4, P5).</p><p><b>Carré</b> : $\big(\sum a_i\big)^2=\sum a_i^2+2\sum_{i\lt j}a_ia_j$ avec $a_i=\phi_i\Delta B_i$.</p><ul><li>Diagonale : $\E[\phi_i^2\Delta B_i^2]=\E\big[\phi_i^2\E[\Delta B_i^2\mid\F_{t_i}]\big]=\E[\phi_i^2]\Delta t_i$.</li><li>Termes croisés, $i\lt j$ : on conditionne par $\F_{t_j}$ (date du <b>dernier</b> accroissement) ; $\phi_i,\phi_j,\Delta B_i$ y sont connus ($t_{i+1}\le t_j$) et $\E[\Delta B_j\mid\F_{t_j}]=0$ : contribution nulle.</li></ul>`)}
${PROP("martingale discrète, linéarité", R`<p>$\big(I_{t_m}(X^{(n)})\big)_m$ est une $(\F_{t_m})$-martingale de carré intégrable : $\E[\phi_{m-1}\Delta B_{m-1}\mid\F_{t_{m-1}}]=0$. $I_T$ est linéaire sur $\mathcal E^2_T$ (on se place sur le raffinement commun des subdivisions).</p>`)}
${TRAP(R`Avec des $\phi_i$ aléatoires, $I_T(X^{(n)})$ n’est plus gaussienne en général : $B(t_1)\big(B(t_2)-B(t_1)\big)$ a un kurtosis de $9$, pas $3$. Et dans le calcul de martingale, vérifier que chaque accroissement « sorti » se termine au plus tard à la date du conditionnement.`)}` },
    { id: "continu", t: "Extension en temps continu : le théorème de définition", tf: "", html: R`
${DEF("espaces d’intégrandes", R`<p>Processus <b>progressivement mesurables</b> (adaptés, càdlàg ou càglàd) tels que :</p><ul><li>$\mathcal K^2_T$ : $\P\big(\int_0^TX^2(s)\,\dd s\lt\infty\big)=1$ ;</li><li>$\mathcal L^2_T$ : $\E\big[\int_0^TX^2(s)\,\dd s\big]\lt\infty$.</li></ul><p>$\mathcal E^2_T\subset\mathcal L^2_T\subset\mathcal K^2_T$, et $\mathcal E^2_T$ est <b>dense</b> dans $\mathcal L^2_T$ : pour tout $X\in\mathcal L^2_T$ il existe $X^{(n)}\in\mathcal E^2_T$ avec $\E\int_0^T(X^{(n)}-X)^2\dd t\to0$.</p>`)}
${THM("intégrale d’Itô", R`<p>Soit $X$ progressivement mesurable et $(\Pi_n)$ des subdivisions de pas tendant vers $0$.
$$I_T(X)=\int_0^TX(t)\,\dd B(t)=\lim_{n\to\infty}\sum_iX(t_i)\big(B(t_{i+1})-B(t_i)\big)=\lim_{n\to\infty}I_T(X^{(n)}),$$
limite <b>en probabilité</b> si $X\in\mathcal K^2_T$, <b>en moyenne quadratique</b> si $X\in\mathcal L^2_T$ ; elle ne dépend pas de la suite approximante. L’intégrale est linéaire.</p>`)}
${THM("propriétés des $\\mathcal L^2_T$-intégrales", R`<ul><li><b>Martingale</b> : $\E\big[\int_0^TX\,\dd B\mid\F_s\big]=\int_0^sX\,\dd B$, donc $\E\big[\int_0^TX\,\dd B\big]=0$.</li><li><b>Isométrie</b> : $\E\Big[\big(\int_0^TX\,\dd B\big)^2\Big]=\E\int_0^TX^2(t)\,\dd t=\int_0^T\E[X^2(t)]\,\dd t$ (Fubini).</li><li><b>Polarisation</b> : $\E\big[\int X\dd B\int Y\dd B\big]=\E\int_0^TX(t)Y(t)\,\dd t$.</li><li>Version à trajectoires continues.</li></ul>`)}
${PROP("intégrale de Wiener", R`<p>Si $f$ est déterministe avec $\int_0^Tf^2\lt\infty$ :
$$\int_0^Tf(s)\,\dd B_s\sim\Norm\Big(0,\int_0^Tf^2(s)\,\dd s\Big),\qquad \Cov\Big(\int_0^sf\dd B,\int_0^tf\dd B\Big)=\int_0^{s\wedge t}f^2(u)\,\dd u .$$
(Limite $L^2$ d’intégrales de fonctions en escalier, qui sont gaussiennes.)</p>`)}
${REM("martingale ou martingale locale", R`<p>$\mathcal L^2_T$ : l’intégrale est une vraie martingale (de carré intégrable) ; $\mathcal K^2_T$ seulement : une <b>martingale locale</b>. Condition nécessaire pour qu’une diffusion soit une martingale : <b>pas de terme en $\dd t$</b>.</p>`)}
${METH("montrer qu’un processus est une martingale (via Itô)", R`<ol><li>Calculer $\dd M$ par Itô.</li><li>Vérifier que le terme en $\dd t$ est nul : $M_t=M_0+\int_0^t\sigma\,\dd B$.</li><li>Vérifier $\sigma\in\mathcal L^2_T$ : adapté, continu, $\E\int_0^T\sigma^2\dd t\lt\infty$ (Fubini).</li></ol>`)}` },
    { id: "preuve", t: "Démonstration du théorème (à savoir rédiger)", tf: "", html: R`
${KEY(R`C’est exactement la question I de l’examen du 15/12/2025 : « montrer que la suite $(I_T(X^{(n)}))_n$ admet une limite unique $I_T(X)$ ». Plan : isométrie $\Rightarrow$ Cauchy dans $L^2(\Omega)$ $\Rightarrow$ limite par complétude $\Rightarrow$ unicité par suite entrelacée.`)}
${PROOF(R`<p><b>a) L’isométrie relie les normes.</b> Pour $X^{(n)}\in\mathcal E^2_T$ : $\|X^{(n)}\|^2:=\E\int_0^T(X^{(n)})^2\dd t=\sum_i\E[(X^{(n)}(t_i))^2]\Delta t_i=\E\big[I_T(X^{(n)})^2\big]$.</p>
<p><b>b) Cauchy.</b> Sur le raffinement commun, $X^{(m)}-X^{(n)}\in\mathcal E^2_T$ ; par linéarité et isométrie :
$$\E\big[(I_T(X^{(m)})-I_T(X^{(n)}))^2\big]=\E\int_0^T\big(X^{(m)}-X^{(n)}\big)^2\dd t\xrightarrow[m,n\to\infty]{}0,$$
car $(X^{(n)})$ converge vers $X$ dans $\mathcal L^2_T$, donc est de Cauchy. La suite $(I_T(X^{(n)}))$ est de Cauchy dans $L^2(\Omega)$.</p>
<p><b>c) Existence.</b> $L^2(\Omega,\F,\P)$ est complet (Riesz–Fischer) : la suite converge vers une v.a. $U$.</p>
<p><b>d) Unicité.</b> Si $(Y^{(n)})$ est une autre suite approximante, $I_T(Y^{(n)})\to V$. La suite entrelacée $Z^{(2k)}=X^{(2k)}$, $Z^{(2k+1)}=Y^{(2k+1)}$ converge aussi vers $X$, donc $I_T(Z^{(n)})\to W$ ; ses deux sous-suites convergent vers $U$ et $V$, d’où $U=W=V$. On pose $I_T(X):=U$.</p>
<p><b>e) Passage à la limite des propriétés.</b> La convergence $L^2$ permet d’intervertir limite et espérance (conditionnelle) : $\E[I_T(X)^2]=\lim\E[I_T(X^{(n)})^2]=\lim\E\int(X^{(n)})^2=\E\int X^2$ ; et $\E[I_T(X)\mid\F_s]=\lim I_s(X^{(n)})=I_s(X)$.</p>`, "Démonstration complète")}
${TRAP(R`Ce n’est pas la complétude de $\mathcal L^2_T$ (espace de <b>processus</b>) qui donne la limite des intégrales, mais celle de $L^2(\Omega)$ (espace de <b>variables aléatoires</b>). Celle de $\mathcal L^2_T$ sert à garantir que la limite $X$ reste un intégrande admissible.`)}` }
  ],
  defs: [
    { s: "intro", t: [R`Point d’évaluation de l’intégrale d’Itô`, ""], d: [R`Toujours à gauche : $\sum X(t_i)\Delta B_i$. Raisons : variation infinie de $B$ (la limite dépend du point) et non-anticipation (mesurabilité, stratégie de trading).`, ""] },
    { s: "simple", t: [R`Processus simple de $\mathcal E^2_T$`, ""], d: [R`$X^{(n)}=\sum_i\phi_i\1_{[t_i,t_{i+1}[}$ avec $\E[\phi_i^2]\lt\infty$ et $\phi_i$ $\F_{t_i}$-mesurable.`, ""] },
    { s: "simple", t: [R`Isométrie discrète`, ""], d: [R`$\E[I_T(X^{(n)})^2]=\sum_i\E[\phi_i^2]\Delta t_i=\E\int_0^T(X^{(n)})^2\dd t$ ; termes croisés nuls en conditionnant par $\F_{t_j}$.`, ""] },
    { s: "continu", t: [R`Espaces $\mathcal L^2_T$ et $\mathcal K^2_T$`, ""], d: [R`P.m. avec $\E\int_0^TX^2\lt\infty$ ($\mathcal L^2_T$, limite $L^2$, vraie martingale) ou $\int_0^TX^2\lt\infty$ p.s. ($\mathcal K^2_T$, limite en proba, martingale locale).`, ""] },
    { s: "continu", t: [R`Densité de $\mathcal E^2_T$`, ""], d: [R`Tout $X\in\mathcal L^2_T$ est limite dans $\mathcal L^2_T$ d’une suite de processus simples : $\E\int_0^T(X^{(n)}-X)^2\dd t\to0$.`, ""] },
    { s: "continu", t: [R`Isométrie d’Itô`, ""], d: [R`$\E\big[(\int_0^TX\dd B)^2\big]=\E\int_0^TX^2\dd t$ ; polarisée : $\E[\int X\dd B\int Y\dd B]=\E\int XY\dd t$.`, ""] },
    { s: "continu", t: [R`Propriété de martingale de l’intégrale`, ""], d: [R`Pour $X\in\mathcal L^2_T$ : $\E[\int_0^TX\dd B\mid\F_s]=\int_0^sX\dd B$ et $\E[\int_0^TX\dd B]=0$.`, ""] },
    { s: "continu", t: [R`Intégrale de Wiener`, ""], d: [R`$f$ déterministe : $\int_0^Tf\dd B\sim\Norm(0,\int_0^Tf^2\dd s)$, processus gaussien à accroissements indépendants.`, ""] },
    { s: "preuve", t: [R`Plan de la construction`, ""], d: [R`Isométrie $\Rightarrow$ $(I_T(X^{(n)}))$ de Cauchy dans $L^2(\Omega)$ $\Rightarrow$ limite (complétude de $L^2(\Omega)$) $\Rightarrow$ unicité (suite entrelacée) $\Rightarrow$ propriétés par passage à la limite.`, ""] }
  ],
  formulas: [
    { n: ["Définition (somme à gauche)", ""], f: R`$$\int_0^TX\,\dd B=\lim_{\|\Pi\|\to0}\sum_iX(t_i)\big(B(t_{i+1})-B(t_i)\big)$$` },
    { n: ["Espérance et isométrie", ""], f: R`$$\E\Big[\int_0^TX\,\dd B\Big]=0,\qquad \E\Big[\Big(\int_0^TX\,\dd B\Big)^2\Big]=\E\int_0^TX_t^2\,\dd t$$` },
    { n: ["Covariance de deux intégrales", ""], f: R`$$\E\Big[\int_0^TX\,\dd B\int_0^TY\,\dd B\Big]=\E\int_0^TX_tY_t\,\dd t$$` },
    { n: ["Intégrale de Wiener", ""], f: R`$$\int_0^Tf(s)\,\dd B_s\sim\Norm\Big(0,\int_0^Tf^2(s)\,\dd s\Big)$$` },
    { n: ["Sommes à gauche / droite / milieu", ""], f: R`$$\sum B_{t_i}\Delta B_i\to\tfrac12(B_T^2-T),\quad \sum B_{t_{i+1}}\Delta B_i\to\tfrac12(B_T^2+T),\quad \sum B_{m_i}\Delta B_i\to\tfrac12B_T^2$$` },
    { n: ["Brownien intégré", ""], f: R`$$\int_0^tB_s\,\dd s=\int_0^t(t-s)\,\dd B_s\sim\Norm\Big(0,\frac{t^3}{3}\Big)$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "continu", q: [R`Que vaut $\Var\big(\int_0^Tt\,\dd B_t\big)$ ?`, ""], o: [[R`$T^3/3$`, ""], [R`$T^2/2$`, ""], [R`$T^3$`, ""], [R`$T$`, ""]], e: R`Isométrie : $\int_0^Tt^2\dd t=T^3/3$. $T^2/2$ intègre $t$ au lieu de $t^2$ (oubli du carré).` },
    { lv: 3, s: "continu", q: [R`Que vaut $\E\Big[\big(\int_0^TB_t\,\dd B_t\big)^2\Big]$ ?`, ""], o: [[R`$T^2/2$`, ""], [R`$T^3/3$`, ""], [R`$T$`, ""], [R`$0$`, ""]], e: R`$\E\int_0^TB_t^2\dd t=\int_0^Tt\,\dd t=T^2/2$. Vérification : $\Var\big(\frac{B_T^2-T}{2}\big)=\frac{2T^2}{4}=\frac{T^2}{2}$ ✓. $0$ est l’espérance, pas le moment d’ordre 2.` },
    { lv: 3, s: "intro", q: [R`Vers quoi converge $\sum_iB(t_{i+1})\big(B(t_{i+1})-B(t_i)\big)$ dans $L^2$ ?`, ""], o: [[R`$\frac12(B_T^2+T)$`, ""], [R`$\frac12(B_T^2-T)$`, ""], [R`$\frac12B_T^2$`, ""], [R`$B_T^2$`, ""]], e: R`Somme à droite = somme à gauche $+\sum\Delta B_i^2\to\frac12(B_T^2-T)+T$. Ce n’est pas une intégrale d’Itô (espérance $T\neq0$).` },
    { lv: 2, s: "continu", q: [R`Laquelle de ces intégrales n’est <b>pas</b> une $\mathcal L^2_1$-intégrale d’Itô ?`, ""], o: [[R`$\int_0^1e^{B_t^2}\,\dd B_t$`, ""], [R`$\int_0^1e^{B_t}\,\dd B_t$`, ""], [R`$\int_0^1B_t\,\dd B_t$`, ""], [R`$\int_0^1t^2\,\dd B_t$`, ""]], e: R`$\E[e^{2B_t^2}]=\frac{1}{\sqrt{1-4t}}$ explose en $t=\frac14$ : $\E\int_0^1e^{2B_t^2}\dd t=\infty$. C’est seulement une $\mathcal K^2$-intégrale (trajectoires continues). Les autres : $\int e^{2t}\dd t$, $\int t\,\dd t$, $\int t^4\dd t$ finis.` },
    { lv: 4, s: "preuve", q: [R`Dans la construction de l’intégrale d’Itô, quelle propriété garantit que la suite de Cauchy $(I_T(X^{(n)}))_n$ a une limite ?`, ""], o: [[R`La complétude de $L^2(\Omega,\F,\P)$`, ""], [R`La complétude de $\mathcal L^2_T$`, ""], [R`La densité de $\mathcal E^2_T$ dans $\mathcal L^2_T$`, ""], [R`La continuité des trajectoires de $B$`, ""]], e: R`Les intégrales sont des <b>variables aléatoires</b> : c’est $L^2(\Omega)$ qui doit être complet. La densité sert à fabriquer la suite approximante ; la complétude de $\mathcal L^2_T$ sert pour l’intégrande limite.` },
    { lv: 3, s: "simple", q: [R`$\phi_0=0$, $\phi_1=B(t_1)$ sur $\{0,t_1,t_2\}$. Que vaut $\Var\big(I_{t_2}\big)=\Var\big(B(t_1)(B(t_2)-B(t_1))\big)$ ?`, ""], o: [[R`$t_1(t_2-t_1)$`, ""], [R`$t_1t_2$`, ""], [R`$t_1^2(t_2-t_1)$`, ""], [R`$0$`, ""]], e: R`Isométrie discrète : $\E[\phi_1^2]\Delta t_1=\E[B_{t_1}^2](t_2-t_1)=t_1(t_2-t_1)$. Cette variable n’est pas gaussienne (produit de deux gaussiennes indépendantes).` },
    { lv: 4, s: "continu", q: [R`$J=\int_0^Tt\,\dd B_t$. Que vaut $\Corr(J,B_T)$ ?`, ""], o: [[R`$\frac{\sqrt3}{2}$`, ""], [R`$\frac12$`, ""], [R`$\frac{1}{\sqrt3}$`, ""], [R`$1$`, ""]], e: R`Polarisation : $\Cov(J,B_T)=\int_0^Tt\cdot1\,\dd t=T^2/2$ ; $\Var J=T^3/3$, $\Var B_T=T$ : $\Corr=\frac{T^2/2}{\sqrt{T^4/3}}=\frac{\sqrt3}{2}$.` }
  ],
  open: [
    { lv: 4, s: "preuve", type: "explain", q: [R`(Examen 2025, I) Soit $X$ limite d’une suite de processus simples $X^{(n)}$ et $I_T(X^{(n)})=\sum_{i=0}^{n-1}X^{(n)}(t_i)\big(B(t_{i+1})-B(t_i)\big)$. Montrer que $(I_T(X^{(n)}))_n$ admet une limite unique $I_T(X)=\lim_nI_T(X^{(n)})$.`, ""], a: [
      [R`<b>Cadre.</b> $X\in\mathcal L^2_T$ (progressivement mesurable, $\E\int_0^TX^2\lt\infty$) et $X^{(n)}\in\mathcal E^2_T$ : $X^{(n)}(t_i)$ est $\F_{t_i}$-mesurable, de carré intégrable, et $\E\int_0^T(X^{(n)}-X)^2\dd t\to0$ (densité).`, ""],
      [R`<b>Isométrie discrète.</b> $\E[I_T(X^{(n)})^2]=\sum_i\E[X^{(n)}(t_i)^2]\Delta t_i$ : les termes croisés $i\lt j$ sont nuls en conditionnant par $\F_{t_j}$ (P4 pour $X^{(n)}(t_i)X^{(n)}(t_j)\Delta B_i$, P5 pour $\E[\Delta B_j]=0$), et les termes diagonaux valent $\E[X^{(n)}(t_i)^2]\Delta t_i$ en conditionnant par $\F_{t_i}$.`, ""],
      [R`<b>Cauchy.</b> Sur le raffinement commun, par linéarité et isométrie : $\E[(I_T(X^{(m)})-I_T(X^{(n)}))^2]=\E\int_0^T(X^{(m)}-X^{(n)})^2\dd t\le2\E\int(X^{(m)}-X)^2+2\E\int(X-X^{(n)})^2\to0$.`, ""],
      [R`<b>Existence.</b> $L^2(\Omega,\F,\P)$ est complet : la suite de Cauchy $(I_T(X^{(n)}))$ converge en moyenne quadratique vers une v.a. $U$.`, ""],
      [R`<b>Unicité.</b> Pour une autre suite $(Y^{(n)})$ de limite $V$, la suite entrelacée ($X^{(n)}$ pour $n$ pair, $Y^{(n)}$ pour $n$ impair) converge vers $X$, donc ses intégrales convergent vers $W$ ; ses sous-suites convergent vers $U$ et $V$ : $U=V=W$. On note $I_T(X)=\int_0^TX\,\dd B$.`, ""]],
      k: [[R`Hypothèses : non-anticipation, carré intégrable, densité`, ""], [R`Isométrie discrète démontrée (termes croisés nuls)`, ""], [R`Suite de Cauchy dans $L^2(\Omega)$`, ""], [R`Complétude de $L^2(\Omega)$`, ""], [R`Unicité par suite entrelacée`, ""]] },
    { lv: 3, s: "simple", type: "calc", q: [R`Démontrer l’isométrie de l’intégrale discrète : $\E\big[I_T(X^{(n)})^2\big]=\sum_i\E[\phi_i^2]\Delta t_i$.`, ""], a: [
      [R`$I_T^2=\sum_i\phi_i^2\Delta B_i^2+2\sum_{i\lt j}\phi_i\phi_j\Delta B_i\Delta B_j$.`, ""],
      [R`$\E[\phi_i^2\Delta B_i^2]=\E\big[\phi_i^2\E[\Delta B_i^2\mid\F_{t_i}]\big]=\E[\phi_i^2]\Delta t_i$ ($\phi_i^2$ connu en $t_i$, $\Delta B_i$ indépendant de $\F_{t_i}$).`, ""],
      [R`Pour $i\lt j$ : $t_{i+1}\le t_j$, donc $\phi_i\phi_j\Delta B_i$ est $\F_{t_j}$-mesurable et $\E[\phi_i\phi_j\Delta B_i\Delta B_j]=\E\big[\phi_i\phi_j\Delta B_i\E[\Delta B_j\mid\F_{t_j}]\big]=0$.`, ""]],
      k: [[R`Développement du carré`, ""], [R`Conditionner par $\F_{t_i}$ (diagonale)`, ""], [R`Conditionner par $\F_{t_j}$, le dernier (termes croisés)`, ""]] },
    { lv: 3, s: "intro", type: "calc", q: [R`En utilisant la définition (sommes à gauche), montrer que $\int_0^TB\,\dd B=\frac{B_T^2}{2}-\frac T2$.`, ""], a: [
      [R`Identité algébrique : $B_{t_i}\Delta B_i=\frac12\big(B_{t_{i+1}}^2-B_{t_i}^2\big)-\frac12\Delta B_i^2$.`, ""],
      [R`On somme (télescopage) : $S_n=\sum_iB_{t_i}\Delta B_i=\frac12B_T^2-\frac12\sum_i\Delta B_i^2$.`, ""],
      [R`$\sum_i\Delta B_i^2\to T$ dans $L^2$ (variation quadratique), donc $S_n\to\frac12(B_T^2-T)$ dans $L^2$. Vitesse : $\E[(S_n-\frac12(B_T^2-T))^2]=\frac14\Var(\sum\Delta B_i^2)=\frac{T^2}{2n}$ pour un pas régulier.`, ""]],
      k: [[R`Identité $ab=\frac12((a+b)^2-a^2-b^2)$`, ""], [R`Télescopage`, ""], [R`Variation quadratique`, ""]] },
    { lv: 3, s: "continu", type: "calc", q: [R`Montrer que $M_t=e^{t/2}\sin(B_t)$ est une martingale.`, ""], a: [
      [R`$f(t,x)=e^{t/2}\sin x$ : $\partial_tf=\frac12f$, $\partial_xf=e^{t/2}\cos x$, $\partial_{xx}f=-f$.`, ""],
      [R`Itô : $\dd M_t=\big(\frac12M_t-\frac12M_t\big)\dd t+e^{t/2}\cos(B_t)\,\dd B_t=e^{t/2}\cos(B_t)\,\dd B_t$.`, ""],
      [R`$\E\int_0^Te^{s}\cos^2(B_s)\dd s\le\int_0^Te^s\dd s\lt\infty$ : intégrande dans $\mathcal L^2_T$, donc $M$ est une vraie martingale.`, ""]],
      k: [[R`Terme en $\dd t$ nul`, ""], [R`Intégrande dans $\mathcal L^2_T$ (borne $e^s$)`, ""]] },
    { lv: 3, s: "continu", type: "calc", q: [R`Montrer que $X_t=\int_0^tB_s\,\dd s$ suit une loi $\Norm(0,t^3/3)$.`, ""], a: [
      [R`Règle du produit : $\dd(tB_t)=B_t\dd t+t\,\dd B_t$, donc $\int_0^tB_s\dd s=tB_t-\int_0^ts\,\dd B_s=\int_0^t(t-s)\,\dd B_s$.`, ""],
      [R`Intégrale de Wiener (intégrande déterministe) : gaussienne centrée de variance $\int_0^t(t-s)^2\dd s=\frac{t^3}{3}$.`, ""],
      [R`Variante : $\Var X_t=\int_0^t\int_0^t(u\wedge v)\,\dd u\,\dd v=\frac{t^3}{3}$ (Fubini).`, ""]],
      k: [[R`Réécriture en intégrale de Wiener`, ""], [R`Gaussianité`, ""], [R`Isométrie : $\int(t-s)^2$`, ""]] },
    { lv: 4, s: "continu", type: "case", q: [R`Pont brownien : $\dd X=\frac{X}{t-1}\dd t+\dd B$, $X_0=0$, $t\in[0,1[$. Vérifier que $X_t=(1-t)\int_0^t\frac{\dd B_s}{1-s}$, calculer $\E X_t$ et $\Cov(X_s,X_t)$, en déduire $X_t\to0$ quand $t\to1$.`, ""], a: [
      [R`Règle du produit avec $g(t)=1-t$ et $Y_t=\int_0^t\frac{\dd B_s}{1-s}$ : $\dd X=-Y\dd t+(1-t)\frac{\dd B}{1-t}=-\frac{X}{1-t}\dd t+\dd B=\frac{X}{t-1}\dd t+\dd B$ ✓.`, ""],
      [R`$\E X_t=0$ ; pour $s\le t$, isométrie : $\Cov(X_s,X_t)=(1-s)(1-t)\int_0^s\frac{\dd u}{(1-u)^2}=(1-s)(1-t)\big(\frac{1}{1-s}-1\big)=s(1-t)$.`, ""],
      [R`$\Var X_t=t(1-t)\to0$ quand $t\to1$ : $X_t\to0$ dans $L^2$. Le processus est « attaché » en $0$ aux deux bouts.`, ""]],
      k: [[R`Règle du produit`, ""], [R`Isométrie polarisée`, ""], [R`$\Cov=s(1-t)$`, ""], [R`Variance $\to0$`, ""]] }
  ],
  studies: [
    { lv: 4, t: ["Un brownien qui n’est pas une martingale", ""], intro: R`<p>$Z_t=B_t-\int_0^t\frac{B_u}{u}\dd u$. On admet que $Z$ est un MB (gaussien, continu, centré, covariance $s\wedge t$).</p>`, steps: [
      { q: [R`Calculer $\E[Z_t\mid\F_s]$ pour $s\lt t$, $\F$ filtration de $B$.`, ""], a: R`<p>$\E[Z_t\mid\F_s]=B_s-\int_0^s\frac{B_u}{u}\dd u-\int_s^t\frac{\E[B_u\mid\F_s]}{u}\dd u=Z_s-B_s\ln\frac ts$.</p>` },
      { q: [R`Conclure.`, ""], a: R`<p>$\E[Z_t\mid\F_s]\neq Z_s$ : $Z$ n’est pas une $(\F^B_t)$-martingale (il l’est pour sa propre filtration, plus petite). Être un MB est une propriété de <b>loi</b> ; être une martingale dépend de la <b>filtration</b>.</p>` }
    ] },
    { lv: 3, t: ["$\\int_0^T B_t^2\\,\\dd B_t$", ""], intro: R`<p>On étudie $I=\int_0^TB_t^2\,\dd B_t$.</p>`, steps: [
      { q: [R`Exprimer $I$ par Itô.`, ""], a: R`<p>$\dd(B^3)=3B^2\dd B+3B\,\dd t$ donc $I=\frac13B_T^3-\int_0^TB_t\,\dd t$.</p>` },
      { q: [R`Espérance et variance de $I$.`, ""], a: R`<p>$\E I=0$ (intégrale d’Itô, intégrande dans $\mathcal L^2_T$) ; $\Var I=\E\int_0^TB_t^4\dd t=\int_0^T3t^2\dd t=T^3$.</p>` }
    ] }
  ],
  exos: ["isometry"]
});
})();
