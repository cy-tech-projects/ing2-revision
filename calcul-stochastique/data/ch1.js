/* Chapitre 1 — Introduction au mouvement brownien (cours de T. Guillaume, « introduction mouvement Brownien »).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch1", num: 1, title: "Le mouvement brownien", fr: "",
  blurb: "Construction par la marche aléatoire, définition, processus gaussien de covariance $s\\wedge t$, invariances, martingale et Markov, trajectoires nulle part dérivables, variation quadratique $T$ et variation infinie.",
  sections: [
    { id: "constr", t: "Le MB comme limite d’une marche aléatoire", tf: "", html: R`
<p>On découpe $[0,T]$ en $n$ pas $\Delta t=T/n$. À chaque pas, une particule monte ou descend de $\Delta y$ avec probabilité $\tfrac12$, indépendamment (symétrie $\to$ martingale, indépendance $\to$ Markov). L’incrément $X_k=\pm\Delta y$ vérifie $\E[X_k]=0$, $\Var(X_k)=(\Delta y)^2$ et la position finale $S_n=X_1+\dots+X_n$ :</p>
$$\Var(S_n)=n(\Delta y)^2=\frac{T}{\Delta t}(\Delta y)^2 .$$
${KEY(R`Pour garder une variance finie et non nulle quand $\Delta t\to0$, il faut $(\Delta y)^2=c\,\Delta t$, soit $\Delta y=\sqrt{\Delta t}$ (avec $c=1$) : alors $\Var(S_n)=T$. L’échelle $\sqrt{\Delta t}$ est la clé de tout le cours : non-dérivabilité ($\Delta B/\Delta t\sim1/\sqrt{\Delta t}\to\infty$), variation infinie ($\sum|\Delta B_i|\sim T/\sqrt{\Delta t}$) et variation quadratique finie ($\sum(\Delta B_i)^2\sim T$), d’où la règle $(\dd B_t)^2=\dd t$.`)}
<p>Par le TCL, $S_n/\sqrt T\to\Norm(0,1)$ en loi : la position limite a pour densité $\frac{1}{\sqrt{2\pi T}}e^{-x^2/(2T)}$. La normalité n’est pas une hypothèse, c’est une conséquence (accroissements indépendants de variance finie + passage au continu).</p>
<p>Continuité : avec $\E[(S_t-S_s)^4]=3|t-s|^2$, le critère de Kolmogorov ($\E[|X_t-X_s|^p]\le C|t-s|^{1+q}$, ici $C=3$, $p=4$, $q=1$) donne une version à trajectoires continues.</p>` },
    { id: "def", t: "Définition et propriétés d’invariance", tf: "", html: R`
${DEF("mouvement brownien", R`<p>Un processus $(B(t))_{t\ge0}$ est un mouvement brownien (MB) si :</p><ol><li><b>continuité</b> : p.s., $t\mapsto B(t)$ est continue ;</li><li><b>accroissements indépendants</b> : pour $0\le s\le t\le u\le v$, $B(v)-B(u)$ est indépendant de $B(t)-B(s)$ ;</li><li><b>accroissements gaussiens</b> : pour $0\le s\le t$, $B(t)-B(s)\sim\Norm(0,t-s)$.</li></ol><p>Il est <b>standard</b> si $B(0)=0$ ; issu de $x$ : $B^x(t)=x+B(t)\sim\Norm(x,t)$ (homogénéité spatiale).</p>`)}
${PROP("stationnarité des accroissements", R`<p>$B(t)-B(s)\overset{\mathcal L}{=}B(t-s)-B(0)\sim\Norm(0,t-s)$ : la loi d’un accroissement ne dépend que de la durée $t-s$.</p>`)}
${TRAP(R`$\Var(B_t-B_s)=t-s$, pas $(t-s)^2$ (c’est l’écart-type qui vaut $\sqrt{t-s}$). Et $B_s$, $B_t$ ne sont <b>pas</b> indépendants : $\Cov(B_s,B_t)=s\wedge t\neq0$. Ce sont les accroissements sur des intervalles disjoints qui le sont.`)}
${PROP("trois invariances", R`<p>Si $B$ est un MB standard, alors sont encore des MB :</p><ul><li><b>symétrie</b> : $-B(t)$ ;</li><li><b>changement d’échelle</b> : $X(t)=\frac1\alpha B(\alpha^2t)$, $\alpha\gt0$ ;</li><li><b>inversion du temps</b> : $X(0)=0$, $X(t)=tB(1/t)$ pour $t\gt0$.</li></ul>`)}
<p>Auto-similarité : zoomer d’un facteur $\alpha^2$ en temps et $\alpha$ en espace redonne le même objet en loi — d’où la règle $\sigma_{\text{annuelle}}=\sigma_{\text{quotidienne}}\sqrt{252}$.</p>` },
    { id: "gauss", t: "Processus gaussien et fonction de covariance", tf: "", html: R`
${THM("nature gaussienne du MB", R`<p>Pour $0\le t_1\lt\dots\lt t_n$, $(B(t_1),\dots,B(t_n))$ est un vecteur gaussien, de moyenne nulle et de covariance
$$\Cov\big(B(s),B(t)\big)=s\wedge t=\min(s,t).$$
Donc $\Corr(B_s,B_t)=\dfrac{s\wedge t}{\sqrt{st}}=\sqrt{\dfrac{s\wedge t}{s\vee t}}$.</p>`)}
${PROOF(R`<p>Pour $s\le t$, on écrit $B_t=B_s+(B_t-B_s)$ : $\Cov(B_s,B_t)=\Var(B_s)+\Cov(B_s,B_t-B_s)=s+0$, car $B_s=B_s-B_0$ et $B_t-B_s$ portent sur des intervalles disjoints, donc sont indépendants.</p><p>Caractère gaussien, par récurrence : $\sum_{i\le n}a_iB(t_i)=\big[\sum_{i\le n-2}a_iB(t_i)+(a_{n-1}+a_n)B(t_{n-1})\big]+a_n\big(B(t_n)-B(t_{n-1})\big)$. Le crochet est gaussien (hypothèse de récurrence), le dernier terme aussi, et ils sont <b>indépendants</b> (intervalles disjoints) : la somme est gaussienne.</p>`, "Démonstration (exercices 2 et 8 du cours)")}
${THM("caractérisation par la covariance", R`<p>$X$ est un MB <b>si et seulement si</b> $X$ est un processus gaussien à trajectoires continues, centré, de covariance $\Cov(X(s),X(t))=s\wedge t$.</p>`)}
${PROOF(R`<p>($\Rightarrow$) : exercices 2 et 8. ($\Leftarrow$) : pour $r\le s\le t\le u$, par bilinéarité, $\Cov\big(X_u-X_t,X_s-X_r\big)=s-r-s+r=0$ ; le vecteur est gaussien donc les accroissements sont indépendants. Et $\Var(X_t-X_s)=t+s-2s=t-s$ : l’accroissement est $\Norm(0,t-s)$.</p>`)}
${METH("montrer qu’un processus $X$ est un MB", R`<ol><li>$X$ est gaussien (transformation linéaire d’un MB) ;</li><li>$\E[X_t]=0$ ;</li><li>$\Cov(X_s,X_t)=s\wedge t$ (bilinéarité) ;</li><li>trajectoires continues (vérifier à part les points délicats, ex. $t=0$ pour $tB(1/t)$).</li></ol>`)}
${KEY(R`Technique universelle : réécrire la valeur la plus récente « valeur ancienne + accroissement », $B_t=B_s+(B_t-B_s)$, pour faire apparaître l’indépendance.`)}` },
    { id: "mart", t: "Martingale et processus de Markov", tf: "", html: R`
${THM("le MB est une martingale", R`<p>Pour la filtration naturelle $\F_t=\sigma(B_u,u\le t)$ : $\E|B_t|\lt\infty$ et $\E[B_t\mid\F_s]=B_s$ pour $0\le s\le t$.</p>`)}
${PROOF(R`<p>$\E[B_t\mid\F_s]=\E[B_s\mid\F_s]+\E[B_t-B_s\mid\F_s]=B_s+\E[B_t-B_s]=B_s$ par (P4) puis (P5).</p><p>Intégrabilité, trois façons : Cauchy–Schwarz $\E|B_t|\le\sqrt{\E[B_t^2]}=\sqrt t$ ; calcul direct $\E|B_t|=2\int_0^\infty x\frac{e^{-x^2/2t}}{\sqrt{2\pi t}}\dd x=\sqrt{2t/\pi}$ ; ou $|x|\le1+x^2$.</p>`)}
${THM("le MB est un processus de Markov", R`<p>Pour $f$ borélienne bornée et $t\le u$ : $\E[f(B_u)\mid\F_t]=\E[f(B_u)\mid B_t]$. Plus précisément, conditionnellement à $\F_t$, $B_{t+s}\sim\Norm(B_t,s)$.</p>`)}
${PROOF(R`<p>$\E[e^{\lambda B_{t+s}}\mid\F_t]=e^{\lambda B_t}\E[e^{\lambda(B_{t+s}-B_t)}\mid\F_t]=e^{\lambda B_t}\E[e^{\lambda(B_{t+s}-B_t)}]=e^{\lambda B_t+\lambda^2s/2}$ par (P4) et (P5). Le même calcul en conditionnant par $\sigma(B_t)$ donne la même expression : les deux lois conditionnelles ont même f.g.m., donc coïncident. On reconnaît la f.g.m. de $\Norm(B_t,s)$.</p>`, "Démonstration (exercice 7 du cours)")}
${KEY(R`Trois martingales browniennes à connaître : $B_t$, $\ B_t^2-t$, $\ \exp\big(\lambda B_t-\frac{\lambda^2}{2}t\big)$ (démontrées au chapitre 3).`)}` },
    { id: "traj", t: "Trajectoires : continues, nulle part dérivables, jamais monotones", tf: "", html: R`
${THM("non-dérivabilité", R`<p>Pour tout $t\ge0$, $B$ n’est pas dérivable en $t$.</p>`)}
${PROOF(R`<p>Pas $\Delta t=1/T$. Le taux d’accroissement $X_T=T\big[B(t+\frac1T)-B(t)\big]$ suit $\Norm(0,T^2\cdot\frac1T)=\Norm(0,T)$, donc $X_T\overset{\mathcal L}=\sqrt T Z$ avec $Z\sim\Norm(0,1)$. Pour tout $b\gt0$ :
$$\P(|X_T|\le b)=\P\Big(|Z|\le\frac{b}{\sqrt T}\Big)\xrightarrow[T\to\infty]{}0 .$$
Le taux d’accroissement part à l’infini en probabilité : pas de dérivée.</p>`)}
${THM("non-monotonie", R`<p>Presque sûrement, $B$ n’est monotone sur aucun intervalle.</p>`)}
${PROOF(R`<p>Soit $p(s,t)$ la probabilité que $B$ soit monotone sur $[s,t]$ et $m$ le milieu. Être monotone sur $[s,t]$ exige de l’être sur chaque moitié (probabilités indépendantes) <b>dans le même sens</b> (probabilité $\frac12$ par symétrie) : $p(s,t)=\frac12p(s,m)p(m,t)\le\frac12p(s,m)$. En itérant $n$ fois, $p(s,t)\le2^{-n}\to0$. Enfin la réunion sur les intervalles à extrémités <b>rationnelles</b> est dénombrable donc négligeable, et tout intervalle contient un intervalle rationnel.</p>`)}
<p>Les trajectoires sont höldériennes d’ordre $\alpha\lt\frac12$ : continues, mais trop irrégulières pour avoir une tangente.</p>` },
    { id: "varq", t: "Variation et variation quadratique", tf: "", html: R`
${DEF("variation, variation quadratique, covariation", R`<p>Pour une subdivision $\pi=\{0=t_0\lt\dots\lt t_n=T\}$ de pas $\|\pi\|=\max_i(t_{i+1}-t_i)$ :
$$|f|(T)=\lim_{\|\pi\|\to0}\sum_i|f(t_{i+1})-f(t_i)|,\qquad \langle f,f\rangle_T=\lim_{\|\pi\|\to0}\sum_i\big(f(t_{i+1})-f(t_i)\big)^2,$$
$$\langle f,g\rangle_T=\lim_{\|\pi\|\to0}\sum_i\big(f(t_{i+1})-f(t_i)\big)\big(g(t_{i+1})-g(t_i)\big).$$</p>`)}
${THM("variation quadratique du MB", R`<p>$\langle B,B\rangle_T=T$ (limite en moyenne quadratique).</p>`)}
${PROOF(R`<p>Soit $V_2=\sum_i\Delta_i^2$ avec $\Delta_i=B(t_{i+1})-B(t_i)\sim\Norm(0,t_{i+1}-t_i)$.</p><ol><li>$\E[V_2]=\sum_i(t_{i+1}-t_i)=T$, donc $\E[(V_2-T)^2]=\Var(V_2)$.</li><li>$\Var(\Delta_i^2)=\E[\Delta_i^4]-(\E[\Delta_i^2])^2=3(t_{i+1}-t_i)^2-(t_{i+1}-t_i)^2=2(t_{i+1}-t_i)^2$.</li><li>Les $\Delta_i$ sont indépendants : $\Var(V_2)=2\sum_i(t_{i+1}-t_i)^2\le2\|\pi\|\sum_i(t_{i+1}-t_i)=2\|\pi\|T\to0$.</li></ol>`, "Démonstration (à savoir refaire)")}
${THM("variation infinie", R`<p>Pour tout $T\gt0$, $|B|(T)=+\infty$ p.s.</p>`)}
${PROOF(R`<p>$\sum_i\Delta_i^2\le\big(\max_i|\Delta_i|\big)\sum_i|\Delta_i|$, donc $\sum_i|\Delta_i|\ge\dfrac{\sum_i\Delta_i^2}{\max_i|\Delta_i|}$. Le numérateur tend vers $T\gt0$ ; le dénominateur tend vers $0$ car $B$ est continue sur le compact $[0,T]$, donc <b>uniformément</b> continue (Heine). Le quotient tend vers $+\infty$.</p>`)}
${PROP("fonctions à variation finie", R`<p>Si $f$ est continue à variation finie, $\langle f,f\rangle_T=0$ ; si $f$ est continue et $g$ à variation finie, $\langle f,g\rangle_T=0$. Preuve : $\big|\sum\Delta f_i\Delta g_i\big|\le\max_i|\Delta f_i|\cdot\sum_i|\Delta g_i|\to0\times|g|(T)$.</p>`)}
${TBL(["", "variation totale", "variation quadratique"], [["fonction $C^1$ / à variation finie", "finie", "$0$"], ["mouvement brownien", "$+\\infty$", "$T$"]], 9)}
${KEY(R`Table de multiplication d’Itô : $(\dd B_t)^2=\dd t$, $\ \dd B_t\,\dd t=0$, $\ (\dd t)^2=0$. Comme $B$ est à variation infinie, $\int g\,\dd B$ ne peut pas se définir trajectoire par trajectoire (Riemann–Stieltjes) : il faudra l’intégrale d’Itô, définie comme limite dans $L^2$.`)}
${PROP("loi faible des grands nombres brownienne", R`<p>Si $\beta\gt\frac12$, $B_t/t^\beta\to0$ dans $L^2$ quand $t\to\infty$ : $\E[(B_t/t^\beta)^2]=t^{1-2\beta}\to0$. Pour $\beta=\frac12$, $B_t/\sqrt t\sim\Norm(0,1)$ ne tend pas vers $0$.</p>`)}` }
  ],
  defs: [
    { s: "def", t: [R`Mouvement brownien`, ""], d: [R`Processus à trajectoires continues p.s., à accroissements indépendants sur des intervalles disjoints, avec $B(t)-B(s)\sim\Norm(0,t-s)$ pour $s\le t$ (standard si $B(0)=0$).`, ""] },
    { s: "def", t: [R`Invariances du MB`, ""], d: [R`$-B_t$, $\ \frac1\alpha B_{\alpha^2t}$ ($\alpha\gt0$) et $tB_{1/t}$ (avec $0$ en $0$) sont des MB.`, ""] },
    { s: "gauss", t: [R`Covariance du MB`, ""], d: [R`$\Cov(B_s,B_t)=s\wedge t$ ; $\Corr(B_s,B_t)=\sqrt{(s\wedge t)/(s\vee t)}$.`, ""] },
    { s: "gauss", t: [R`Caractérisation du MB par la covariance`, ""], d: [R`$X$ est un MB $\iff$ $X$ est gaussien, à trajectoires continues, centré, de covariance $s\wedge t$.`, ""] },
    { s: "mart", t: [R`Propriété de martingale du MB`, ""], d: [R`$\E|B_t|=\sqrt{2t/\pi}\lt\infty$ et $\E[B_t\mid\F_s]=B_s$ pour $s\le t$.`, ""] },
    { s: "mart", t: [R`Propriété de Markov du MB`, ""], d: [R`$\E[f(B_u)\mid\F_t]=\E[f(B_u)\mid B_t]$ ; conditionnellement à $\F_t$, $B_{t+s}\sim\Norm(B_t,s)$.`, ""] },
    { s: "traj", t: [R`Régularité des trajectoires`, ""], d: [R`Continues, dérivables nulle part, monotones sur aucun intervalle (p.s.), höldériennes d’ordre $\alpha\lt1/2$.`, ""] },
    { s: "varq", t: [R`Variation quadratique du MB`, ""], d: [R`$\langle B,B\rangle_T=\lim_{\|\pi\|\to0}\sum_i(B_{t_{i+1}}-B_{t_i})^2=T$ dans $L^2$ ; preuve : $\E[V_2]=T$ et $\Var(V_2)=2\sum\Delta t_i^2\le2\|\pi\|T\to0$.`, ""] },
    { s: "varq", t: [R`Variation (totale) du MB`, ""], d: [R`$|B|(T)=+\infty$ p.s. : $\sum|\Delta B_i|\ge\sum\Delta B_i^2/\max|\Delta B_i|\to T/0^+$.`, ""] },
    { s: "varq", t: [R`Variation finie et variation quadratique`, ""], d: [R`Toute fonction continue à variation finie a une variation quadratique nulle ; la covariation d’une fonction continue et d’une fonction à variation finie est nulle.`, ""] },
    { s: "varq", t: [R`Loi faible des grands nombres du MB`, ""], d: [R`$B_t/t^\beta\to0$ dans $L^2$ pour $\beta\gt1/2$ (en particulier $B_t/t\to0$).`, ""] }
  ],
  formulas: [
    { n: ["Loi de $B_t$", ""], f: R`$$B_t\sim\Norm(0,t),\qquad f_{B_t}(x)=\frac{1}{\sqrt{2\pi t}}e^{-\frac{x^2}{2t}}$$` },
    { n: ["Moments de $B_t$", ""], f: R`$$\E[B_t^2]=t,\quad \E[B_t^4]=3t^2,\quad \E|B_t|=\sqrt{2t/\pi},\quad \E[e^{\lambda B_t}]=e^{\lambda^2t/2}$$` },
    { n: ["Covariance et corrélation", ""], f: R`$$\Cov(B_s,B_t)=s\wedge t,\qquad \Corr(B_s,B_t)=\sqrt{\frac{s\wedge t}{s\vee t}}$$` },
    { n: ["Variance d’un accroissement", ""], f: R`$$\Var(B_t-B_s)=t+s-2(s\wedge t)=|t-s|$$` },
    { n: ["Loi conditionnelle (Markov)", ""], f: R`$$B_{t+s}\mid\F_t\ \sim\ \Norm(B_t,\,s)$$` },
    { n: ["Variation quadratique", ""], f: R`$$\langle B,B\rangle_T=T,\qquad \Var\Big(\sum_i\Delta B_i^2\Big)=2\sum_i\Delta t_i^2\le 2\|\pi\|T$$` },
    { n: ["Table de multiplication d’Itô", ""], f: R`$$(\dd B_t)^2=\dd t,\qquad \dd B_t\,\dd t=0,\qquad (\dd t)^2=0$$` },
    { n: ["Renormalisation de la marche", ""], f: R`$$\Delta y=\sqrt{\Delta t}\ \Rightarrow\ \Var(S_n)=\frac{T}{\Delta t}\,\Delta t=T$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "def", q: [R`Pour $0\le s\le t$, que vaut $\Var(B_t-B_s)$ ?`, ""], o: [[R`$t-s$`, ""], [R`$(t-s)^2$`, ""], [R`$t+s$`, ""], [R`$\sqrt{t-s}$`, ""]], e: R`Par définition, $B_t-B_s\sim\Norm(0,t-s)$. $(t-s)^2$ est l’erreur classique ; $\sqrt{t-s}$ est l’écart-type ; $t+s$ oublie la covariance $-2(s\wedge t)$.` },
    { lv: 2, s: "gauss", q: [R`Que vaut $\Cov(B_2,B_5)$ ?`, ""], o: [[R`$2$`, ""], [R`$5$`, ""], [R`$0$`, ""], [R`$10$`, ""]], e: R`$\Cov(B_s,B_t)=s\wedge t=\min(2,5)=2$. $0$ croit $B_2$ et $B_5$ indépendants (ce sont les accroissements disjoints qui le sont) ; $10=st$ ; $5$ prend le max.` },
    { lv: 3, s: "gauss", q: [R`Que vaut $\Var(B_1+B_2)$ ?`, ""], o: [[R`$5$`, ""], [R`$3$`, ""], [R`$4$`, ""], [R`$9$`, ""]], e: R`$\Var B_1+\Var B_2+2\Cov(B_1,B_2)=1+2+2\cdot1=5$. $3$ oublie la covariance ; $4$ la compte une seule fois ; $9=(1+2)^2$ additionne des écarts-types au carré.` },
    { lv: 2, s: "def", q: [R`Pour quelle valeur de $c\gt0$ le processus $X_t=c\,B_{4t}$ est-il un MB ?`, ""], o: [[R`$c=\tfrac12$`, ""], [R`$c=\tfrac14$`, ""], [R`$c=2$`, ""], [R`$c=1$`, ""]], e: R`Invariance d’échelle $\frac1\alpha B_{\alpha^2t}$ avec $\alpha=2$ : $\Var(cB_{4t})=4c^2t=t$ impose $c=\frac12$. $c=\frac14$ divise par la variance au lieu de l’écart-type.` },
    { lv: 4, s: "gauss", q: [R`Que vaut $\Corr(B_1,B_4)$ ?`, ""], o: [[R`$\tfrac12$`, ""], [R`$\tfrac14$`, ""], [R`$0$`, ""], [R`$\tfrac{1}{16}$`, ""]], e: R`$\Corr=\frac{1\wedge4}{\sqrt{1\cdot4}}=\frac12$, ou $\sqrt{(s\wedge t)/(s\vee t)}=\sqrt{1/4}$. $\frac14$ oublie la racine ; $0$ croit à l’indépendance.` },
    { lv: 3, s: "def", q: [R`Que vaut $\E\big[(B_t-B_s)^4\big]$ pour $s\le t$ ?`, ""], o: [[R`$3(t-s)^2$`, ""], [R`$(t-s)^2$`, ""], [R`$3(t-s)$`, ""], [R`$2(t-s)^2$`, ""]], e: R`$\E[Z^4]=3\sigma^4$ avec $\sigma^2=t-s$. $2(t-s)^2$ est $\Var\big((B_t-B_s)^2\big)$, utilisée dans la preuve de la variation quadratique.` },
    { lv: 3, s: "varq", q: [R`Que vaut la variation quadratique de $X_t=3B_t$ sur $[0,T]$ ?`, ""], o: [[R`$9T$`, ""], [R`$3T$`, ""], [R`$T$`, ""], [R`$0$`, ""]], e: R`$\sum(3\Delta B_i)^2=9\sum\Delta B_i^2\to9T$. $0$ serait la variation quadratique d’une fonction à variation finie.` },
    { lv: 4, s: "varq", q: [R`Subdivision régulière de $[0,T]$ en $n$ pas, $V_2=\sum_i\Delta B_i^2$. Que vaut $\Var(V_2)$ ?`, ""], o: [[R`$2T^2/n$`, ""], [R`$2T/n$`, ""], [R`$T^2/n$`, ""], [R`$3T^2/n$`, ""]], e: R`$\Var(V_2)=\sum_i\Var(\Delta B_i^2)=n\cdot2(T/n)^2=2T^2/n$. $3T^2/n$ prend $\E[\Delta^4]$ sans retirer $(\E\Delta^2)^2$ ; $2T/n$ oublie le carré.` },
    { lv: 3, s: "traj", q: [R`Dans la preuve de la non-dérivabilité, quelle est la loi du taux d’accroissement $\frac{B_{t+h}-B_t}{h}$ ?`, ""], o: [[R`$\Norm(0,1/h)$`, ""], [R`$\Norm(0,h)$`, ""], [R`$\Norm(0,1)$`, ""], [R`$\Norm(0,1/h^2)$`, ""]], e: R`$\Var=\frac{1}{h^2}\cdot h=\frac1h\to\infty$ quand $h\to0$ : le taux d’accroissement ne converge pas. $1/h^2$ oublie que la variance de l’accroissement vaut $h$.` },
    { lv: 3, s: "varq", q: [R`Pourquoi $\int_0^Tg(t)\,\dd B_t$ ne peut-elle pas être définie comme une intégrale de Riemann–Stieltjes trajectoire par trajectoire ?`, ""], o: [[R`Parce que les trajectoires de $B$ sont à variation infinie`, ""], [R`Parce que les trajectoires de $B$ ne sont pas continues`, ""], [R`Parce que la variation quadratique de $B$ est nulle`, ""], [R`Parce que $B_t$ n’est pas intégrable pour $t$ grand`, ""]], e: R`Riemann–Stieltjes exige un intégrateur à variation finie. Le MB est continu, de variation quadratique $T\neq0$, donc à variation infinie. L’intégrale d’Itô s’appuie justement sur la variation quadratique finie (limite $L^2$).` }
  ],
  open: [
    { lv: 2, s: "gauss", type: "calc", q: [R`Montrer que $\Cov\big(B(s),B(t)\big)=s\wedge t$.`, ""], a: [
      [R`Supposons $s\le t$. Comme $\E[B_s]=\E[B_t]=0$, $\Cov(B_s,B_t)=\E[B_sB_t]$.`, ""],
      [R`On décompose $B_t=B_s+(B_t-B_s)$ : $\E[B_sB_t]=\E[B_s^2]+\E\big[B_s(B_t-B_s)\big]$.`, ""],
      [R`$B_s=B_s-B_0$ et $B_t-B_s$ sont des accroissements sur $[0,s]$ et $[s,t]$, disjoints, donc indépendants : $\E[B_s(B_t-B_s)]=\E[B_s]\E[B_t-B_s]=0$.`, ""],
      [R`Il reste $\E[B_s^2]=\Var(B_s)=s$. Par symétrie, pour $t\le s$ on obtient $t$ : $\Cov(B_s,B_t)=s\wedge t$.`, ""]],
      k: [[R`Décomposition valeur ancienne + accroissement`, ""], [R`Indépendance des accroissements disjoints`, ""], [R`$\E[B_s^2]=s$`, ""]] },
    { lv: 2, s: "def", type: "calc", q: [R`Montrer que $X(t)=\frac1\alpha B(\alpha^2t)$, $\alpha\gt0$, est un mouvement brownien.`, ""], a: [
      [R`Continuité : composée de $t\mapsto\alpha^2t$ et de $B$, multipliée par une constante.`, ""],
      [R`Indépendance : si $[s,t]$ et $[u,v]$ sont disjoints, $[\alpha^2s,\alpha^2t]$ et $[\alpha^2u,\alpha^2v]$ aussi ; les accroissements de $B$ correspondants sont indépendants, et multiplier par $1/\alpha$ ne change rien.`, ""],
      [R`Loi : $X_t-X_s=\frac1\alpha(B_{\alpha^2t}-B_{\alpha^2s})$ est gaussien centré de variance $\frac1{\alpha^2}(\alpha^2t-\alpha^2s)=t-s$.`, ""],
      [R`Les trois propriétés de la définition sont vérifiées : $X$ est un MB (on peut aussi noter que $\Cov(X_s,X_t)=\frac{\alpha^2(s\wedge t)}{\alpha^2}=s\wedge t$).`, ""]],
      k: [[R`Les trois points de la définition`, ""], [R`$\Var=\frac{1}{\alpha^2}\alpha^2(t-s)$`, ""], [R`Équilibre $\alpha^2$ en temps / $\alpha$ en espace`, ""]] },
    { lv: 4, s: "gauss", type: "calc", q: [R`Montrer que $X(0)=0$, $X(t)=tB(1/t)$ pour $t\gt0$, définit un mouvement brownien.`, ""], a: [
      [R`<b>Gaussien centré</b> : toute combinaison $\sum a_iX(t_i)=\sum a_it_iB(1/t_i)$ est une combinaison linéaire de valeurs de $B$, donc gaussienne ; $\E[X_t]=t\E[B_{1/t}]=0$.`, ""],
      [R`<b>Covariance</b> : pour $0\lt s\le t$, $\Cov(X_s,X_t)=st\,\Cov(B_{1/s},B_{1/t})=st\,\min(\frac1s,\frac1t)=st\cdot\frac1t=s=s\wedge t$.`, ""],
      [R`<b>Continuité</b> : évidente pour $t\gt0$. En $0$, avec $u=1/t\to\infty$ : $X(t)=B(u)/u\to0$ par la loi faible des grands nombres brownienne ($\beta=1\gt\frac12$).`, ""],
      [R`Par la caractérisation (gaussien, continu, centré, covariance $s\wedge t$), $X$ est un MB.`, ""]],
      k: [[R`Utiliser la caractérisation par la covariance`, ""], [R`$\min(1/s,1/t)=1/t$ pour $s\le t$`, ""], [R`Continuité en 0 par $B_u/u\to0$`, ""]] },
    { lv: 3, s: "gauss", type: "explain", q: [R`Montrer que le mouvement brownien est un processus gaussien.`, ""], a: [
      [R`Il faut montrer que $X_n=\sum_{i=1}^na_iB(t_i)$ est gaussienne pour tous $a_i$ et $t_1\lt\dots\lt t_n$. Récurrence sur $n$ ; $n=1$ : multiple d’une gaussienne.`, ""],
      [R`Hérédité : $X_n=\big[a_1B(t_1)+\dots+(a_{n-1}+a_n)B(t_{n-1})\big]+a_n\big(B(t_n)-B(t_{n-1})\big)$.`, ""],
      [R`Le crochet est une combinaison de $n-1$ valeurs (gaussien par hypothèse), le dernier terme est gaussien, et ils sont indépendants (fonctions des accroissements sur $[0,t_{n-1}]$ et $[t_{n-1},t_n]$).`, ""],
      [R`La somme de deux gaussiennes <b>indépendantes</b> est gaussienne : $X_n$ l’est.`, ""]],
      k: [[R`Récurrence`, ""], [R`Isoler le dernier accroissement`, ""], [R`L’indépendance est indispensable à la stabilité additive`, ""]] },
    { lv: 3, s: "varq", type: "calc", q: [R`Montrer que la variation quadratique du MB sur $[0,T]$ vaut $T$ (en moyenne quadratique).`, ""], a: [
      [R`Soit $V_2=\sum_i\Delta_i^2$, $\Delta_i=B_{t_{i+1}}-B_{t_i}\sim\Norm(0,\Delta t_i)$. On veut $\E[(V_2-T)^2]\to0$.`, ""],
      [R`$\E[V_2]=\sum\Delta t_i=T$, donc $\E[(V_2-T)^2]=\Var(V_2)$.`, ""],
      [R`$\Var(\Delta_i^2)=\E[\Delta_i^4]-(\E\Delta_i^2)^2=3\Delta t_i^2-\Delta t_i^2=2\Delta t_i^2$, et les $\Delta_i$ sont indépendants : $\Var(V_2)=2\sum\Delta t_i^2$.`, ""],
      [R`$2\sum\Delta t_i^2\le2\|\pi\|\sum\Delta t_i=2\|\pi\|T\to0$.`, ""]],
      k: [[R`$\E[V_2]=T$ exactement`, ""], [R`$\E[Z^4]=3\sigma^4$`, ""], [R`Indépendance des accroissements`, ""], [R`Majoration par $2\|\pi\|T$`, ""]] },
    { lv: 3, s: "varq", type: "explain", q: [R`Montrer que la variation du mouvement brownien sur $[0,T]$ est infinie.`, ""], a: [
      [R`$\sum_i\Delta_i^2\le\big(\max_i|\Delta_i|\big)\sum_i|\Delta_i|$, donc $\sum_i|\Delta_i|\ge\dfrac{\sum_i\Delta_i^2}{\max_i|\Delta_i|}$.`, ""],
      [R`Quand $\|\pi\|\to0$, le numérateur tend vers $\langle B,B\rangle_T=T\gt0$.`, ""],
      [R`$B$ est continue sur le compact $[0,T]$, donc uniformément continue (Heine) : $\max_i|\Delta_i|\to0$.`, ""],
      [R`Le quotient tend vers $+\infty$ : $|B|(T)=+\infty$. C’est la continuité <i>combinée</i> à une variation quadratique non nulle qui force la variation infinie.`, ""]],
      k: [[R`Inégalité somme des carrés $\le$ max × somme des valeurs absolues`, ""], [R`Variation quadratique $T$`, ""], [R`Continuité uniforme (Heine)`, ""]] },
    { lv: 4, s: "mart", type: "calc", q: [R`Montrer que le mouvement brownien est un processus de Markov (méthode des fonctions génératrices).`, ""], a: [
      [R`$\E[e^{\lambda B_{t+s}}\mid\F_t]=\E[e^{\lambda(B_{t+s}-B_t)}e^{\lambda B_t}\mid\F_t]=e^{\lambda B_t}\E[e^{\lambda(B_{t+s}-B_t)}\mid\F_t]$ par (P4).`, ""],
      [R`$B_{t+s}-B_t$ est indépendant de $\F_t$ (P5) : $=e^{\lambda B_t}\E[e^{\lambda(B_{t+s}-B_t)}]=e^{\lambda B_t+\lambda^2s/2}$.`, ""],
      [R`En conditionnant par $\sigma(B_t)\subset\F_t$, les mêmes étapes donnent la même expression, car $B_{t+s}-B_t$ est indépendant de $B_t$.`, ""],
      [R`Les lois conditionnelles ont même f.g.m., donc sont égales : $\E[f(B_{t+s})\mid\F_t]=\E[f(B_{t+s})\mid B_t]$, et $B_{t+s}\mid\F_t\sim\Norm(B_t,s)$.`, ""]],
      k: [[R`(P4) puis (P5)`, ""], [R`F.g.m. $e^{\lambda^2s/2}$`, ""], [R`Même calcul avec $\sigma(B_t)$`, ""], [R`La f.g.m. caractérise la loi`, ""]] },
    { lv: 2, s: "varq", type: "calc", q: [R`Montrer que si $\beta\gt\frac12$, $B(t)/t^\beta\to0$ en moyenne quadratique quand $t\to\infty$.`, ""], a: [
      [R`$\E[B_t/t^\beta]=0$ et $\Var(B_t/t^\beta)=t/t^{2\beta}=t^{1-2\beta}$.`, ""],
      [R`L’espérance étant nulle, $\E[(B_t/t^\beta)^2]=t^{-(2\beta-1)}\to0$ dès que $2\beta-1\gt0$.`, ""],
      [R`Le seuil est optimal : pour $\beta=\frac12$, $B_t/\sqrt t\sim\Norm(0,1)$ pour tout $t$.`, ""]],
      k: [[R`$\Var(aX)=a^2\Var X$`, ""], [R`Moment d’ordre 2 = variance quand l’espérance est nulle`, ""], [R`Condition $2\beta-1\gt0$`, ""]] }
  ],
  studies: [
    { lv: 2, t: ["Calculs gaussiens sur le brownien", ""], intro: R`<p>$B$ est un MB standard. Pas de calculatrice : on laisse $N(\cdot)$ (fonction de répartition de $\Norm(0,1)$) dans les réponses.</p>`, steps: [
      { q: [R`Calculer $\Var(B_1+B_2+B_3)$.`, ""], a: R`<p>$\sum_{i,j}\Cov(B_i,B_j)=\sum_{i,j}\min(i,j)=(1+2+3)+2(1+1+2)=6+8=14$.</p>` },
      { q: [R`Calculer $\Cov(B_3-B_1,\ B_2)$.`, ""], a: R`<p>$\Cov(B_3,B_2)-\Cov(B_1,B_2)=2-1=1$. (Seule la partie $[1,2]$ de l’accroissement chevauche $[0,2]$.)</p>` },
      { q: [R`Calculer $\P(B_4\gt2)$.`, ""], a: R`<p>$B_4=2Z$ avec $Z\sim\Norm(0,1)$ : $\P(Z\gt1)=1-N(1)=N(-1)$.</p>` },
      { q: [R`Calculer $\E[B_2\mid B_1]$ et $\Var(B_2\mid B_1)$.`, ""], a: R`<p>Markov : $B_2\mid\F_1\sim\Norm(B_1,1)$, donc $\E[B_2\mid B_1]=B_1$ et $\Var(B_2\mid B_1)=1$.</p>` }
    ] },
    { lv: 3, t: ["Covariance déduite de la propriété de martingale", ""], intro: R`<p>On retrouve $\Cov(B_s,B_t)=s\wedge t$ sans utiliser l’indépendance des accroissements, seulement la martingale. Soit $s\le t$.</p>`, steps: [
      { q: [R`Écrire $\E[B_sB_t]$ avec l’espérance totale.`, ""], a: R`<p>(P2) : $\E[B_sB_t]=\E\big[\E[B_sB_t\mid\F_s]\big]$.</p>` },
      { q: [R`Simplifier l’espérance conditionnelle.`, ""], a: R`<p>(P4) $B_s$ est $\F_s$-mesurable : $\E[B_sB_t\mid\F_s]=B_s\E[B_t\mid\F_s]=B_s^2$ (martingale).</p>` },
      { q: [R`Conclure et généraliser.`, ""], a: R`<p>$\Cov(B_s,B_t)=\E[B_s^2]=s$. Pour toute martingale centrée de carré intégrable : $\Cov(M_s,M_t)=\E[M_s^2]$ pour $s\le t$.</p>` }
    ] },
    { lv: 3, t: ["L’indépendance se lit sur la covariance", ""], intro: R`<p>Montrer que, pour $r\le s\le t\le u$, $B_u-B_t$ et $B_s-B_r$ sont indépendants, en utilisant seulement $\Cov(B_a,B_b)=a\wedge b$ et le caractère gaussien.</p>`, steps: [
      { q: [R`Développer la covariance par bilinéarité.`, ""], a: R`<p>$\Cov(B_u-B_t,B_s-B_r)=\Cov(B_u,B_s)-\Cov(B_u,B_r)-\Cov(B_t,B_s)+\Cov(B_t,B_r)$.</p>` },
      { q: [R`Calculer.`, ""], a: R`<p>$=s-r-s+r=0$.</p>` },
      { q: [R`Conclure.`, ""], a: R`<p>Le couple est gaussien (combinaison linéaire de valeurs d’un processus gaussien) et décorrélé : les deux accroissements sont indépendants.</p>` }
    ] }
  ],
  exos: ["covMB", "varQuad"]
});
})();
