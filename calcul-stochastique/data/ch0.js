/* Chapitre 0 — Rappels de probabilités (boîte à outils)
   Sources : « Rappels de maths » (espérance conditionnelle, mesure et intégration, convergences) et parties I des chapitres 1 à 3.
   Tout le texte mathématique est en LaTeX ($…$ en ligne, $$…$$ centré) ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch0", num: 0, title: "Rappels de probabilités : la boîte à outils", fr: "",
  blurb: "Espérance conditionnelle (P1–P7, lemme de gel), lois gaussiennes et fonction génératrice, vecteurs gaussiens, inégalités et modes de convergence : tout ce que les démonstrations du cours utilisent sans le redire.",
  sections: [
    { id: "proba", t: "Espace de probabilité, mesurabilité, indépendance", tf: "", html: R`
${DEF("espace de probabilité", R`<p>Un triplet $(\Omega,\F,\P)$ : $\Omega$ l’univers, $\F$ une <b>tribu</b> (contient $\Omega$, stable par complémentaire et réunion dénombrable), $\P$ une mesure de probabilité ($\P(\Omega)=1$, $\sigma$-additive).</p>`)}
${DEF("variable aléatoire, tribu engendrée", R`<p>$X:\Omega\to\R$ est une v.a. si $X^{-1}(A)\in\F$ pour tout borélien $A$. $\sigma(X)=\{X^{-1}(A)\}$ est l’information contenue dans $X$. Une v.a. $Y$ est $\sigma(X)$-mesurable si et seulement si $Y=f(X)$ avec $f$ borélienne (Doob–Dynkin).</p>`)}
${DEF("indépendance", R`<p>$X\indep Y$ si $\P(X\in A,Y\in B)=\P(X\in A)\P(Y\in B)$ pour tous boréliens. Alors $\E[f(X)g(Y)]=\E[f(X)]\,\E[g(Y)]$ et $\Cov(X,Y)=0$.</p>`)}
${TRAP("$\\Cov(X,Y)=0$ n’implique pas l’indépendance : $X\\sim\\Norm(0,1)$ et $Y=X^2$ ont une covariance $\\E[X^3]=0$ mais $Y$ est une fonction de $X$. La réciproque est vraie seulement pour un <b>vecteur gaussien</b>.")}
${UL(R`<b>Presque sûrement</b> : vrai sauf sur un ensemble de probabilité nulle. Toutes les propriétés des trajectoires browniennes sont des énoncés p.s.`, R`<b>Bilinéarité</b> : $\Cov\big(\sum_i a_iX_i,\sum_j b_jY_j\big)=\sum_{i,j}a_ib_j\Cov(X_i,Y_j)$, d’où $\Var(X-Y)=\Var X+\Var Y-2\Cov(X,Y)$.`)}` },
    { id: "espcond", t: "Espérance conditionnelle", tf: "", html: R`
${DEF("espérance conditionnelle sachant une tribu", R`<p>Pour $X\in L^1$ et $\mathcal G\subset\F$, $\E[X\mid\mathcal G]$ est l’unique v.a. $Z$ (p.s.) telle que : (i) $Z$ est $\mathcal G$-mesurable ; (ii) $\E[Z\1_A]=\E[X\1_A]$ pour tout $A\in\mathcal G$. On note $\E_t[X]=\E[X\mid\F_t]$.</p><p>Dans $L^2$, c’est la <b>projection orthogonale</b> de $X$ sur les v.a. $\mathcal G$-mesurables : la meilleure prévision de $X$ avec l’information $\mathcal G$.</p>`)}
${PROP("les propriétés P1 à P7 (à citer dans les copies)", R`<ul>
<li><b>(P1) linéarité</b> : $\E[aX+bY\mid\mathcal G]=a\E[X\mid\mathcal G]+b\E[Y\mid\mathcal G]$.</li>
<li><b>(P2) espérance totale</b> : $\E\big[\E[X\mid\mathcal G]\big]=\E[X]$.</li>
<li><b>(P3) espérances itérées</b> : si $\mathcal G\subset\mathcal H$, $\E\big[\E[X\mid\mathcal H]\mid\mathcal G\big]=\E[X\mid\mathcal G]$ (la plus petite tribu l’emporte).</li>
<li><b>(P4) on sort ce qui est connu</b> : si $Y$ est $\mathcal G$-mesurable, $\E[XY\mid\mathcal G]=Y\,\E[X\mid\mathcal G]$ ; en particulier $\E[Y\mid\mathcal G]=Y$.</li>
<li><b>(P5) indépendance</b> : si $X\indep\mathcal G$, $\E[X\mid\mathcal G]=\E[X]$.</li>
<li><b>(P6) monotonie</b> : $X\le Y$ p.s. $\Rightarrow \E[X\mid\mathcal G]\le\E[Y\mid\mathcal G]$.</li>
<li><b>(P7) Jensen conditionnel</b> : $\varphi$ convexe $\Rightarrow \varphi\big(\E[X\mid\mathcal G]\big)\le\E[\varphi(X)\mid\mathcal G]$.</li></ul>`)}
${PROOF(R`<p><b>(P2)</b> : prendre $A=\Omega$ dans (ii). <b>(P5)</b> : $Z=\E[X]$ est constante donc $\mathcal G$-mesurable, et pour $A\in\mathcal G$, $\E[X\1_A]=\E[X]\P(A)=\E[Z\1_A]$ par indépendance ; on conclut par unicité. <b>(P3)</b> : $Z=\E[\E[X\mid\mathcal H]\mid\mathcal G]$ est $\mathcal G$-mesurable et pour $A\in\mathcal G\subset\mathcal H$, $\E[Z\1_A]=\E[\E[X\mid\mathcal H]\1_A]=\E[X\1_A]$.</p>`, "Démonstration de P2, P3, P5")}
${LEM("lemme de gel (ou de substitution)", R`<p>Si $U$ est $\mathcal G$-mesurable et $V$ indépendante de $\mathcal G$, alors pour $f$ mesurable (intégrable)
$$\E\big[f(U,V)\mid\mathcal G\big]=g(U),\qquad g(x)=\E\big[f(x,V)\big].$$
On « gèle » ce qui est connu, on intègre ce qui est indépendant.</p>`)}
${METH("calculer $\\E[X_{t}\\mid\\F_s]$", R`<ol><li><b>Décomposer</b> : $B_t=B_s+(B_t-B_s)$, valeur connue + accroissement indépendant de $\F_s$.</li><li><b>(P4)</b> sortir ce qui est $\F_s$-mesurable.</li><li><b>(P5)</b> remplacer ce qui est indépendant par son espérance (moments gaussiens).</li></ol>`)}
${TRAP("$\\E[X\\mid\\mathcal G]$ est une <b>variable aléatoire</b>, pas un nombre ; et $\\E[XY\\mid\\mathcal G]\\neq\\E[X\\mid\\mathcal G]\\,\\E[Y\\mid\\mathcal G]$ en général : (P4) exige qu’un des facteurs soit $\\mathcal G$-mesurable.")}` },
    { id: "gauss", t: "Loi normale, fonction génératrice, vecteurs gaussiens", tf: "", html: R`
${DEF("loi normale", R`<p>$X\sim\Norm(m,\sigma^2)$ a pour densité $\dfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-m)^2/(2\sigma^2)}$. Stabilité affine : $aX+b\sim\Norm(am+b,a^2\sigma^2)$ ; si $X\indep Y$ gaussiennes, $X+Y\sim\Norm(m_1+m_2,\sigma_1^2+\sigma_2^2)$.</p>`)}
${THM("fonction génératrice des moments d’une gaussienne", R`<p>Pour $X\sim\Norm(m,\sigma^2)$ et tout $\lambda\in\R$ :
$$\E\big[e^{\lambda X}\big]=\exp\Big(\lambda m+\frac{\lambda^2\sigma^2}{2}\Big).$$</p>`)}
${PROOF(R`<p>$\E[e^{\lambda X}]=\frac{1}{\sigma\sqrt{2\pi}}\int_\R e^{\lambda x-\frac{(x-m)^2}{2\sigma^2}}\dd x$. On complète le carré :
$$\lambda x-\frac{(x-m)^2}{2\sigma^2}=-\frac{\big(x-(m+\lambda\sigma^2)\big)^2}{2\sigma^2}+\lambda m+\frac{\lambda^2\sigma^2}{2}.$$
Le facteur restant est l’intégrale de la densité de $\Norm(m+\lambda\sigma^2,\sigma^2)$, qui vaut $1$.</p>`)}
${PROP("moments d’une gaussienne centrée $Z\\sim\\Norm(0,\\sigma^2)$", R`<p>$\E[Z^{2k+1}]=0$, $\E[Z^2]=\sigma^2$, $\E[Z^4]=3\sigma^4$, $\E[Z^6]=15\sigma^6$, et plus généralement $\E[Z^{2k}]=(2k-1)!!\,\sigma^{2k}$ ; $\E|Z|=\sigma\sqrt{2/\pi}$.</p><p>La f.g.m. engendre les moments : $\E[X^k]=M_X^{(k)}(0)$, et caractérise la loi.</p>`)}
${PROP("f.g.m. d’une somme indépendante", R`<p>Si $X_1,\dots,X_n$ sont indépendantes, $M_{X_1+\dots+X_n}(\lambda)=\prod_i M_{X_i}(\lambda)$. C’est ce qui donne la stabilité additive de la loi normale.</p>`)}
${DEF("vecteur gaussien", R`<p>$(X_1,\dots,X_n)$ est gaussien si toute combinaison linéaire $\sum a_iX_i$ est gaussienne. Sa loi est fixée par le vecteur moyenne et la matrice de covariance, et pour un vecteur gaussien : <b>covariance nulle $\iff$ indépendance</b>.</p>`)}
${KEY("La f.g.m. sert trois fois dans le cours : calculer $\\E[e^{\\sigma B_t}]=e^{\\sigma^2t/2}$ (martingale exponentielle, Black-Scholes), montrer qu’une loi est gaussienne (Markov, Lévy), et obtenir $\\E[Z^4]=3\\sigma^4$ (variation quadratique).")}` },
    { id: "ineg", t: "Inégalités et modes de convergence", tf: "", html: R`
${PROP("inégalités usuelles", R`<ul><li><b>Markov</b> : $X\ge0$, $a>0$ : $\P(X\ge a)\le \E[X]/a$.</li><li><b>Bienaymé–Tchebychev</b> : $\P(|X-\E X|\ge a)\le\Var(X)/a^2$.</li><li><b>Cauchy–Schwarz</b> : $\E[XY]^2\le\E[X^2]\E[Y^2]$, d’où $\E|X|\le\sqrt{\E[X^2]}$ et $L^2\subset L^1$.</li><li><b>Jensen</b> : $\varphi$ convexe : $\varphi(\E X)\le\E[\varphi(X)]$.</li></ul>`)}
${DEF("les quatre convergences", R`<ul><li>presque sûre : $\P(X_n\to X)=1$ ;</li><li>en moyenne quadratique ($L^2$) : $\E[(X_n-X)^2]\to0$ ;</li><li>en probabilité : $\P(|X_n-X|>\eps)\to0$ pour tout $\eps\gt0$ ;</li><li>en loi : $F_{X_n}(x)\to F_X(x)$ aux points de continuité de $F_X$.</li></ul>
$$\big(\text{p.s. ou } L^2\big)\Longrightarrow\text{probabilité}\Longrightarrow\text{loi}.$$`)}
${PROP("ce que transporte la convergence $L^2$", R`<p>Si $X_n\to X$ dans $L^2$ : $\E[X_n]\to\E[X]$, $\E[X_n^2]\to\E[X^2]$ et $\E[X_n\mid\mathcal G]\to\E[X\mid\mathcal G]$ dans $L^2$. Une limite $L^2$ de gaussiennes est gaussienne. $L^2(\Omega)$ est <b>complet</b> : toute suite de Cauchy converge (clé de la construction de l’intégrale d’Itô).</p>`)}
${THM("théorème central limite", R`<p>$(X_i)$ i.i.d. d’espérance $\mu$ et de variance $\sigma^2\in\,]0,\infty[$ : $\displaystyle \frac{X_1+\dots+X_n-n\mu}{\sigma\sqrt n}\xrightarrow{\ \mathcal L\ }\Norm(0,1)$.</p>`)}
${PROOF(R`<p>Avec $Y_i=(X_i-\mu)/\sigma$ : $M_Y(\lambda)=1+\frac{\lambda^2}{2}+o(\lambda^2)$. Par indépendance, $M_{V_n}(\lambda)=\big[M_Y(\lambda/\sqrt n)\big]^n=\big[1+\frac{\lambda^2/2}{n}+o(1/n)\big]^n\to e^{\lambda^2/2}$, f.g.m. de $\Norm(0,1)$ ; on conclut par le théorème de continuité de Lévy.</p>`, "Démonstration (par la f.g.m.)")}` }
  ],
  defs: [
    { s: "espcond", t: [R`Espérance conditionnelle $\E[X\mid\mathcal G]$`, ""], d: [R`Unique v.a. $Z$ (p.s.) telle que (i) $Z$ est $\mathcal G$-mesurable et (ii) $\E[Z\1_A]=\E[X\1_A]$ pour tout $A\in\mathcal G$. Dans $L^2$ : projection orthogonale de $X$ sur les v.a. $\mathcal G$-mesurables.`, ""] },
    { s: "espcond", t: [R`(P3) Espérances itérées`, ""], d: [R`Si $\mathcal G\subset\mathcal H$ : $\E\big[\E[X\mid\mathcal H]\mid\mathcal G\big]=\E[X\mid\mathcal G]$ — la plus petite tribu l’emporte. Cas particulier (P2) : $\E[\E[X\mid\mathcal G]]=\E[X]$.`, ""] },
    { s: "espcond", t: [R`(P4) et (P5)`, ""], d: [R`(P4) si $Y$ est $\mathcal G$-mesurable : $\E[XY\mid\mathcal G]=Y\E[X\mid\mathcal G]$. (P5) si $X\indep\mathcal G$ : $\E[X\mid\mathcal G]=\E[X]$.`, ""] },
    { s: "espcond", t: [R`Lemme de gel`, ""], d: [R`$U$ $\mathcal G$-mesurable, $V\indep\mathcal G$ : $\E[f(U,V)\mid\mathcal G]=g(U)$ avec $g(x)=\E[f(x,V)]$.`, ""] },
    { s: "espcond", t: [R`Jensen conditionnel (P7)`, ""], d: [R`Pour $\varphi$ convexe et $\varphi(X)$ intégrable : $\varphi\big(\E[X\mid\mathcal G]\big)\le\E[\varphi(X)\mid\mathcal G]$.`, ""] },
    { s: "gauss", t: [R`F.g.m. de $\Norm(m,\sigma^2)$`, ""], d: [R`$\E[e^{\lambda X}]=\exp\big(\lambda m+\lambda^2\sigma^2/2\big)$ pour tout $\lambda\in\R$ (preuve : compléter le carré).`, ""] },
    { s: "gauss", t: [R`Moments de $Z\sim\Norm(0,\sigma^2)$`, ""], d: [R`Moments impairs nuls, $\E[Z^2]=\sigma^2$, $\E[Z^4]=3\sigma^4$, $\E[Z^6]=15\sigma^6$, $\E|Z|=\sigma\sqrt{2/\pi}$.`, ""] },
    { s: "gauss", t: [R`Vecteur gaussien`, ""], d: [R`Toute combinaison linéaire des composantes est gaussienne. Loi fixée par moyenne et covariance ; pour un vecteur gaussien, covariance nulle $\iff$ indépendance.`, ""] },
    { s: "gauss", t: [R`Stabilité additive`, ""], d: [R`Si $X_i\sim\Norm(\mu_i,\sigma_i^2)$ sont <b>indépendantes</b>, $\sum X_i\sim\Norm\big(\sum\mu_i,\sum\sigma_i^2\big)$ (les variances s’additionnent, pas les écarts-types).`, ""] },
    { s: "ineg", t: [R`Hiérarchie des convergences`, ""], d: [R`(p.s. ou $L^2$) $\Rightarrow$ en probabilité $\Rightarrow$ en loi ; aucune réciproque en général.`, ""] },
    { s: "ineg", t: [R`Complétude de $L^2(\Omega)$`, ""], d: [R`Toute suite de Cauchy dans $L^2$ (i.e. $\E[(X_m-X_n)^2]\to0$) converge dans $L^2$ vers une limite unique.`, ""] }
  ],
  formulas: [
    { n: ["F.g.m. gaussienne", ""], f: R`$$X\sim\Norm(m,\sigma^2)\ \Rightarrow\ \E\big[e^{\lambda X}\big]=e^{\lambda m+\frac{\lambda^2\sigma^2}{2}}$$` },
    { n: ["Moments gaussiens centrés", ""], f: R`$$\E[Z^2]=\sigma^2,\quad \E[Z^4]=3\sigma^4,\quad \E[Z^6]=15\sigma^6,\quad \E|Z|=\sigma\sqrt{2/\pi}$$` },
    { n: ["Variance d’une différence", ""], f: R`$$\Var(X-Y)=\Var X+\Var Y-2\Cov(X,Y)$$` },
    { n: ["Espérances itérées", ""], f: R`$$\mathcal G\subset\mathcal H:\quad \E\big[\E[X\mid\mathcal H]\mid\mathcal G\big]=\E[X\mid\mathcal G],\qquad \E\big[\E[X\mid\mathcal G]\big]=\E[X]$$` },
    { n: ["Lemme de gel", ""], f: R`$$\E[f(U,V)\mid\mathcal G]=g(U),\qquad g(x)=\E[f(x,V)]$$`, d: ["$U$ connu à la date de conditionnement, $V$ indépendant.", ""] },
    { n: ["Espérance tronquée d’une log-normale", ""], f: R`$$Z\sim\Norm(0,1):\quad \E\big[e^{\sigma Z}\1_{\{Z\gt a\}}\big]=e^{\sigma^2/2}\,N(\sigma-a)$$`, d: ["Changement de variable $y=z-\\sigma$ : c’est le calcul de base de Black-Scholes.", ""] }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "espcond", q: [R`Soit $0\le s\le t$. Que vaut $\E\big[B_s(B_t-B_s)\mid\F_s\big]$ ?`, ""], o: [[R`$0$`, ""], [R`$B_s^2$`, ""], [R`$s$`, ""], [R`$B_s(t-s)$`, ""]], e: R`(P4) on sort $B_s$, puis (P5) $\E[B_t-B_s\mid\F_s]=\E[B_t-B_s]=0$. $B_s^2$ viendrait de $\E[B_sB_t\mid\F_s]$ ; $s$ est l’espérance non conditionnelle de $B_s^2$ ; $B_s(t-s)$ confond l’accroissement avec sa variance.` },
    { lv: 2, s: "gauss", q: [R`$Z\sim\Norm(0,4)$. Que vaut $\E[Z^4]$ ?`, ""], o: [[R`$48$`, ""], [R`$16$`, ""], [R`$12$`, ""], [R`$256$`, ""]], e: R`$\E[Z^4]=3\sigma^4$ avec $\sigma^2=4$ : $3\times16=48$. $16=\sigma^4$ oublie le facteur 3 ; $12=3\sigma^2$ confond variance et $\sigma^4$ ; $256=4^4$ prend la variance pour l’écart-type.` },
    { lv: 3, s: "gauss", q: [R`$X\sim\Norm(1,2)$. Que vaut $\E[e^{3X}]$ ?`, ""], o: [[R`$e^{12}$`, ""], [R`$e^{6}$`, ""], [R`$e^{3}$`, ""], [R`$e^{21}$`, ""]], e: R`$\E[e^{\lambda X}]=e^{\lambda m+\lambda^2\sigma^2/2}=e^{3+9\cdot2/2}=e^{12}$. $e^6$ oublie le carré de $\lambda$ ($3+\lambda\sigma^2/2$) ; $e^3$ oublie le terme de variance ; $e^{21}$ prend $\lambda^2\sigma^2$ sans le $1/2$.` },
    { lv: 3, s: "gauss", q: [R`$X,Y$ sont deux $\Norm(0,1)$ de covariance nulle. Que peut-on dire ?`, ""], o: [[R`Elles sont indépendantes si $(X,Y)$ est un vecteur gaussien, sinon pas forcément`, ""], [R`Elles sont toujours indépendantes, car deux gaussiennes décorrélées sont indépendantes`, ""], [R`Elles ne sont jamais indépendantes, car une covariance nulle ne suffit jamais`, ""], [R`$X+Y\sim\Norm(0,2)$ dans tous les cas, même sans hypothèse supplémentaire`, ""]], e: R`L’équivalence décorrélation–indépendance est une propriété des <b>vecteurs</b> gaussiens, pas des marginales. Contre-exemple : $Y=\varepsilon X$ avec $\varepsilon=\pm1$ indépendant. La somme n’est gaussienne que si le couple est gaussien.` },
    { lv: 4, s: "espcond", q: [R`$\mathcal G\subset\mathcal H$. Laquelle des égalités est fausse en général ?`, ""], o: [[R`$\E\big[\E[X\mid\mathcal G]\mid\mathcal H\big]=\E[X\mid\mathcal H]$`, ""], [R`$\E\big[\E[X\mid\mathcal H]\mid\mathcal G\big]=\E[X\mid\mathcal G]$`, ""], [R`$\E\big[\E[X\mid\mathcal G]\mid\mathcal H\big]=\E[X\mid\mathcal G]$`, ""], [R`$\E\big[\E[X\mid\mathcal H]\big]=\E[X]$`, ""]], e: R`Dans les deux sens c’est la <b>plus petite</b> tribu $\mathcal G$ qui gagne : $\E[X\mid\mathcal G]$ est $\mathcal H$-mesurable donc (P4) donne $\E[\E[X\mid\mathcal G]\mid\mathcal H]=\E[X\mid\mathcal G]$, et non $\E[X\mid\mathcal H]$. Les autres égalités sont (P3), (P4) et (P2).` },
    { lv: 3, s: "ineg", q: [R`Quelle implication est vraie ?`, ""], o: [[R`Convergence $L^2$ $\Rightarrow$ convergence en probabilité`, ""], [R`Convergence en loi $\Rightarrow$ convergence en probabilité`, ""], [R`Convergence en probabilité $\Rightarrow$ convergence $L^2$`, ""], [R`Convergence en probabilité $\Rightarrow$ convergence presque sûre`, ""]], e: R`Par Markov–Tchebychev, $\P(|X_n-X|\gt\eps)\le\E[(X_n-X)^2]/\eps^2\to0$. Les trois autres sont des réciproques fausses en général.` },
    { lv: 4, s: "gauss", q: [R`$Z\sim\Norm(0,1)$, $\sigma\gt0$, $a\in\R$. Que vaut $\E\big[e^{\sigma Z}\1_{\{Z\gt a\}}\big]$ ?`, ""], o: [[R`$e^{\sigma^2/2}N(\sigma-a)$`, ""], [R`$e^{\sigma^2/2}N(a-\sigma)$`, ""], [R`$e^{\sigma^2/2}\big(1-N(a)\big)$`, ""], [R`$N(\sigma-a)$`, ""]], e: R`$\int_a^\infty e^{\sigma z}\frac{e^{-z^2/2}}{\sqrt{2\pi}}\dd z=e^{\sigma^2/2}\int_a^\infty\frac{e^{-(z-\sigma)^2/2}}{\sqrt{2\pi}}\dd z=e^{\sigma^2/2}\P(Z\gt a-\sigma)=e^{\sigma^2/2}N(\sigma-a)$. $N(a-\sigma)$ inverse le sens ; $1-N(a)$ oublie le décalage de la moyenne ; la dernière oublie le facteur $e^{\sigma^2/2}$.` }
  ],
  open: [
    { lv: 2, s: "gauss", type: "calc", q: [R`Montrer que si $X\sim\Norm(\mu,\sigma^2)$, alors $\E[e^{\lambda X}]=\exp\big(\lambda\mu+\frac{\lambda^2\sigma^2}{2}\big)$.`, ""], a: [
      [R`Par le théorème de transfert : $\E[e^{\lambda X}]=\frac{1}{\sigma\sqrt{2\pi}}\int_\R\exp\Big(\lambda x-\frac{(x-\mu)^2}{2\sigma^2}\Big)\dd x$.`, ""],
      [R`On factorise par $-\frac{1}{2\sigma^2}$ et on complète le carré : $\lambda x-\frac{(x-\mu)^2}{2\sigma^2}=-\frac{(x-(\mu+\lambda\sigma^2))^2}{2\sigma^2}+\lambda\mu+\frac{\lambda^2\sigma^2}{2}$, car $(\mu+\lambda\sigma^2)^2-\mu^2=2\mu\lambda\sigma^2+\lambda^2\sigma^4$.`, ""],
      [R`On sort $e^{\lambda\mu+\lambda^2\sigma^2/2}$ ; il reste l’intégrale de la densité de $\Norm(\mu+\lambda\sigma^2,\sigma^2)$, égale à $1$. D’où le résultat.`, ""]],
      k: [[R`Théorème de transfert (intégrale contre la densité)`, ""], [R`Complétion du carré`, ""], [R`Reconnaître une densité gaussienne d’intégrale 1`, ""]] },
    { lv: 2, s: "gauss", type: "calc", q: [R`Montrer que la somme de $n$ gaussiennes indépendantes $X_i\sim\Norm(\mu_i,\sigma_i^2)$ est gaussienne, de moyenne $\sum\mu_i$ et de variance $\sum\sigma_i^2$.`, ""], a: [
      [R`Par indépendance, $\E[e^{\lambda S}]=\E\big[\prod_i e^{\lambda X_i}\big]=\prod_i\E[e^{\lambda X_i}]$.`, ""],
      [R`Chaque facteur vaut $e^{\lambda\mu_i+\lambda^2\sigma_i^2/2}$, donc $\E[e^{\lambda S}]=\exp\big(\lambda\sum\mu_i+\frac{\lambda^2}{2}\sum\sigma_i^2\big)$.`, ""],
      [R`On reconnaît la f.g.m. de $\Norm(\sum\mu_i,\sum\sigma_i^2)$ ; la f.g.m. caractérisant la loi, $S$ suit cette loi.`, ""]],
      k: [[R`Indépendance : espérance du produit = produit des espérances`, ""], [R`F.g.m. gaussienne`, ""], [R`La f.g.m. caractérise la loi`, ""]] },
    { lv: 3, s: "ineg", type: "explain", q: [R`Démontrer le théorème central limite (forme faible) par les fonctions génératrices.`, ""], a: [
      [R`On pose $Y_i=(X_i-\mu)/\sigma$, i.i.d., centrées réduites, et $V_n=\frac1{\sqrt n}\sum Y_i$.`, ""],
      [R`Développement à l’ordre 2 de la f.g.m. commune : $\Psi(\lambda)=1+\lambda\E[Y]+\frac{\lambda^2}{2}\E[Y^2]+o(\lambda^2)=1+\frac{\lambda^2}{2}+o(\lambda^2)$.`, ""],
      [R`Par indépendance : $\Psi_{V_n}(\lambda)=\Psi(\lambda/\sqrt n)^n=\big(1+\frac{\lambda^2/2}{n}+o(\frac1n)\big)^n\to e^{\lambda^2/2}$.`, ""],
      [R`$e^{\lambda^2/2}$ est la f.g.m. de $\Norm(0,1)$ ; par le théorème de continuité de Lévy, $V_n\to\Norm(0,1)$ en loi.`, ""]],
      k: [[R`Centrer-réduire`, ""], [R`DL de la f.g.m. à l’ordre 2`, ""], [R`$(1+x/n)^n\to e^x$`, ""], [R`Continuité de Lévy`, ""]] }
  ],
  studies: [
    { lv: 2, t: ["Calculs d’espérance conditionnelle gaussienne", ""], intro: R`<p>$B$ est un mouvement brownien, $0\le s\le t$, $\Delta=B_t-B_s\sim\Norm(0,t-s)$ indépendant de $\F_s$.</p>`, steps: [
      { q: [R`Calculer $\E[B_t^2\mid\F_s]$.`, ""], a: R`<p>$B_t^2=B_s^2+2B_s\Delta+\Delta^2$. Par (P4) et (P5) : $\E[B_t^2\mid\F_s]=B_s^2+2B_s\cdot0+(t-s)=B_s^2+t-s$.</p>` },
      { q: [R`Calculer $\E[e^{B_t}\mid\F_s]$.`, ""], a: R`<p>$e^{B_t}=e^{B_s}e^{\Delta}$ : $\E[e^{B_t}\mid\F_s]=e^{B_s}\E[e^\Delta]=e^{B_s+(t-s)/2}$ (f.g.m. avec $\lambda=1$).</p>` },
      { q: [R`Calculer $\E[B_t^3\mid\F_s]$ par le lemme de gel.`, ""], a: R`<p>$g(x)=\E[(x+\Delta)^3]=x^3+3x\E[\Delta^2]=x^3+3x(t-s)$ (moments impairs nuls). Donc $\E[B_t^3\mid\F_s]=B_s^3+3(t-s)B_s$.</p>` }
    ] }
  ],
  exos: ["gaussMgf"]
});
})();
