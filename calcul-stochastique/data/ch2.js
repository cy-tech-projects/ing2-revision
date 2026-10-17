/* Chapitre 2 — Processus de Markov, martingales (cours de T. Guillaume, « processus de Markov – martingales »).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch2", num: 2, title: "Processus de Markov et martingales", fr: "",
  blurb: "Processus, trajectoires, filtrations, modification et indistinguabilité, propriété de Markov et probabilités de transition (Chapman–Kolmogorov), martingales, sous- et surmartingales, processus gaussiens.",
  sections: [
    { id: "proc", t: "Processus, filtrations, régularité", tf: "", html: R`
${DEF("processus stochastique", R`<p>Une famille $(X(t))_{t\ge0}$ de v.a. sur $(\Omega,\F,\P)$ : une fonction de $(t,\omega)$. À $\omega$ fixé, $t\mapsto X(t,\omega)$ est une <b>trajectoire</b> ; régularité minimale usuelle : continue, càdlàg ou càglàd.</p>`)}
${DEF("filtration, processus adapté", R`<p>Une filtration $(\F_t)$ est une famille croissante de sous-tribus : $\F_s\subset\F_t$ pour $s\le t$ (l’information disponible à la date $t$). La filtration <b>naturelle</b> de $X$ est $\F_t=\sigma(X(s),s\le t)$. $X$ est <b>adapté</b> si $X(t)$ est $\F_t$-mesurable pour tout $t$ ; alors $\E[X(t)\mid\F_t]=X(t)$.</p><p>Conditions usuelles : $\F_0$ contient les négligeables (complète) et $\F_t=\F_{t^+}$ (continue à droite).</p>`)}
${DEF("modification, indistinguabilité", R`<p>$\tilde X$ est une <b>modification</b> de $X$ si $\P(X_t=\tilde X_t)=1$ pour tout $t$. Ils sont <b>indistinguables</b> si $\P(X_t=\tilde X_t\ \forall t)=1$ (plus fort : le « pour tout $t$ » est dans la probabilité). Pour des processus à trajectoires continues, les deux notions coïncident.</p>`)}
${THM("Kolmogorov–Čentsov", R`<p>Si $\E\big[|X_t-X_s|^p\big]\le C|t-s|^{1+q}$ pour des constantes $C,p,q\gt0$, alors $X$ admet une modification à trajectoires continues (même localement höldériennes). Pour le MB : $\E[(B_t-B_s)^4]=3|t-s|^2$.</p>`)}` },
    { id: "markov", t: "Processus de Markov et probabilités de transition", tf: "", html: R`
<p>Question centrale : à la date $t$, l’espérance de $X$ en $t+s$ dépend-elle de la trajectoire passée ? Un prix qui en dépendrait serait prévisible (signal exploitable) ; un prix totalement indépendant du présent serait trop chaotique. Le bon compromis : <b>sans mémoire, mais continu par rapport au présent</b>.</p>
${DEF("processus de Markov", R`<p>$X$ est de Markov si, pour tout $s\ge0$, la loi de $X(t+s)$ sachant $\F_t$ est égale à la loi de $X(t+s)$ sachant $X(t)$ :
$$\E\big[f(X(t+s))\mid\F_t\big]=\E\big[f(X(t+s))\mid X(t)\big]\quad\text{pour toute } f \text{ borélienne bornée.}$$
« Le futur ne dépend du passé qu’à travers le présent » (forme faible de l’efficience : l’analyse technique ne bat pas le marché).</p>`)}
${PROP("accroissements indépendants $\\Rightarrow$ Markov", R`<p>Si $X(t)-X(s)$ et $X(s)-X(r)$ sont indépendants pour tous $r\le s\le t$, alors $X$ est de Markov : $X(t+s)=X(t)+\Delta$ avec $\Delta\indep\F_t$.</p>`)}
${TRAP(R`La réciproque est fausse : le processus d’Ornstein–Uhlenbeck $\dd X=-\theta X\,\dd t+\sigma\,\dd B$ est markovien mais ses accroissements dépendent du niveau courant.`)}
${DEF("processus additif, homogène", R`<p><b>Additif</b> : $X(0)=0$ p.s. et accroissements mutuellement indépendants. <b>Homogène</b> : la loi de $X(t)-X(s)$ ne dépend que de $t-s$. Le MB et le processus de Poisson sont additifs, homogènes, donc markoviens.</p>`)}
${DEF("probabilité (densité) de transition", R`<p>$p(s,x;t,y)=\P\big(X(t)\in\dd y\mid X(s)\in\dd x\big)$ ; $(s,x)$ : variables <i>backward</i>, $(t,y)$ : variables <i>forward</i>. Si $X$ est homogène, $p(s,x;t,y)=p(0,x;t-s,y)$ ; si $X$ est markovien, tout l’historique disparaît du conditionnement.</p>`)}
${THM("équation de Chapman–Kolmogorov", R`<p>Pour $s\le u\le t$ :
$$p(s,x;t,A)=\int_\R p(s,x;u,y)\,p(u,y;t,A)\,\dd y .$$
On passe par un point intermédiaire $y$ à la date $u$ et on intègre sur tous les $y$ ; autorisé parce que le processus est sans mémoire (en temps discret : $P_{s,t}=P_{s,u}P_{u,t}$).</p>`)}
<p>Pour le MB : $p(s,x;t,y)=\frac{1}{\sqrt{2\pi(t-s)}}e^{-\frac{(y-x)^2}{2(t-s)}}$ ; Chapman–Kolmogorov dit que la convolée de deux gaussiennes de variances $u-s$ et $t-u$ est une gaussienne de variance $t-s$.</p>` },
    { id: "mart", t: "Martingales, sous- et surmartingales", tf: "", html: R`
<p>Markov ne suffit pas : $\E_t[X(t+s)]\gt X(t)$ serait une tendance à la hausse, $\lt X(t)$ une tendance à la baisse. Un processus sans tendance vérifie $\E_t[X(t+s)]=X(t)$.</p>
${DEF("martingale", R`<p>$X$ est une $\F_t$-martingale si :</p><ol><li>$\E|X(t)|\lt\infty$ pour tout $t$ (intégrable) ;</li><li>$X$ est $\F_t$-adapté ;</li><li>$\E[X(t)\mid\F_s]=X(s)$ p.s. pour $0\le s\le t$.</li></ol>`)}
${UL(R`Si $\F_t$ est la filtration naturelle de $X$, (2) est automatique.`, R`Conséquence : $\E[X(t)]=\E[X(0)]$ (prendre l’espérance de (3) avec $s=0$, P2) — une martingale est constante en moyenne.`, R`La propriété <b>dépend de la filtration</b> : un initié (filtration plus riche) ne voit plus une martingale là où le marché en voit une.`)}
${DEF("sous-martingale, surmartingale", R`<p>Avec (1) et (2) : <b>sous-martingale</b> si $\E[X(t)\mid\F_s]\ge X(s)$ (tendance à la hausse) ; <b>surmartingale</b> si $\E[X(t)\mid\F_s]\le X(s)$ (tendance à la baisse). Une martingale est à la fois sous- et surmartingale.</p>`)}
${TRAP(R`Une <b>sous</b>-martingale <b>monte</b> en moyenne : c’est $X(s)$ qui est <i>en dessous</i> de $\E[X(t)\mid\F_s]$. L’espérance d’une surmartingale est décroissante, celle d’une sous-martingale croissante.`)}
${PROP("image convexe d’une martingale", R`<p>Si $X$ est une martingale et $\varphi$ convexe avec $\varphi(X_t)$ intégrable, $\varphi(X_t)$ est une sous-martingale : $X_t^2$, $|X_t|$, $e^{\lambda X_t}$, $(X_t-K)^+$.</p>`)}
${PROOF(R`<p>Jensen conditionnel (P7) : $\E[\varphi(X_{t+s})\mid\F_t]\ge\varphi\big(\E[X_{t+s}\mid\F_t]\big)=\varphi(X_t)$.</p>`)}
${KEY(R`En finance, les options sont évaluées sous une <b>probabilité martingale équivalente</b> $\Q$ : les prix actualisés y sont des martingales et $\text{prix}_0=\E^{\Q}[e^{-rT}H]$. Théorème fondamental : absence d’arbitrage $\iff$ existence d’une probabilité martingale équivalente.`)}
${PROP("résultats complémentaires (à connaître de nom)", R`<ul><li><b>Arrêt de Doob</b> : $\tau$ temps d’arrêt borné ($\{\tau\le t\}\in\F_t$) $\Rightarrow\E[X_\tau]=\E[X_0]$.</li><li><b>Inégalité maximale de Doob</b> : $\P(\sup_{s\le t}|X_s|\ge\lambda)\le\E[X_t^2]/\lambda^2$.</li><li><b>Doob–Meyer</b> : une sous-martingale s’écrit $M_t+A_t$ ($M$ martingale, $A$ croissant) ; ex. $B_t^2=(B_t^2-t)+t$.</li></ul>`)}` },
    { id: "gaussp", t: "Processus gaussiens", tf: "", html: R`
${DEF("processus gaussien", R`<p>$X$ est gaussien si toute combinaison $a_1X(t_1)+\dots+a_nX(t_n)$ est normalement distribuée (tout vecteur $(X(t_1),\dots,X(t_n))$ est gaussien).</p>`)}
<p>Sa loi est entièrement déterminée par $m(t)=\E[X(t)]$ et $K(s,t)=\Cov(X(s),X(t))$, et décorrélation $\iff$ indépendance. Le MB : $m=0$, $K(s,t)=s\wedge t$.</p>
${TRAP(R`« À accroissements gaussiens » est plus faible que « processus gaussien » : il faut aussi l’indépendance des accroissements pour conclure (preuve par récurrence du chapitre 1).`)}` }
  ],
  defs: [
    { s: "proc", t: [R`Filtration`, ""], d: [R`Famille croissante de sous-tribus $(\F_t)$ : $\F_s\subset\F_t$ pour $s\le t$ ; naturelle si $\F_t=\sigma(X_s,s\le t)$.`, ""] },
    { s: "proc", t: [R`Modification / indistinguabilité`, ""], d: [R`Modification : $\forall t,\ \P(X_t=\tilde X_t)=1$. Indistinguables : $\P(\forall t,\ X_t=\tilde X_t)=1$. Équivalent pour des trajectoires continues.`, ""] },
    { s: "proc", t: [R`Critère de Kolmogorov–Čentsov`, ""], d: [R`$\E[|X_t-X_s|^p]\le C|t-s|^{1+q}\Rightarrow$ $X$ admet une modification continue (localement höldérienne).`, ""] },
    { s: "markov", t: [R`Processus de Markov`, ""], d: [R`$\E[f(X_{t+s})\mid\F_t]=\E[f(X_{t+s})\mid X_t]$ pour toute $f$ borélienne bornée : le futur ne dépend du passé qu’à travers le présent.`, ""] },
    { s: "markov", t: [R`Accroissements indépendants et Markov`, ""], d: [R`Accroissements indépendants $\Rightarrow$ Markov ; réciproque fausse (Ornstein–Uhlenbeck).`, ""] },
    { s: "markov", t: [R`Équation de Chapman–Kolmogorov`, ""], d: [R`$p(s,x;t,A)=\int_\R p(s,x;u,y)\,p(u,y;t,A)\,\dd y$ pour $s\le u\le t$.`, ""] },
    { s: "mart", t: [R`Martingale`, ""], d: [R`(i) $\E|X_t|\lt\infty$ ; (ii) $X$ adapté ; (iii) $\E[X_t\mid\F_s]=X_s$ p.s. pour $s\le t$. Conséquence : $\E[X_t]=\E[X_0]$.`, ""] },
    { s: "mart", t: [R`Sous-martingale / surmartingale`, ""], d: [R`Sous : $\E[X_t\mid\F_s]\ge X_s$ (tendance haussière). Sur : $\E[X_t\mid\F_s]\le X_s$ (tendance baissière).`, ""] },
    { s: "mart", t: [R`Fonction convexe d’une martingale`, ""], d: [R`$\varphi$ convexe, $\varphi(X_t)$ intégrable : $\varphi(X_t)$ est une sous-martingale (Jensen conditionnel).`, ""] },
    { s: "mart", t: [R`Critère surmartingale → martingale`, ""], d: [R`Une surmartingale sur $[0,T]$ est une martingale si et seulement si $\E[X_T]=\E[X_0]$.`, ""] },
    { s: "gaussp", t: [R`Processus gaussien`, ""], d: [R`Toute combinaison linéaire finie des $X(t_i)$ est gaussienne ; loi déterminée par $m(t)$ et $K(s,t)$.`, ""] }
  ],
  formulas: [
    { n: ["Propriété de Markov", ""], f: R`$$\E\big[f(X_{t+s})\mid\F_t\big]=\E\big[f(X_{t+s})\mid X_t\big]$$` },
    { n: ["Chapman–Kolmogorov", ""], f: R`$$p(s,x;t,A)=\int_\R p(s,x;u,y)\,p(u,y;t,A)\,\dd y,\qquad s\le u\le t$$` },
    { n: ["Densité de transition du MB", ""], f: R`$$p(s,x;t,y)=\frac{1}{\sqrt{2\pi(t-s)}}\exp\Big(-\frac{(y-x)^2}{2(t-s)}\Big)$$` },
    { n: ["Martingale / sous / sur", ""], f: R`$$\E[X_t\mid\F_s]=X_s\quad(\text{mart.}),\qquad \ge X_s\ (\text{sous}),\qquad \le X_s\ (\text{sur})$$` },
    { n: ["F.g.m. d’une somme indépendante", ""], f: R`$$M_{X_1+\dots+X_n}(\lambda)=\prod_{i=1}^n M_{X_i}(\lambda)$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "mart", q: [R`$X$ est une martingale et $f$ une fonction déterministe <b>croissante</b>. Le processus $Y_t=X_t+f(t)$ est :`, ""], o: [[R`une sous-martingale`, ""], [R`une surmartingale`, ""], [R`une martingale`, ""], [R`ni l’un ni l’autre en général`, ""]], e: R`$\E[Y_{t+s}\mid\F_t]=X_t+f(t+s)\ge X_t+f(t)=Y_t$ : sous-martingale (tendance à la hausse). La « sous »-martingale monte : piège du vocabulaire.` },
    { lv: 2, s: "mart", q: [R`Lequel de ces processus est une sous-martingale si $X$ est une martingale ?`, ""], o: [[R`$|X_t|$`, ""], [R`$-X_t^2$`, ""], [R`$\sqrt{|X_t|}$`, ""], [R`$\min(X_t,0)$`, ""]], e: R`$|x|$ est convexe : Jensen conditionnel donne une sous-martingale. $-x^2$, $\sqrt{|x|}$ et $\min(x,0)$ ne sont pas convexes (les deux derniers sont concaves par morceaux ; $-x^2$ est concave donc donne une surmartingale).` },
    { lv: 3, s: "markov", q: [R`Quelle affirmation est vraie ?`, ""], o: [[R`Un processus à accroissements indépendants est markovien, mais un processus markovien n’a pas forcément des accroissements indépendants`, ""], [R`Un processus markovien a toujours des accroissements indépendants, la réciproque étant fausse`, ""], [R`Markov et accroissements indépendants sont deux propriétés équivalentes, l’une entraînant l’autre dans les deux sens`, ""], [R`Un processus de Markov est toujours une martingale par rapport à sa filtration naturelle, puisqu’il n’a pas de mémoire`, ""]], e: R`AI $\Rightarrow$ Markov ; Ornstein–Uhlenbeck est un contre-exemple à la réciproque. Markov n’implique pas martingale : $\mu t+B_t$ est markovien avec une tendance.` },
    { lv: 3, s: "proc", q: [R`Que dit l’indistinguabilité de $X$ et $\tilde X$ ?`, ""], o: [[R`$\P(X_t=\tilde X_t\ \text{pour tout } t)=1$`, ""], [R`$\P(X_t=\tilde X_t)=1$ pour tout $t$ pris séparément`, ""], [R`$X_t$ et $\tilde X_t$ ont la même loi pour tout $t$`, ""], [R`$\E[X_t]=\E[\tilde X_t]$ pour tout $t$`, ""]], e: R`L’indistinguabilité met le « pour tout $t$ » à l’intérieur de la probabilité ; la deuxième option est la définition (plus faible) d’une modification ; les deux dernières sont encore plus faibles.` },
    { lv: 4, s: "mart", q: [R`$X$ est une surmartingale sur $[0,T]$ avec $\E[X_T]=\E[X_0]$. Alors :`, ""], o: [[R`$X$ est une martingale sur $[0,T]$`, ""], [R`$X$ est une sous-martingale stricte`, ""], [R`$X$ est constant`, ""], [R`On ne peut rien conclure de plus sans hypothèse supplémentaire`, ""]], e: R`L’espérance d’une surmartingale est décroissante. Si l’inégalité $\E[X_t\mid\F_s]\le X_s$ était stricte sur un ensemble de probabilité positive, on aurait $\E[X_T]\le\E[X_t]\lt\E[X_s]\le\E[X_0]$, contradiction. Donc martingale (pas forcément constante).` },
    { lv: 3, s: "markov", q: [R`Pour le MB, $p(0,x;t,y)$ vaut :`, ""], o: [[R`$\frac{1}{\sqrt{2\pi t}}e^{-(y-x)^2/(2t)}$`, ""], [R`$\frac{1}{\sqrt{2\pi t}}e^{-(y-x)^2/t}$`, ""], [R`$\frac{1}{2\pi t}e^{-(y-x)^2/(2t)}$`, ""], [R`$\frac{1}{\sqrt{2\pi}}e^{-(y-x)^2/2}$`, ""]], e: R`Densité de $\Norm(x,t)$ : constante $1/\sqrt{2\pi t}$ et exposant $-(y-x)^2/(2t)$. La dernière option oublie que la variance vaut $t$.` },
    { lv: 4, s: "mart", q: [R`$X_t=B_t$ est une martingale pour sa filtration naturelle $\F_t$. Pour la filtration $\mathcal H_t=\F_{t+1}$ :`, ""], o: [[R`$B$ est adapté et intégrable mais n’est pas une martingale`, ""], [R`$B$ reste une martingale car il est adapté et intégrable`, ""], [R`$B$ n’est pas adapté à $\mathcal H_t$`, ""], [R`$B$ devient une surmartingale stricte`, ""]], e: R`$B_t$ est $\F_{t+1}$-mesurable donc adapté, mais $\E[B_t\mid\mathcal H_s]=B_t\neq B_s$ dès que $t\le s+1$ : l’information future détruit la propriété (délit d’initié). Ni sur- ni sous-martingale en général.` }
  ],
  open: [
    { lv: 2, s: "mart", type: "calc", q: [R`Soit $X$ une martingale et $\varphi$ convexe avec $\varphi(X_t)$ intégrable. Montrer que $Y_t=\varphi(X_t)$ est une sous-martingale.`, ""], a: [
      [R`Intégrabilité : par hypothèse. Adaptation : $Y_t$ est une fonction borélienne de $X_t$, qui est $\F_t$-mesurable.`, ""],
      [R`Jensen conditionnel : $\E[Y_{t+s}\mid\F_t]=\E[\varphi(X_{t+s})\mid\F_t]\ge\varphi\big(\E[X_{t+s}\mid\F_t]\big)$.`, ""],
      [R`Propriété de martingale : $\varphi\big(\E[X_{t+s}\mid\F_t]\big)=\varphi(X_t)=Y_t$. Donc $\E[Y_{t+s}\mid\F_t]\ge Y_t$.`, ""],
      [R`Application : $X_t^2$, $|X_t|$, $e^{\lambda X_t}$ et $(X_t-K)^+$ (un call !) sont des sous-martingales.`, ""]],
      k: [[R`Vérifier intégrabilité et adaptation`, ""], [R`Jensen conditionnel (sens de l’inégalité)`, ""], [R`Propriété de martingale`, ""]] },
    { lv: 2, s: "mart", type: "calc", q: [R`Soit $X$ une martingale et $f$ déterministe, croissante, intégrable. Montrer que $Y_t=X_t+f(t)$ est une sous-martingale.`, ""], a: [
      [R`$\E|Y_t|\le\E|X_t|+|f(t)|\lt\infty$ ; $Y$ est adapté.`, ""],
      [R`$\E[Y_{t+s}\mid\F_t]=\E[X_{t+s}\mid\F_t]+\E[f(t+s)\mid\F_t]=X_t+f(t+s)$, car $f(t+s)$ est une constante (P4).`, ""],
      [R`$f$ croissante : $f(t+s)\ge f(t)$, d’où $\E[Y_{t+s}\mid\F_t]\ge Y_t$. ($f$ décroissante : surmartingale ; constante : martingale.)`, ""]],
      k: [[R`Linéarité (P1)`, ""], [R`Espérance conditionnelle d’une constante`, ""], [R`Croissance de $f$`, ""]] },
    { lv: 3, s: "mart", type: "explain", q: [R`Montrer qu’une surmartingale $X$ sur $[0,T]$ est une martingale si et seulement si $\E[X_T]=\E[X_0]$.`, ""], a: [
      [R`($\Rightarrow$) Si $X$ est une martingale, $\E[X_T]=\E[\E[X_T\mid\F_0]]=\E[X_0]$.`, ""],
      [R`($\Leftarrow$) Par l’absurde : s’il existe $s\lt t$ avec $\E[X_t\mid\F_s]\lt X_s$ sur un ensemble de probabilité $\gt0$, en prenant l’espérance (P2) : $\E[X_t]\lt\E[X_s]$.`, ""],
      [R`L’espérance d’une surmartingale est décroissante : $\E[X_T]\le\E[X_t]\lt\E[X_s]\le\E[X_0]$, ce qui contredit $\E[X_T]=\E[X_0]$.`, ""],
      [R`Donc $\E[X_t\mid\F_s]=X_s$ p.s. pour tous $s\le t$ : $X$ est une martingale.`, ""]],
      k: [[R`Sens direct par (P2)`, ""], [R`Raisonnement par l’absurde`, ""], [R`Espérance d’une surmartingale décroissante`, ""]] },
    { lv: 3, s: "markov", type: "calc", q: [R`Montrer que si $X$ est de Markov (à densités), $\E\big[\E[X_t\mid\F_s]\big]=\E[X_t]$ pour $s\le t$.`, ""], a: [
      [R`Markov : $\E[X_t\mid\F_s]=\E[X_t\mid X_s]$. Avec $Y=X_t$, $Z=X_s$ : $\E[\E[Y\mid Z]]=\int\big(\int y f_{Y\mid Z}(y\mid z)\dd y\big)f_Z(z)\dd z$.`, ""],
      [R`$f_{Y\mid Z}=f_{Y,Z}/f_Z$ : le facteur $f_Z$ se simplifie, il reste $\iint y\,f_{Y,Z}(y,z)\,\dd y\,\dd z$.`, ""],
      [R`Fubini, puis intégration en $z$ : $\int y\,f_Y(y)\,\dd y=\E[Y]=\E[X_t]$. (C’est (P2), qui vaut d’ailleurs sans l’hypothèse de Markov.)`, ""]],
      k: [[R`Densité conditionnelle = conjointe / marginale`, ""], [R`Fubini`, ""], [R`Densité marginale par intégration`, ""]] }
  ],
  studies: [
    { lv: 2, t: ["Trois régimes : $\\mu t+\\sigma B_t$", ""], intro: R`<p>$X_t=\mu t+\sigma B_t$, $\F_t$ filtration naturelle de $B$, $s\le t$.</p>`, steps: [
      { q: [R`Calculer $\E[X_t\mid\F_s]$.`, ""], a: R`<p>$\mu t+\sigma\E[B_t\mid\F_s]=\mu t+\sigma B_s=X_s+\mu(t-s)$.</p>` },
      { q: [R`Selon le signe de $\mu$, conclure.`, ""], a: R`<p>$\mu\gt0$ : sous-martingale ; $\mu=0$ : martingale ; $\mu\lt0$ : surmartingale. Intégrabilité : $\E|X_t|\le|\mu|t+\sigma\sqrt t$.</p>` },
      { q: [R`$X$ est-il de Markov ?`, ""], a: R`<p>Oui : ses accroissements $\mu(t-s)+\sigma(B_t-B_s)$ sont indépendants du passé. Markov n’empêche pas une tendance.</p>` }
    ] }
  ],
  exos: ["regime"]
});
})();
