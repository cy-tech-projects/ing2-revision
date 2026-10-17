/* Chapitre 3 — Martingales issues du mouvement brownien (cours de T. Guillaume).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch3", num: 3, title: "Martingales issues du mouvement brownien", fr: "",
  blurb: "La méthode de vérification (intégrabilité, adaptation, $\\E[X_t\\mid\\F_s]=X_s$), le MBA, $B_t^2-t$, la martingale exponentielle, $B_t^3-3tB_t$ et les polynômes d’Hermite, le produit de deux browniens indépendants, et le calcul d’espérances par conditionnement.",
  sections: [
    { id: "methode", t: "Le geste de base et la méthode", tf: "", html: R`
${METH("montrer que $X_t$ est une $(\\F_t)$-martingale", R`<ol><li><b>Intégrabilité</b> : $\E|X_t|\lt\infty$ (Cauchy–Schwarz, inégalité triangulaire, moments gaussiens).</li><li><b>Adaptation</b> : $X_t$ fonction de $(t,B_t)$ ou de $(B_u)_{u\le t}$.</li><li><b>Propriété de martingale</b> : décomposer $B_t=B_s+\Delta$ avec $\Delta=B_t-B_s\sim\Norm(0,t-s)$ indépendant de $\F_s$, sortir ce qui est connu (P4), intégrer ce qui est indépendant (P5).</li></ol>`)}
${LEM("lemme de gel", R`<p>$\E[f(B_s,\Delta)\mid\F_s]=g(B_s)$ avec $g(x)=\E[f(x,\Delta)]$ : on remplace $B_s$ par une constante $x$ et on calcule une espérance gaussienne ordinaire.</p>`)}
${PROP("moments utiles de $\\Delta\\sim\\Norm(0,h)$", R`<p>$\E[\Delta]=\E[\Delta^3]=0$, $\E[\Delta^2]=h$, $\E[\Delta^4]=3h^2$, $\E[e^{u\Delta}]=e^{u^2h/2}$.</p>`)}
${THM("le MB est une martingale", R`<p>$\E[B_t\mid\F_s]=B_s+\E[\Delta]=B_s$ ; $\E|B_t|=\sqrt{2t/\pi}$.</p>`)}` },
    { id: "mba", t: "Le mouvement brownien arithmétique", tf: "", html: R`
${DEF("MBA", R`<p>$X_t=\mu t+\sigma B_t$ ($\mu\in\R$, $\sigma\gt0$) : MB avec dérive.</p>`)}
${PROP("régime selon le signe de $\\mu$", R`<p>$\E[X_t\mid\F_s]=X_s+\mu(t-s)$ : sous-martingale si $\mu\gt0$, martingale si $\mu=0$, surmartingale si $\mu\lt0$. Et $X_t-\mu t$ est une martingale : on « retire la dérive ».</p>`)}` },
    { id: "b2", t: "La martingale $B_t^2-t$", tf: "", html: R`
${THM("", R`<p>$X_t=B_t^2-t$ est une $(\F_t)$-martingale.</p>`)}
${PROOF(R`<p>Intégrabilité : $\E|B_t^2-t|\le\E[B_t^2]+t=2t$. Propriété : $B_t^2=B_s^2+2B_s\Delta+\Delta^2$, donc
$$\E[B_t^2\mid\F_s]=B_s^2+2B_s\E[\Delta]+\E[\Delta^2]=B_s^2+(t-s),$$
d’où $\E[B_t^2-t\mid\F_s]=B_s^2-s$.</p>`)}
${KEY(R`$B_t^2$ est une sous-martingale de compensateur $t$ (Doob–Meyer : $B_t^2=(B_t^2-t)+t$) ; le processus croissant $t$ est la variation quadratique.`)}` },
    { id: "expo", t: "La martingale exponentielle et le MBG", tf: "", html: R`
${THM("martingale exponentielle", R`<p>Pour tout $u\in\R$, $X_t=\exp\big(uB_t-\frac{u^2t}{2}\big)$ est une $(\F_t)$-martingale, d’espérance $1$.</p>`)}
${PROOF(R`<p>$\E[e^{uB_t}\mid\F_s]=e^{uB_s}\E[e^{u\Delta}]=e^{uB_s+u^2(t-s)/2}$, donc $\E[X_t\mid\F_s]=e^{uB_s+u^2(t-s)/2-u^2t/2}=e^{uB_s-u^2s/2}=X_s$. Intégrabilité : $X_t\gt0$ et $\E[X_t]=1$.</p>`)}
${REM("un paradoxe instructif", R`<p>$\E[X_t]=1$ pour tout $t$, et pourtant $X_t\to0$ p.s. (car $uB_t-u^2t/2\sim-u^2t/2\to-\infty$ puisque $B_t/t\to0$). La convergence p.s. ne transporte pas les espérances.</p>`)}
${PROP("MBG", R`<p>$S_t=S_0\exp\big((\mu-\frac{\sigma^2}{2})t+\sigma B_t\big)$ : $\E[S_t\mid\F_s]=S_se^{\mu(t-s)}$, $\E[S_t]=S_0e^{\mu t}$, $\Var(S_t)=S_0^2e^{2\mu t}(e^{\sigma^2t}-1)$. Donc $e^{-\mu t}S_t$ est une martingale ; sous la probabilité risque-neutre ($\mu=r$), le prix actualisé $e^{-rt}S_t$ est une martingale.</p>`)}
${TRAP(R`$e^{B_t}$ n’est <b>pas</b> une martingale : $\E[e^{B_t}\mid\F_s]=e^{B_s}e^{(t-s)/2}\gt e^{B_s}$ (sous-martingale, Jensen). $e^{B_t-ct}$ est une martingale pour $c=\frac12$, une sous-martingale si $c\lt\frac12$, une surmartingale si $c\gt\frac12$.`)}` },
    { id: "hermite", t: "Martingales polynomiales (Hermite)", tf: "", html: R`
${THM("", R`<p>$M_t=B_t^3-3tB_t$ est une $(\F_t)$-martingale.</p>`)}
${PROOF(R`<p>Lemme de gel avec $h=t-s$ : $g(x)=\E[(x+\Delta)^3-3t(x+\Delta)]=x^3+3x\E[\Delta^2]-3tx=x^3+3xh-3tx=x^3-3sx$. Donc $\E[M_t\mid\F_s]=B_s^3-3sB_s=M_s$. Intégrabilité : $\E|B_t|^3+3t\E|B_t|\lt\infty$.</p>`)}
${PROP("polynômes d’Hermite", R`<p>On définit $H_n$ par $\exp\big(ux-\frac{u^2t}{2}\big)=\sum_{n\ge0}\frac{u^n}{n!}H_n(x,t)$. Alors $H_n(B_t,t)$ est une martingale pour tout $n$ :</p>
${TBL(["$n$", "$H_n(x,t)$"], [["0", "$1$"], ["1", "$x$"], ["2", "$x^2-t$"], ["3", "$x^3-3tx$"], ["4", "$x^4-6tx^2+3t^2$"], ["5", "$x^5-10tx^3+15t^2x$"]], 9)}`)}
${KEY(R`Critère qui unifie tout (démontré au chapitre 4 par la formule d’Itô) : $f(t,B_t)$ est une martingale dès que $\partial_tf+\frac12\partial_{xx}f=0$ (équation de la chaleur rétrograde). Ex. $f=x^2-t$ : $-1+\frac12\cdot2=0$.`)}` },
    { id: "produit", t: "Produit de deux browniens indépendants", tf: "", html: R`
${THM("", R`<p>Si $B_1$ et $B_2$ sont deux MB indépendants, $B_1(t)B_2(t)$ est une martingale pour la <b>filtration conjointe</b> $\F_t=\sigma\big(B_1(u),B_2(u),u\le t\big)$.</p>`)}
${PROOF(R`<p>Avec $\Delta_i=B_i(t)-B_i(s)$, indépendants entre eux et de $\F_s$ :
$$B_1(t)B_2(t)=B_1(s)B_2(s)+B_1(s)\Delta_2+B_2(s)\Delta_1+\Delta_1\Delta_2 .$$
Les trois derniers termes ont une espérance conditionnelle nulle ($\E[\Delta_1\Delta_2]=\E[\Delta_1]\E[\Delta_2]=0$). Intégrabilité : $\E|B_1B_2|=\E|B_1|\,\E|B_2|=2t/\pi$.</p>`)}
${TRAP(R`Pour la filtration de $B_1$ seule, $B_1B_2$ n’est même pas adapté. Pour deux browniens corrélés ($\dd\langle B_1,B_2\rangle=\rho\,\dd t$), c’est $B_1B_2-\rho t$ qui est une martingale.`)}` },
    { id: "calculs", t: "Calculer des espérances grâce aux martingales", tf: "", html: R`
${METH("calculer $\\E[\\varphi(B_s)\\psi(B_t)]$, $s\\lt t$", R`<p>Conditionner par l’information la plus ancienne :
$$\E[\varphi(B_s)\psi(B_t)]\overset{(P2)}{=}\E\big[\E[\varphi(B_s)\psi(B_t)\mid\F_s]\big]\overset{(P4)}{=}\E\big[\varphi(B_s)\,\E[\psi(B_t)\mid\F_s]\big],$$
puis remplacer $\E[\psi(B_t)\mid\F_s]$ grâce à une martingale connue : il ne reste qu’une gaussienne $B_s$.</p>`)}
${TBL(["Martingale utilisée", "Ce qu’elle donne", "Application"], [["$B_t$", "$\\E[B_t\\mid\\F_s]=B_s$", "$\\E[B_sB_t]=s$"], ["$B_t^2-t$", "$\\E[B_t^2\\mid\\F_s]=B_s^2+t-s$", "$\\E[B_sB_t^2]=0$"], ["$e^{B_t-t/2}$", "$\\E[e^{B_t}\\mid\\F_s]=e^{B_s+(t-s)/2}$", "$\\E[B_s^2e^{B_t}]=(s+s^2)e^{t/2}$"], ["$B_t^2-t$", "idem", "$\\E[B_s^2B_t^2]=2s^2+st$"]], 9)}
<p>Conséquence : $\Cov(B_s^2,B_t^2)=2s^2+st-st=2s^2$ pour $s\le t$.</p>` }
  ],
  defs: [
    { s: "methode", t: [R`Méthode « martingale »`, ""], d: [R`Intégrabilité + adaptation + $\E[X_t\mid\F_s]=X_s$ en décomposant $B_t=B_s+(B_t-B_s)$, (P4) puis (P5).`, ""] },
    { s: "mba", t: [R`Régime du MBA $\mu t+\sigma B_t$`, ""], d: [R`$\E[X_t\mid\F_s]=X_s+\mu(t-s)$ : sous-martingale ($\mu\gt0$), martingale ($\mu=0$), surmartingale ($\mu\lt0$).`, ""] },
    { s: "b2", t: [R`Martingale $B_t^2-t$`, ""], d: [R`$\E[B_t^2\mid\F_s]=B_s^2+t-s$, donc $B_t^2-t$ est une martingale ; $B_t^2$ est une sous-martingale de compensateur $t$.`, ""] },
    { s: "expo", t: [R`Martingale exponentielle`, ""], d: [R`$\exp(uB_t-u^2t/2)$ est une martingale d’espérance 1 (qui tend pourtant vers 0 p.s.).`, ""] },
    { s: "expo", t: [R`Moments du MBG`, ""], d: [R`$S_t=S_0e^{(\mu-\sigma^2/2)t+\sigma B_t}$ : $\E[S_t\mid\F_s]=S_se^{\mu(t-s)}$, $\E[S_t]=S_0e^{\mu t}$, $\Var S_t=S_0^2e^{2\mu t}(e^{\sigma^2t}-1)$.`, ""] },
    { s: "expo", t: [R`$e^{B_t-ct}$`, ""], d: [R`Martingale si $c=1/2$, sous-martingale si $c\lt1/2$, surmartingale si $c\gt1/2$.`, ""] },
    { s: "hermite", t: [R`Martingale $B_t^3-3tB_t$`, ""], d: [R`Lemme de gel : $g(x)=x^3+3x(t-s)-3tx=x^3-3sx$, donc $\E[M_t\mid\F_s]=M_s$.`, ""] },
    { s: "hermite", t: [R`Polynômes d’Hermite`, ""], d: [R`$e^{ux-u^2t/2}=\sum_n\frac{u^n}{n!}H_n(x,t)$ ; $H_n(B_t,t)$ martingale ; $H_2=x^2-t$, $H_3=x^3-3tx$, $H_4=x^4-6tx^2+3t^2$.`, ""] },
    { s: "produit", t: [R`Produit de deux MB indépendants`, ""], d: [R`$B_1(t)B_2(t)$ est une martingale pour la filtration conjointe de $(B_1,B_2)$.`, ""] },
    { s: "calculs", t: [R`$\E[B_s^2B_t^2]$ et $\Cov(B_s^2,B_t^2)$`, ""], d: [R`Pour $s\le t$ : $\E[B_s^2B_t^2]=\E[B_s^4]+(t-s)s=2s^2+st$, et $\Cov(B_s^2,B_t^2)=2s^2$.`, ""] }
  ],
  formulas: [
    { n: ["Espérances conditionnelles de base", ""], f: R`$$\E[B_t\mid\F_s]=B_s,\quad \E[B_t^2\mid\F_s]=B_s^2+t-s,\quad \E[e^{uB_t}\mid\F_s]=e^{uB_s+\frac{u^2}{2}(t-s)}$$` },
    { n: ["Martingales browniennes", ""], f: R`$$B_t,\qquad B_t^2-t,\qquad e^{uB_t-\frac{u^2}{2}t},\qquad B_t^3-3tB_t,\qquad B_t^4-6tB_t^2+3t^2$$` },
    { n: ["Moments du MBG", ""], f: R`$$\E[S_t]=S_0e^{\mu t},\qquad \Var(S_t)=S_0^2e^{2\mu t}\big(e^{\sigma^2t}-1\big),\qquad \E[S_t\mid\F_s]=S_se^{\mu(t-s)}$$` },
    { n: ["Moments croisés ($s\\le t$)", ""], f: R`$$\E[B_sB_t^2]=0,\qquad \E[B_s^2B_t^2]=2s^2+st,\qquad \E[B_s^2e^{B_t}]=(s+s^2)e^{t/2}$$` },
    { n: ["Critère « chaleur »", ""], f: R`$$\partial_tf+\tfrac12\partial_{xx}f=0\ \Longrightarrow\ f(t,B_t)\ \text{martingale}$$` },
    { n: ["Pont brownien", ""], f: R`$$\E[B_s\mid B_t]=\frac{s}{t}B_t,\qquad 0\lt s\lt t$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "b2", q: [R`Pour $s\le t$, que vaut $\E[B_t^2\mid\F_s]$ ?`, ""], o: [[R`$B_s^2+t-s$`, ""], [R`$B_s^2$`, ""], [R`$t$`, ""], [R`$B_s^2+t$`, ""]], e: R`$B_t^2=B_s^2+2B_s\Delta+\Delta^2$ et $\E[\Delta^2]=t-s$. $B_s^2$ oublie $\Delta^2$ ; $t$ est l’espérance non conditionnelle ; $B_s^2+t$ compte deux fois $[0,s]$.` },
    { lv: 2, s: "expo", q: [R`Pour quelle valeur de $c$ le processus $e^{2B_t-ct}$ est-il une martingale ?`, ""], o: [[R`$c=2$`, ""], [R`$c=1$`, ""], [R`$c=4$`, ""], [R`$c=\frac12$`, ""]], e: R`$e^{uB_t-u^2t/2}$ avec $u=2$ : $c=u^2/2=2$. $c=4$ oublie le $\frac12$ ; $c=\frac12$ est la valeur pour $u=1$.` },
    { lv: 3, s: "calculs", q: [R`Pour $s\le t$, que vaut $\E[B_sB_t^2]$ ?`, ""], o: [[R`$0$`, ""], [R`$s(t-s)$`, ""], [R`$st$`, ""], [R`$s^2$`, ""]], e: R`$\E[B_s\E[B_t^2\mid\F_s]]=\E[B_s(B_s^2+t-s)]=\E[B_s^3]+(t-s)\E[B_s]=0$ : moments impairs nuls.` },
    { lv: 3, s: "calculs", q: [R`Que vaut $\E[B_1^2B_3^2]$ ?`, ""], o: [[R`$5$`, ""], [R`$3$`, ""], [R`$4$`, ""], [R`$9$`, ""]], e: R`$2s^2+st=2+3=5$ : $\E[B_1^2(B_1^2+2)]=\E[B_1^4]+2=3+2$. $3=st$ croit $B_1^2$ et $B_3^2$ indépendants ; $4=s^2+st$ oublie le facteur 3 de $\E[B_s^4]=3s^2$ ; $9=t^2$ n’a pas de sens ici.` },
    { lv: 4, s: "calculs", q: [R`Pour $s\lt t$, que vaut $\E\big[B_s^2e^{B_t}\big]$ ?`, ""], o: [[R`$(s+s^2)e^{t/2}$`, ""], [R`$s\,e^{t/2}$`, ""], [R`$(s+s^2)e^{s/2}$`, ""], [R`$s^2e^{t/2}$`, ""]], e: R`$\E[e^{B_t}\mid\F_s]=e^{B_s+(t-s)/2}$ puis $\E[B_s^2e^{B_s}]=(s+s^2)e^{s/2}$ (dériver deux fois la f.g.m. $e^{\lambda^2s/2}$ en $\lambda=1$). Produit : $(s+s^2)e^{s/2}e^{(t-s)/2}=(s+s^2)e^{t/2}$. Les autres oublient un terme de la dérivée seconde ou le facteur $e^{(t-s)/2}$.` },
    { lv: 3, s: "hermite", q: [R`Quel processus est une martingale ?`, ""], o: [[R`$B_t^4-6tB_t^2+3t^2$`, ""], [R`$B_t^4-3t^2$`, ""], [R`$B_t^4-6tB_t^2$`, ""], [R`$B_t^4-4tB_t^2+t^2$`, ""]], e: R`C’est $H_4$ : $\partial_t f=-6x^2+6t$, $\frac12\partial_{xx}f=6x^2-6t$, somme nulle. $B_t^4-3t^2$ a une espérance nulle mais n’est pas une martingale ($\partial_tf+\frac12f''=-6t+6x^2\neq0$).` },
    { lv: 4, s: "produit", q: [R`$B_1,B_2$ sont deux MB de corrélation $\rho$ ($\dd\langle B_1,B_2\rangle_t=\rho\,\dd t$). Quel processus est une martingale ?`, ""], o: [[R`$B_1(t)B_2(t)-\rho t$`, ""], [R`$B_1(t)B_2(t)$`, ""], [R`$B_1(t)B_2(t)-t$`, ""], [R`$B_1(t)B_2(t)+\rho t$`, ""]], e: R`Règle du produit : $\dd(B_1B_2)=B_2\dd B_1+B_1\dd B_2+\rho\,\dd t$. Il faut retirer le terme de covariation $\rho t$. Le produit seul n’est une martingale que si $\rho=0$.` },
    { lv: 2, s: "expo", q: [R`$S_t=S_0e^{(\mu-\sigma^2/2)t+\sigma B_t}$. Que vaut $\E[S_t]$ ?`, ""], o: [[R`$S_0e^{\mu t}$`, ""], [R`$S_0e^{(\mu-\sigma^2/2)t}$`, ""], [R`$S_0e^{(\mu+\sigma^2/2)t}$`, ""], [R`$S_0$`, ""]], e: R`$\E[e^{\sigma B_t}]=e^{\sigma^2t/2}$ compense exactement le $-\sigma^2t/2$. Oublier la f.g.m. donne $S_0e^{(\mu-\sigma^2/2)t}$ (c’est la médiane).` }
  ],
  open: [
    { lv: 1, s: "mba", type: "calc", q: [R`Montrer que le MBA $X_t=\mu t+\sigma B_t$ est une sous- ou une surmartingale selon le signe de $\mu$.`, ""], a: [
      [R`Intégrable : $\E|X_t|\le|\mu|t+\sigma\E|B_t|=|\mu|t+\sigma\sqrt{2t/\pi}$ ; adapté.`, ""],
      [R`$\E[X_t\mid\F_s]=\mu t+\sigma\E[B_t\mid\F_s]=\mu t+\sigma B_s=X_s+\mu(t-s)$.`, ""],
      [R`$\mu\gt0$ : $\E[X_t\mid\F_s]\ge X_s$, sous-martingale ; $\mu\lt0$ : surmartingale ; $\mu=0$ : martingale.`, ""]],
      k: [[R`Intégrabilité`, ""], [R`$\E[X_t\mid\F_s]=X_s+\mu(t-s)$`, ""], [R`Discussion selon le signe de $\mu$`, ""]] },
    { lv: 2, s: "b2", type: "calc", q: [R`Montrer que $X_t=B_t^2-t$ est une $\F_t$-martingale.`, ""], a: [
      [R`Intégrabilité : $\E|B_t^2-t|\le t+t=2t$. Adaptation : fonction de $(t,B_t)$.`, ""],
      [R`$B_t^2=(B_s+\Delta)^2=B_s^2+2B_s\Delta+\Delta^2$ avec $\Delta=B_t-B_s\indep\F_s$.`, ""],
      [R`(P4)–(P5) : $\E[B_t^2\mid\F_s]=B_s^2+2B_s\E[\Delta]+\E[\Delta^2]=B_s^2+t-s$.`, ""],
      [R`Donc $\E[B_t^2-t\mid\F_s]=B_s^2-s=X_s$.`, ""]],
      k: [[R`Décomposition $B_t=B_s+\Delta$`, ""], [R`$\E[\Delta]=0$, $\E[\Delta^2]=t-s$`, ""], [R`(P4) et (P5) cités`, ""]] },
    { lv: 2, s: "expo", type: "calc", q: [R`Montrer que $X_t=\exp\big(uB_t-\frac{u^2t}{2}\big)$, $u\in\R$, est une $\F_t$-martingale.`, ""], a: [
      [R`$X_t\gt0$ et $\E[X_t]=e^{-u^2t/2}\E[e^{uB_t}]=e^{-u^2t/2}e^{u^2t/2}=1$ : intégrable.`, ""],
      [R`$\E[e^{uB_t}\mid\F_s]=e^{uB_s}\E[e^{u(B_t-B_s)}\mid\F_s]=e^{uB_s}\E[e^{u(B_t-B_s)}]=e^{uB_s+u^2(t-s)/2}$.`, ""],
      [R`Donc $\E[X_t\mid\F_s]=e^{uB_s+u^2(t-s)/2-u^2t/2}=e^{uB_s-u^2s/2}=X_s$.`, ""]],
      k: [[R`F.g.m. gaussienne`, ""], [R`(P4) puis (P5)`, ""], [R`Simplification des exposants`, ""]] },
    { lv: 3, s: "calculs", type: "calc", q: [R`Calculer $\E[B(s)B^2(t)]$ pour $0\le s\le t$.`, ""], a: [
      [R`On conditionne par $\F_s$ : $\E[B_sB_t^2]=\E\big[B_s\E[B_t^2\mid\F_s]\big]$ (P2, P4).`, ""],
      [R`$\E[B_t^2\mid\F_s]=B_s^2+t-s$ (martingale $B^2-t$).`, ""],
      [R`$\E[B_sB_t^2]=\E[B_s^3]+(t-s)\E[B_s]=0$ : les moments impairs d’une gaussienne centrée sont nuls.`, ""]],
      k: [[R`Conditionner par la date la plus ancienne`, ""], [R`Utiliser $B^2-t$`, ""], [R`Moments impairs nuls`, ""]] },
    { lv: 4, s: "calculs", type: "calc", q: [R`Montrer que $\E\big[B^2(s)e^{B(t)}\big]=(s+s^2)e^{t/2}$ pour $0\le s\lt t$.`, ""], a: [
      [R`(P2)+(P4) : $\E[B_s^2e^{B_t}]=\E\big[B_s^2\,\E[e^{B_t}\mid\F_s]\big]=e^{(t-s)/2}\E[B_s^2e^{B_s}]$, car $\E[e^{B_t}\mid\F_s]=e^{B_s+(t-s)/2}$.`, ""],
      [R`$\E[B_s^2e^{B_s}]=\frac{\dd^2}{\dd\lambda^2}\E[e^{\lambda B_s}]\big|_{\lambda=1}=\frac{\dd^2}{\dd\lambda^2}e^{\lambda^2s/2}\big|_{\lambda=1}=(s+\lambda^2s^2)e^{\lambda^2s/2}\big|_{\lambda=1}=(s+s^2)e^{s/2}$.`, ""],
      [R`Produit : $(s+s^2)e^{s/2}e^{(t-s)/2}=(s+s^2)e^{t/2}$.`, ""]],
      k: [[R`Espérance conditionnelle de $e^{B_t}$`, ""], [R`Dérivée seconde de la f.g.m. (ou changement de mesure)`, ""], [R`Assemblage des exponentielles`, ""]] },
    { lv: 3, s: "hermite", type: "calc", q: [R`Montrer que $M_t=B_t^3-3tB_t$ est une $\F_t$-martingale.`, ""], a: [
      [R`Intégrabilité : $\E|M_t|\le\E|B_t|^3+3t\E|B_t|\lt\infty$.`, ""],
      [R`$\E[B_t^3\mid\F_s]=B_s^3+3B_s^2\E[\Delta]+3B_s\E[\Delta^2]+\E[\Delta^3]=B_s^3+3(t-s)B_s$.`, ""],
      [R`$\E[M_t\mid\F_s]=B_s^3+3(t-s)B_s-3tB_s=B_s^3-3sB_s=M_s$.`, ""]],
      k: [[R`Développement du cube`, ""], [R`$\E[\Delta^3]=0$, $\E[\Delta^2]=t-s$`, ""], [R`Simplification $3(t-s)-3t=-3s$`, ""]] },
    { lv: 3, s: "produit", type: "calc", q: [R`$B_1,B_2$ deux MB indépendants. Montrer que $B_1(t)B_2(t)$ est une martingale (préciser la filtration).`, ""], a: [
      [R`Filtration conjointe $\F_t=\sigma(B_1(u),B_2(u),u\le t)$ ; pour celle d’un seul brownien, le produit n’est pas adapté.`, ""],
      [R`Avec $\Delta_i=B_i(t)-B_i(s)$ : $B_1(t)B_2(t)=B_1(s)B_2(s)+B_1(s)\Delta_2+B_2(s)\Delta_1+\Delta_1\Delta_2$.`, ""],
      [R`$(\Delta_1,\Delta_2)$ est indépendant de $\F_s$ et ses composantes sont indépendantes : $\E[\Delta_1\Delta_2\mid\F_s]=\E[\Delta_1]\E[\Delta_2]=0$ ; les deux termes croisés sont nuls par (P4)–(P5).`, ""],
      [R`$\E[B_1(t)B_2(t)\mid\F_s]=B_1(s)B_2(s)$ ; intégrabilité : $\E|B_1B_2|=\E|B_1|\E|B_2|=2t/\pi$.`, ""]],
      k: [[R`Choix de la filtration conjointe`, ""], [R`Développement du produit`, ""], [R`Indépendance des deux accroissements`, ""]] },
    { lv: 4, s: "calculs", type: "calc", q: [R`Pour $0\lt s\lt t$, montrer que $\E[B_s\mid B_t]=\frac st B_t$ (pont brownien).`, ""], a: [
      [R`On cherche $a$ tel que $B_s-aB_t$ soit indépendant de $B_t$ : le couple est gaussien, il suffit d’annuler la covariance.`, ""],
      [R`$\Cov(B_s-aB_t,B_t)=s-at=0\iff a=s/t$.`, ""],
      [R`Alors $\E[B_s\mid B_t]=\E[B_s-\frac stB_t\mid B_t]+\frac stB_t=\E[B_s-\frac stB_t]+\frac stB_t=\frac stB_t$.`, ""]],
      k: [[R`Décomposition orthogonale`, ""], [R`Gaussien : covariance nulle $\Rightarrow$ indépendance`, ""], [R`(P5) et (P4)`, ""]] }
  ],
  studies: [
    { lv: 3, t: ["Covariance des carrés", ""], intro: R`<p>Pour $0\le s\le t$, on veut $\Cov(B_s^2,B_t^2)$.</p>`, steps: [
      { q: [R`Calculer $\E[B_s^2B_t^2]$.`, ""], a: R`<p>$\E[B_s^2\E[B_t^2\mid\F_s]]=\E[B_s^2(B_s^2+t-s)]=3s^2+s(t-s)=2s^2+st$.</p>` },
      { q: [R`En déduire la covariance.`, ""], a: R`<p>$\Cov=2s^2+st-\E[B_s^2]\E[B_t^2]=2s^2+st-st=2s^2$.</p>` },
      { q: [R`Vérifier pour $s=t$.`, ""], a: R`<p>$\Var(B_t^2)=\E[B_t^4]-t^2=2t^2$ ✓.</p>` }
    ] },
    { lv: 3, t: ["Moments du MBG", ""], intro: R`<p>$S_t=S_0\exp\big((\mu-\frac12\sigma^2)t+\sigma B_t\big)$, $s\le t$.</p>`, steps: [
      { q: [R`Calculer $\E[S_t\mid\F_s]$.`, ""], a: R`<p>$S_t=S_s\exp\big((\mu-\frac{\sigma^2}{2})(t-s)+\sigma(B_t-B_s)\big)$, donc $\E[S_t\mid\F_s]=S_se^{(\mu-\sigma^2/2)(t-s)}e^{\sigma^2(t-s)/2}=S_se^{\mu(t-s)}$.</p>` },
      { q: [R`Calculer $\E[S_t]$ et $\E[S_t^2]$.`, ""], a: R`<p>$\E[S_t]=S_0e^{\mu t}$ ; $S_t^2=S_0^2e^{(2\mu-\sigma^2)t+2\sigma B_t}$, $\E[S_t^2]=S_0^2e^{(2\mu-\sigma^2)t+2\sigma^2t}=S_0^2e^{(2\mu+\sigma^2)t}$.</p>` },
      { q: [R`En déduire $\Var(S_t)$ et une martingale.`, ""], a: R`<p>$\Var S_t=S_0^2e^{2\mu t}(e^{\sigma^2t}-1)$ ; $e^{-\mu t}S_t=S_0e^{\sigma B_t-\sigma^2t/2}$ est la martingale exponentielle.</p>` }
    ] },
    { lv: 2, t: ["Corriger une exponentielle", ""], intro: R`<p>On étudie $Y_t=e^{B_t-ct}$, $c\in\R$.</p>`, steps: [
      { q: [R`Calculer $\E[Y_t\mid\F_s]$.`, ""], a: R`<p>$e^{-ct}\E[e^{B_t}\mid\F_s]=e^{-ct}e^{B_s+(t-s)/2}=Y_s\,e^{(\frac12-c)(t-s)}$.</p>` },
      { q: [R`Discuter selon $c$.`, ""], a: R`<p>$c=\frac12$ : martingale ; $c\lt\frac12$ : sous-martingale ; $c\gt\frac12$ : surmartingale. En particulier $e^{B_t}$ ($c=0$) n’est pas une martingale.</p>` }
    ] }
  ],
  exos: ["momentsMB", "hermiteC"]
});
})();
