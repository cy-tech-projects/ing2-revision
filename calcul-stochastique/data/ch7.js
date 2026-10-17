/* Chapitre 7 — Caractérisation de Lévy du MB et théorème de Girsanov (cours « 8 caractérisation Levy » et « 9 Girsanov »).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch7", num: 7, title: "Caractérisation de Lévy et théorème de Girsanov", fr: "",
  blurb: "Une martingale continue issue de 0 de variation quadratique $t$ est un MB (Lévy) ; changement de probabilité par la densité $L_t=e^{\\int\\theta\\dd B-\\frac12\\int\\theta^2\\dd s}$ et nouveau brownien $B_t-\\int\\theta\\dd s$ (Girsanov), Novikov, version multidimensionnelle et décorrélation.",
  sections: [
    { id: "levy", t: "Caractérisation de Lévy du mouvement brownien", tf: "", html: R`
${THM("caractérisation de Lévy", R`<p>Une martingale $M$ à trajectoires continues telle que $M(0)=0$ et $[M,M](t)=t$ pour tout $t\ge0$ est un mouvement brownien centré.</p>`)}
<p>Un MB vérifie (i) continuité, $B_0=0$ ; (ii) martingale, $[B,B]_t=t$ ; (iii) $B_t-B_s\sim\Norm(0,t-s)$ ; (iv) accroissements disjoints indépendants. Il s’agit de montrer que (i)+(ii) entraînent (iii) et (iv).</p>
${LEM("1", R`<p>Si $M$ est une martingale continue issue de $0$ avec $[M,M]_t=t$, alors $X_t=\exp\big(\theta M_t-\frac{\theta^2t}{2}\big)$ est une martingale pour la filtration naturelle de $M$.</p>`)}
${PROOF(R`<p>Itô avec $f(t,x)=e^{\theta x-\theta^2t/2}$ et $(\dd M)^2=\dd t$ : $\dd f=\big(-\frac{\theta^2}{2}f+\frac{\theta^2}{2}f\big)\dd t+\theta f\,\dd M=\theta f\,\dd M$. En intégrant sur $[s,t]$ et en conditionnant par $\F_s$ : $\E[X_t\mid\F_s]=X_s+\theta\E\big[\int_s^tX_u\,\dd M_u\mid\F_s\big]=X_s$ (l’intégrale stochastique par rapport à la martingale $M$ est d’espérance conditionnelle nulle).</p>`)}
${PROP("(iii) : loi des accroissements", R`<p>Du lemme 1 : $\E\big[e^{\theta(M_t-M_s)}\mid\F_s\big]=e^{\theta^2(t-s)/2}$. En prenant l’espérance : $\E[e^{\theta(M_t-M_s)}]=e^{\theta^2(t-s)/2}$ pour tout $\theta$, f.g.m. de $\Norm(0,t-s)$.</p>`)}
${LEM("2", R`<p>Si tout accroissement $M_t-M_s$ est indépendant de $\F_s$, les accroissements sur des intervalles disjoints sont indépendants : pour $t_1\le t_2\le t_3$, $\E[(M_{t_2}-M_{t_1})(M_{t_3}-M_{t_2})]=\E\big[(M_{t_2}-M_{t_1})\E[M_{t_3}-M_{t_2}\mid\F_{t_2}]\big]=\E[M_{t_2}-M_{t_1}]\,\E[M_{t_3}-M_{t_2}]$.</p>`)}
${PROP("(iv)", R`<p>$\E[e^{\theta(M_t-M_s)}\mid\F_s]=e^{\theta^2(t-s)/2}=\E[e^{\theta(M_t-M_s)}]$ : la loi conditionnelle ne dépend pas de $\F_s$, l’accroissement est indépendant de $\F_s$ ; le lemme 2 conclut.</p>`)}
${KEY(R`Usage : montrer qu’un processus est un MB sans calculer de loi — il suffit d’une martingale continue issue de $0$ avec $\dd\langle M\rangle_t=\dd t$. Exemples : $W=\int\mathrm{sgn}(X)\,\dd X$ (Tanaka) ; $\rho B_1+\sqrt{1-\rho^2}B_2$ ; le nouveau brownien de Girsanov.`)}` },
    { id: "girsanov", t: "Le théorème de Girsanov", tf: "", html: R`
${THM("Girsanov", R`<p>Soit $B$ un MB sur $(\Omega,\F,\F_t,\P)$ et
$$L_t=\exp\Big(\pm\int_0^t\theta(s)\,\dd B(s)-\frac12\int_0^t\theta^2(s)\,\dd s\Big),$$
$\theta$ continue non aléatoire. Alors $L_t$ est positive, d’espérance $1$, et c’est une $\P$-martingale. La mesure $\P^{(L)}$ définie par $\E_{\P}[L_t\1_A]=\E_{\P^{(L)}}[\1_A]$ est équivalente à $\P$, et le processus
$$\dd B^{(L)}_t=\dd B_t\mp\theta(t)\,\dd t$$
est un mouvement brownien sous $\P^{(L)}$.</p>`)}
${PROOF(R`<p><b>1. $\E[L_t]=1$.</b> $\int_0^t\theta\dd B$ est une intégrale de Wiener, $\Norm(0,\int_0^t\theta^2)$ ; par la f.g.m., $\E[L_t]=e^{-\frac12\int\theta^2}e^{\frac12\int\theta^2}=1$.</p>
<p><b>2. $L$ martingale.</b> Avec $Z_t=\int_0^t\theta\dd B-\frac12\int_0^t\theta^2\dd s$, Itô sur $e^{Z}$ : $\dd L=L\,\dd Z+\frac L2(\dd Z)^2=L\big(\theta\dd B-\frac{\theta^2}{2}\dd t\big)+\frac L2\theta^2\dd t=\theta L\,\dd B$, donc $L_t=1+\int_0^t\theta L\,\dd B$. Intégrande dans $\mathcal L^2$ : $\E[L_s^2]=\E[e^{2Z_s}]=e^{\int_0^s\theta^2}$ (car $2\int\theta\dd B\sim\Norm(0,4\int\theta^2)$), borné par $e^{Ks}$ ; donc $\E\int_0^t\theta^2L_s^2\dd s\lt\infty$.</p>
<p><b>3. $B^{(L)}$ martingale sous $\P^{(L)}$.</b> Règle du produit : $\dd(B^{(L)}L)=B^{(L)}\dd L+L\,\dd B^{(L)}+\dd B^{(L)}\dd L=B^{(L)}\theta L\dd B+L(\dd B-\theta\dd t)+\theta L\dd t=(\theta LB^{(L)}+L)\,\dd B$ : $B^{(L)}L$ est une $\P$-martingale, donc $B^{(L)}$ est une $\P^{(L)}$-martingale ($L$ étant la densité).</p>
<p><b>4. Lévy.</b> $[B^{(L)},B^{(L)}]_t=[B,B]_t=t$ $\P$-p.s., donc $\P^{(L)}$-p.s. (mesures équivalentes) ; $B^{(L)}$ est continu, issu de $0$ : c’est un MB sous $\P^{(L)}$.</p>`)}
${REM("version générale et critère de Novikov", R`<p>Girsanov reste vrai pour $\theta$ progressivement mesurable avec (i) $\E\int_0^t\theta^2\dd s\lt\infty$ et (ii) $\E[L_t]=1$. Condition suffisante pour (ii), le <b>critère de Novikov</b> :
$$\E\Big[\exp\Big(\frac12\int_0^t\theta^2(s)\,\dd s\Big)\Big]\lt\infty .$$
Si $\theta$ est bornée, $L$ est une martingale.</p>`)}
${METH("appliquer Girsanov dans un calcul d’espérance", R`<ol><li>Repérer dans l’espérance un facteur $e^{aB_T}$ ; le compléter en $e^{aB_T-\frac{a^2T}{2}}\cdot e^{\frac{a^2T}{2}}$.</li><li>$e^{aB_T-a^2T/2}=\frac{\dd\bar P}{\dd P}$ avec $\theta=a$ ; sous $\bar P$, $B_t=\bar B_t+at$.</li><li>Réécrire l’événement avec $\bar B$ (la dérive change), puis calculer une probabilité gaussienne.</li></ol>`)}
${TRAP(R`Signe : si $\frac{\dd\bar P}{\dd P}=e^{+\int\theta\dd B-\frac12\int\theta^2}$, alors $\bar B=B-\int\theta\,\dd s$ (on <b>retranche</b>) et la dérive de $B$ sous $\bar P$ est $+\theta$. Un changement de mesure ne change que la dérive, jamais la volatilité.`)}` },
    { id: "multi", t: "Version multidimensionnelle et décorrélation", tf: "", html: R`
${THM("Girsanov multidimensionnel", R`<p>Soient $B^{(1)},\dots,B^{(n)}$ des MB <b>indépendants</b> et
$$L_t=\exp\Big(\pm\sum_{i=1}^n\int_0^t\theta^{(i)}_s\,\dd B^{(i)}_s-\frac12\sum_{i=1}^n\int_0^t\big(\theta^{(i)}_s\big)^2\dd s\Big).$$
Alors $L$ est une $\P$-martingale d’espérance 1, $\P^{(L)}$ est équivalente à $\P$ et les $\dd W^{(i)}_t=\dd B^{(i)}_t\mp\theta^{(i)}_t\,\dd t$ sont des MB <b>indépendants</b> sous $\P^{(L)}$.</p>`)}
${PROP("décorrélation de deux browniens", R`<p>Si $B_1,B_2$ ont une corrélation $\rho$, on écrit
$$B_2=\rho B_1+\sqrt{1-\rho^2}\,B_2^\perp,$$
avec $B_2^\perp$ un MB indépendant de $B_1$ (Lévy : $\frac{B_2-\rho B_1}{\sqrt{1-\rho^2}}$ est une martingale continue de variation quadratique $\frac{t-2\rho^2t+\rho^2t}{1-\rho^2}=t$, et de covariation nulle avec $B_1$).</p>`)}
${TRAP(R`On ne peut appliquer la version multidimensionnelle qu’à des browniens <b>indépendants</b> : il faut d’abord décorréler. Oublier cette étape est l’erreur que le cours signale dans le calcul de l’option quanto.`)}` }
  ],
  defs: [
    { s: "levy", t: [R`Caractérisation de Lévy`, ""], d: [R`Une martingale continue $M$ avec $M_0=0$ et $[M,M]_t=t$ est un mouvement brownien.`, ""] },
    { s: "levy", t: [R`Lemme 1 (Lévy)`, ""], d: [R`Sous les hypothèses de Lévy, $e^{\theta M_t-\theta^2t/2}$ est une martingale (Itô : $\dd X=\theta X\,\dd M$), d’où $\E[e^{\theta(M_t-M_s)}\mid\F_s]=e^{\theta^2(t-s)/2}$.`, ""] },
    { s: "girsanov", t: [R`Théorème de Girsanov`, ""], d: [R`$L_t=e^{\int_0^t\theta\dd B-\frac12\int_0^t\theta^2\dd s}$ est une martingale d’espérance 1 ; sous $\P^{(L)}$ ($\dd\P^{(L)}=L\,\dd\P$), $B_t-\int_0^t\theta\,\dd s$ est un MB.`, ""] },
    { s: "girsanov", t: [R`Densité de Radon-Nikodym`, ""], d: [R`$\frac{\dd\bar P}{\dd P}\big|_{\F_t}=L_t$ : $\E_{\bar P}[\1_A]=\E_P[L_t\1_A]$. Mesures équivalentes : mêmes ensembles de probabilité nulle.`, ""] },
    { s: "girsanov", t: [R`Critère de Novikov`, ""], d: [R`$\E\big[\exp(\frac12\int_0^t\theta^2\dd s)\big]\lt\infty$ suffit pour que $\E[L_t]=1$ (Girsanov avec $\theta$ aléatoire).`, ""] },
    { s: "girsanov", t: [R`Effet d’un changement de mesure`, ""], d: [R`Il modifie la dérive (dans $\dd S=\mu S\dd t+\sigma S\dd B$, $\mu$ devient $\mu+\sigma\theta$) mais jamais la volatilité ni la variation quadratique.`, ""] },
    { s: "multi", t: [R`Girsanov multidimensionnel`, ""], d: [R`Pour des MB indépendants $B^{(i)}$ et $L=e^{\sum\int\theta^{(i)}\dd B^{(i)}-\frac12\sum\int(\theta^{(i)})^2}$, les $W^{(i)}=B^{(i)}-\int\theta^{(i)}$ sont des MB indépendants sous $\P^{(L)}$.`, ""] },
    { s: "multi", t: [R`Décorrélation`, ""], d: [R`$B_2=\rho B_1+\sqrt{1-\rho^2}B_2^\perp$ avec $B_2^\perp$ MB indépendant de $B_1$.`, ""] }
  ],
  formulas: [
    { n: ["Densité de Girsanov", ""], f: R`$$L_t=\exp\Big(\int_0^t\theta_s\,\dd B_s-\frac12\int_0^t\theta_s^2\,\dd s\Big),\qquad \dd L_t=\theta_tL_t\,\dd B_t$$` },
    { n: ["Nouveau brownien", ""], f: R`$$\frac{\dd\bar P}{\dd P}\Big|_{\F_t}=L_t\ \Longrightarrow\ \bar B_t=B_t-\int_0^t\theta_s\,\dd s\ \text{ est un MB sous } \bar P$$` },
    { n: ["Changement de mesure dans une espérance", ""], f: R`$$\E_P\big[e^{aB_T}\1_A\big]=e^{\frac{a^2T}{2}}\,\bar P(A),\qquad B_T=\bar B_T+aT \text{ sous } \bar P$$` },
    { n: ["Caractérisation de Lévy", ""], f: R`$$M \text{ martingale continue},\ M_0=0,\ [M,M]_t=t\ \Longrightarrow\ M \text{ MB}$$` },
    { n: ["Novikov", ""], f: R`$$\E\Big[e^{\frac12\int_0^t\theta_s^2\,\dd s}\Big]\lt\infty\ \Longrightarrow\ \E[L_t]=1$$` },
    { n: ["Décorrélation", ""], f: R`$$B_2=\rho B_1+\sqrt{1-\rho^2}\,B_2^\perp,\qquad B_2^\perp\indep B_1$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "girsanov", q: [R`$\frac{\dd\bar P}{\dd P}=e^{3B_T-\frac92T}$. Quel processus est un MB sous $\bar P$ ?`, ""], o: [[R`$B_t-3t$`, ""], [R`$B_t+3t$`, ""], [R`$B_t-\frac92t$`, ""], [R`$3B_t$`, ""]], e: R`$\theta=3$ : $\bar B_t=B_t-\theta t$. Sous $\bar P$, $B$ a une dérive $+3$, qu’il faut retrancher.` },
    { lv: 2, s: "levy", q: [R`Que faut-il vérifier pour appliquer la caractérisation de Lévy à $M$ ?`, ""], o: [[R`Martingale continue, $M_0=0$, $[M,M]_t=t$`, ""], [R`Processus gaussien centré de covariance $s\wedge t$`, ""], [R`Martingale, $\E[M_t^2]=t$, sans continuité`, ""], [R`Accroissements indépendants et stationnaires`, ""]], e: R`Lévy n’exige aucune hypothèse de loi : martingale + continuité + variation quadratique $t$. La deuxième option est la caractérisation par la covariance (chapitre 1). Sans continuité, le processus de Poisson compensé serait un contre-exemple.` },
    { lv: 3, s: "girsanov", q: [R`$Z\sim\Norm(0,1)$ sous $P$. Que vaut $\E_P\big[e^{2Z}\1_{\{Z\gt1\}}\big]$ ?`, ""], o: [[R`$e^{2}N(1)$`, ""], [R`$e^{2}N(-1)$`, ""], [R`$e^{2}\big(1-N(1)\big)$`, ""], [R`$N(1)$`, ""]], e: R`$e^{2Z}=e^{2}e^{2Z-2}$ ; sous $\bar P$, $Z=\bar Z+2$ avec $\bar Z\sim\Norm(0,1)$ : $\bar P(\bar Z+2\gt1)=\P(\bar Z\gt-1)=N(1)$. Total $e^2N(1)$.` },
    { lv: 3, s: "girsanov", q: [R`Sous $P$, $\dd S=\mu S\dd t+\sigma S\dd B$. Sous $\bar P$ de densité $e^{\theta B_t-\theta^2t/2}$, la dérive de $S$ devient :`, ""], o: [[R`$\mu+\sigma\theta$`, ""], [R`$\mu-\sigma\theta$`, ""], [R`$\mu+\theta$`, ""], [R`$\mu$ (seule la volatilité change)`, ""]], e: R`$B=\bar B+\theta t$ : $\dd S=\mu S\dd t+\sigma S(\dd\bar B+\theta\dd t)$. Le changement de mesure modifie la dérive, pas la volatilité.` },
    { lv: 4, s: "girsanov", q: [R`Pourquoi $L_t=e^{\int\theta\dd B-\frac12\int\theta^2}$ est-elle d’espérance 1 quand $\theta$ est déterministe ?`, ""], o: [[R`$\int_0^t\theta\dd B\sim\Norm(0,\int_0^t\theta^2)$ et la f.g.m. compense exactement le terme $-\frac12\int\theta^2$`, ""], [R`Parce que $L$ est positive et vaut 1 en $t=0$, et qu’une exponentielle positive conserve toujours son espérance`, ""], [R`Parce que $\int_0^t\theta\dd B$ est d’espérance nulle, donc $\E[e^{\int\theta\dd B}]=1$`, ""], [R`Par le critère de Novikov, qui donne directement $\E[L_t]=1$ pour toute $\theta$`, ""]], e: R`Intégrale de Wiener gaussienne : $\E[e^{\int\theta\dd B}]=e^{\frac12\int\theta^2}$. L’option 3 confond $\E[e^X]$ et $e^{\E X}$ (Jensen). Novikov n’est qu’une condition suffisante pour $\theta$ aléatoire.` },
    { lv: 4, s: "multi", q: [R`$B_1,B_2$ de corrélation $\rho$. Lequel est un MB indépendant de $B_1$ ?`, ""], o: [[R`$\frac{B_2-\rho B_1}{\sqrt{1-\rho^2}}$`, ""], [R`$B_2-\rho B_1$`, ""], [R`$\frac{B_2-\rho B_1}{1-\rho^2}$`, ""], [R`$\frac{B_1-\rho B_2}{\sqrt{1-\rho^2}}$`, ""]], e: R`$\langle B_2-\rho B_1\rangle_t=(1-2\rho^2+\rho^2)t=(1-\rho^2)t$ : il faut diviser par $\sqrt{1-\rho^2}$ ; covariation avec $B_1$ : $\rho-\rho=0$. La dernière option est indépendante de $B_2$, pas de $B_1$.` }
  ],
  open: [
    { lv: 3, s: "levy", type: "explain", q: [R`Démontrer la caractérisation de Lévy : une martingale continue $M$, $M_0=0$, $[M,M]_t=t$, est un MB.`, ""], a: [
      [R`Il faut obtenir (iii) $M_t-M_s\sim\Norm(0,t-s)$ et (iv) indépendance des accroissements disjoints.`, ""],
      [R`Lemme 1 : $f(t,x)=e^{\theta x-\theta^2t/2}$, Itô avec $(\dd M)^2=\dd t$ : $\dd X=\theta X\,\dd M$, donc $\E[X_t\mid\F_s]=X_s$, soit $\E[e^{\theta(M_t-M_s)}\mid\F_s]=e^{\theta^2(t-s)/2}$.`, ""],
      [R`(iii) : en prenant l’espérance, la f.g.m. de $M_t-M_s$ est celle de $\Norm(0,t-s)$.`, ""],
      [R`(iv) : l’espérance conditionnelle ne dépend pas de $\F_s$, donc $M_t-M_s\indep\F_s$ ; par le lemme 2 (conditionner par $\F_{t_2}$), les accroissements disjoints sont indépendants.`, ""]],
      k: [[R`Martingale exponentielle de $M$ par Itô`, ""], [R`F.g.m. gaussienne`, ""], [R`Indépendance vis-à-vis de $\F_s$`, ""], [R`Lemme 2`, ""]] },
    { lv: 4, s: "girsanov", type: "explain", q: [R`Démontrer le théorème de Girsanov pour $\theta$ continue déterministe.`, ""], a: [
      [R`$\E[L_t]=1$ : $\int_0^t\theta\dd B\sim\Norm(0,\int\theta^2)$ et f.g.m.`, ""],
      [R`$L$ martingale : Itô sur $e^{Z_t}$ donne $\dd L=\theta L\,\dd B$ ; $\E[L_s^2]=e^{\int_0^s\theta^2}$ bornée sur $[0,t]$, donc l’intégrande est dans $\mathcal L^2$ et $L=1+\int\theta L\dd B$ est une vraie martingale.`, ""],
      [R`Avec $\dd B^{(L)}=\dd B-\theta\dd t$ : $\dd(B^{(L)}L)=B^{(L)}\theta L\dd B+L(\dd B-\theta\dd t)+\theta L\dd t=(\theta LB^{(L)}+L)\dd B$. $B^{(L)}L$ est une $\P$-martingale, donc $B^{(L)}$ est une $\P^{(L)}$-martingale.`, ""],
      [R`$[B^{(L)},B^{(L)}]_t=t$ p.s. sous $\P$ donc sous $\P^{(L)}$ (équivalence) ; $B^{(L)}$ continu issu de 0 : Lévy conclut.`, ""]],
      k: [[R`Espérance 1 par la f.g.m.`, ""], [R`$\dd L=\theta L\dd B$ et intégrabilité`, ""], [R`$B^{(L)}L$ martingale sous $\P$`, ""], [R`Caractérisation de Lévy`, ""]] },
    { lv: 3, s: "girsanov", type: "calc", q: [R`Calculer $\E_P\big[e^{\sigma B_T}\1_{\{B_T\lt a\}}\big]$ par Girsanov, puis vérifier par le calcul direct.`, ""], a: [
      [R`$e^{\sigma B_T}=e^{\sigma^2T/2}\,e^{\sigma B_T-\sigma^2T/2}$ ; sous $\bar P$, $B_T=\bar B_T+\sigma T$.`, ""],
      [R`$\E=e^{\sigma^2T/2}\,\bar P(\bar B_T+\sigma T\lt a)=e^{\sigma^2T/2}N\big(\frac{a-\sigma T}{\sqrt T}\big)$.`, ""],
      [R`Direct : $\int_{-\infty}^ae^{\sigma x}\frac{e^{-x^2/2T}}{\sqrt{2\pi T}}\dd x=e^{\sigma^2T/2}\int_{-\infty}^a\frac{e^{-(x-\sigma T)^2/2T}}{\sqrt{2\pi T}}\dd x$, même résultat.`, ""]],
      k: [[R`Compléter l’exponentielle`, ""], [R`Dérive $+\sigma$ sous $\bar P$`, ""], [R`Probabilité gaussienne`, ""]] }
  ],
  studies: [
    { lv: 3, t: ["De la mesure historique à la mesure risque-neutre", ""], intro: R`<p>Sous $P$ : $\dd S=\mu S\,\dd t+\sigma S\,\dd B$. On cherche $\tilde P$ sous laquelle $\dd S=rS\,\dd t+\sigma S\,\dd\tilde B$.</p>`, steps: [
      { q: [R`Quel $\theta$ choisir ?`, ""], a: R`<p>Il faut $\mu S\dd t+\sigma S\dd B=rS\dd t+\sigma S(\dd B+\frac{\mu-r}{\sigma}\dd t)$ : $\tilde B=B-\int\theta$ avec $\theta=-\frac{\mu-r}{\sigma}$.</p>` },
      { q: [R`Écrire la densité.`, ""], a: R`<p>$\frac{\dd\tilde P}{\dd P}\big|_{\F_t}=\exp\big(-\frac{\mu-r}{\sigma}B_t-\frac12(\frac{\mu-r}{\sigma})^2t\big)$.</p>` },
      { q: [R`Novikov est-il vérifié ?`, ""], a: R`<p>$\theta$ est constant : $\E[e^{\frac12\theta^2t}]=e^{\frac12\theta^2t}\lt\infty$. Oui.</p>` }
    ] }
  ],
  exos: ["girsanovExp"]
});
})();
