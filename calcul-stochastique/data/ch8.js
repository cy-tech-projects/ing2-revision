/* Chapitre 8 — Options sur deux actifs (cours « 10 bivariate gaussian PDF », « 11 valuation of quanto option »,
   « 12 valuation of a few classical options on two assets »). Les supports sont en anglais ; la fiche est en français.
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch8", num: 8, title: "Options sur deux actifs", fr: "",
  blurb: "Gaussienne bivariée et décorrélation, covariation de deux diffusions, option quanto, best-of / worst-of à strike nul, option d’échange, best-of avec strike (loi normale bivariée $N_2$). Question II de l’examen 2025.",
  sections: [
    { id: "bivar", t: "Loi normale bivariée", tf: "", html: R`
${PROP("décomposition orthogonale", R`<p>Si $X,Y\sim\Norm(0,1)$ ont un coefficient de corrélation $\rho$ (et forment un couple gaussien), alors
$$Y=\rho X+\sqrt{1-\rho^2}\,V,\qquad V\sim\Norm(0,1)\ \text{indépendante de } X .$$</p>`)}
${PROOF(R`<p>Les combinaisons linéaires de variables conjointement normales forment un espace vectoriel : $Y=\lambda_1X+\lambda_2V$ avec $V\sim\Norm(0,1)$ indépendante de $X$. Bilinéarité : $\rho=\Cov(X,Y)=\lambda_1\Var X+\lambda_2\Cov(X,V)=\lambda_1$. Variance : $\rho^2+\lambda_2^2=1$, $\lambda_2=\pm\sqrt{1-\rho^2}$ ; sachant $X$, le coefficient de $V$ est l’écart-type de $Y$, positif : $\lambda_2=\sqrt{1-\rho^2}$.</p>`)}
${PROP("densité conjointe et fonction de répartition", R`<p>Sachant $X=x$, $Y\sim\Norm(\rho x,1-\rho^2)$, donc $f_{X,Y}(x,y)=f_X(x)f_{Y\mid X}(y\mid x)$ et
$$N_2(a,b;\rho):=\P(X\le a,Y\le b)=\int_{-\infty}^a\int_{-\infty}^b\frac{1}{2\pi\sqrt{1-\rho^2}}\exp\Big(-\frac{x^2}{2}-\frac{(y-\rho x)^2}{2(1-\rho^2)}\Big)\dd y\,\dd x .$$
En particulier, pour un vecteur gaussien, orthogonalité ($\rho=0$) $\iff$ indépendance.</p>`)}
${PROP("règles de signe pour $N_2$", R`<p>$\P(X\gt a,Y\gt b)=N_2(-a,-b;\rho)$ ; $\P(X\gt a,Y\lt b)=\P(-X\lt-a,Y\lt b)=N_2(-a,b;-\rho)$. Pour $U\sim\Norm(m_U,s_U^2)$, $V\sim\Norm(m_V,s_V^2)$ de corrélation $\theta$ : $\P(U\gt c,V\lt d)=N_2\big(\frac{m_U-c}{s_U},\frac{d-m_V}{s_V};-\theta\big)$.</p>`)}
${PROP("covariation de deux diffusions (application du cours)", R`<p>$\dd X_i=\mu_i\,\dd t+\sigma_i\,\dd B_i$, $B_1,B_2$ de corrélation $\rho$. Avec $\dd B_2=\rho\,\dd B_1+\sqrt{1-\rho^2}\,\dd B_2^\perp$ :
$$\dd[X_1,X_2]_t=\sigma_1\sigma_2\,\dd B_1\big(\rho\,\dd B_1+\sqrt{1-\rho^2}\,\dd B_2^\perp\big)=\sigma_1\sigma_2\rho\,\dd t .$$</p>`)}` },
    { id: "deux", t: "Le cadre : deux MBG corrélés et le changement de numéraire", tf: "", html: R`
<p>Sous $\tilde P$ : $\dd S_i=rS_i\,\dd t+\sigma_iS_i\,\dd B_i$, $\dd\langle B_1,B_2\rangle=\rho\,\dd t$. Après décorrélation :
$$S_1(T)=S_1(0)e^{(r-\frac{\sigma_1^2}{2})T+\sigma_1B_1(T)},\qquad S_2(T)=S_2(0)e^{(r-\frac{\sigma_2^2}{2})T+\sigma_2\big(\rho B_1(T)+\sqrt{1-\rho^2}B_2^\perp(T)\big)} .$$</p>
${METH("prendre un actif comme numéraire", R`<ol><li>$\E_{\tilde P}[S_i(T)\1_A]=S_i(0)e^{rT}P^{(S_i)}(A)$, avec $\frac{\dd P^{(S_i)}}{\dd\tilde P}\big|_{\F_t}=\frac{S_i(t)e^{-rt}}{S_i(0)}$ (densité exponentielle).</li><li>Pour $S_2$ : $\frac{\dd P^{(S_2)}}{\dd\tilde P}=\exp\big(\sigma_2\rho B_1+\sigma_2\sqrt{1-\rho^2}B_2^\perp-\frac{\sigma_2^2\rho^2}{2}t-\frac{\sigma_2^2(1-\rho^2)}{2}t\big)$ : Girsanov multidimensionnel sur les browniens <b>indépendants</b> $B_1,B_2^\perp$.</li><li>Sous $P^{(S_2)}$ : $W_1=B_1-\sigma_2\rho t$ et $W_2^\perp=B_2^\perp-\sigma_2\sqrt{1-\rho^2}t$ sont des MB indépendants.</li><li>Réécrire l’événement, calculer moyenne et variance (stabilité de la loi normale), conclure avec $N$ ou $N_2$.</li></ol>`)}
${KEY(R`Variable clé : $\ln\frac{S_1(T)S_2(0)}{S_1(0)S_2(T)}=(\sigma_1-\sigma_2\rho)B_1-\sigma_2\sqrt{1-\rho^2}B_2^\perp+\frac{\sigma_2^2-\sigma_1^2}{2}T$ sous $\tilde P$, de variance $\sigma^2T$ avec
$$\sigma^2=\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2 .$$
Son espérance vaut $+\frac{\sigma^2}{2}T$ sous $P^{(S_1)}$ et $-\frac{\sigma^2}{2}T$ sous $P^{(S_2)}$.`)}` },
    { id: "bestof", t: "Best-of, worst-of et option d’échange (strike nul)", tf: "", html: R`
${PROP("best-of à strike nul", R`<p>Payoff $\max[\alpha_1S_1(T),\alpha_2S_2(T)]$ (souvent $\alpha_1S_1(0)=\alpha_2S_2(0)$). Prix $e^{-rT}(A_1+A_2)$ avec $A_1=\E[\alpha_1S_1(T)\1_{\{\alpha_1S_1(T)\gt\alpha_2S_2(T)\}}]=\alpha_1S_1(0)e^{rT}P^{(S_1)}(\cdot)$ :
$$\text{best-of}_0=\alpha_1S_1(0)\,N(d_+)+\alpha_2S_2(0)\,N(d_+'),\quad d_+=\frac{\ln\frac{\alpha_1S_1(0)}{\alpha_2S_2(0)}+\frac{\sigma^2}{2}T}{\sigma\sqrt T},\quad d_+'=\frac{\ln\frac{\alpha_2S_2(0)}{\alpha_1S_1(0)}+\frac{\sigma^2}{2}T}{\sigma\sqrt T}.$$
$A_2$ s’obtient de $A_1$ en échangeant les indices (symétrie $\Psi_{1,2}\leftrightarrow\Psi_{2,1}$).</p>`)}
${PROOF(R`<p>Sous $P^{(S_1)}$, $W_1=B_1-\sigma_1t$ : $\ln\frac{S_1S_2(0)}{S_1(0)S_2}=(r-\frac{\sigma_1^2}{2})T+\sigma_1(W_1+\sigma_1T)-(r-\frac{\sigma_2^2}{2})T-\sigma_2\big(\rho(W_1+\sigma_1T)+\sqrt{1-\rho^2}B_2^\perp\big)$, gaussienne de moyenne $\frac{\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2}{2}T$ et de variance $\sigma^2T$. L’événement $\{\alpha_1S_1\gt\alpha_2S_2\}$ s’écrit « cette variable $\gt\ln\frac{\alpha_2S_2(0)}{\alpha_1S_1(0)}$ » : probabilité $N(d_+)$.</p>`)}
${PROP("worst-of", R`<p>$\min=\alpha_1S_1+\alpha_2S_2-\max$ : $\text{worst-of}_0=\alpha_1S_1(0)+\alpha_2S_2(0)-\text{best-of}_0$ (même méthode).</p>`)}
${PROP("option d’échange (spread à strike nul)", R`<p>Payoff $(\alpha_1S_1(T)-\alpha_2S_2(T))^+$, prix $e^{-rT}(A_3-A_4)$, $A_3=A_1$ et $A_4=\alpha_2S_2(0)e^{rT}P^{(S_2)}(\alpha_1S_1\gt\alpha_2S_2)$ :
$$\text{échange}_0=\alpha_1S_1(0)\,N(d_+)-\alpha_2S_2(0)\,N(d_-),\qquad d_-=d_+-\sigma\sqrt T=\frac{\ln\frac{\alpha_1S_1(0)}{\alpha_2S_2(0)}-\frac{\sigma^2}{2}T}{\sigma\sqrt T}.$$
C’est un Black-Scholes où $S_2$ joue le rôle du numéraire (le taux $r$ disparaît) ; volatilité du ratio : $\sigma$.</p>`)}
${TRAP(R`Sous $P^{(S_2)}$, l’espérance de $\ln\frac{S_1(T)S_2(0)}{S_1(0)S_2(T)}$ vaut $-\frac{\sigma^2}{2}T$ (le polycopié écrit $+$ dans la formule de $A_4$ : c’est une coquille, sinon $\text{échange}=\text{best-of}-\alpha_2S_2$ serait violé).`)}` },
    { id: "quanto", t: "Option quanto", tf: "", html: R`
${DEF("quanto call", R`<p>$S$ : actif libellé en devise étrangère ; $F$ : prix d’une unité de devise étrangère en monnaie domestique. Payoff en monnaie domestique : $F(T)\,(S(T)-K)^+$, $K$ en devise étrangère. Sous la mesure risque-neutre du cours :
$$\dd F=(r_f-r_d)F\,\dd t+\sigma_FF\,\dd B_F,\qquad \dd S=r_fS\,\dd t+\sigma_SS\,\dd B_S,\qquad \dd\langle B_F,B_S\rangle=\rho\,\dd t .$$</p>`)}
${PROP("$A_2=\\E[F(T)\\1_{\\{S_T\\gt K\\}}]$ : mesure forward associée à $F$", R`<p>$\frac{\dd P^{(F)}}{\dd\tilde P}=e^{-\frac{\sigma_F^2}{2}t+\sigma_FB_F}$, $W_F=B_F-\sigma_Ft$. Avec $B_S=\rho B_F+\sqrt{1-\rho^2}B_S^\perp$, $\ln\frac{S_T}{S_0}$ a pour moyenne $(r_f-\frac{\sigma_S^2}{2}+\rho\sigma_F\sigma_S)T$ et pour variance $\sigma_S^2T$ :
$$A_2=F(0)e^{(r_f-r_d)T}N\Bigg(\frac{\ln\frac{S_0}{K}+(r_f-\frac{\sigma_S^2}{2}+\rho\sigma_F\sigma_S)T}{\sigma_S\sqrt T}\Bigg).$$</p>`)}
${PROP("$A_1=\\E[F(T)S(T)\\1_{\\{S_T\\gt K\\}}]$ : décorréler d’abord", R`<p>$F_TS_T=F_0S_0e^{(2r_f-r_d)T}\exp\big(-\frac{\sigma_F^2+\sigma_S^2}{2}T+B_F(T)(\sigma_F+\rho\sigma_S)+\sigma_S\sqrt{1-\rho^2}B_S^\perp(T)\big)$. Girsanov bidimensionnel avec $\theta_1=\sigma_F+\rho\sigma_S$, $\theta_2=\sigma_S\sqrt{1-\rho^2}$ ; il faut multiplier par $e^{-\rho\sigma_F\sigma_S T}$ pour obtenir la forme exponentielle :
$$A_1=F_0S_0e^{(2r_f-r_d+\rho\sigma_F\sigma_S)T}N\Bigg(\frac{\ln\frac{S_0}{K}+(r_f+\frac{\sigma_S^2}{2}+\rho\sigma_S\sigma_F)T}{\sigma_S\sqrt T}\Bigg).$$
Prix : $e^{-r_dT}(A_1-KA_2)$.</p>`)}
${TRAP(R`Appliquer Girsanov « séparément » à $B_F$ et $B_S$ est faux : ils sont corrélés. Il faut écrire $B_S=\rho B_F+\sqrt{1-\rho^2}B_S^\perp$ puis appliquer la version multidimensionnelle aux browniens indépendants $(B_F,B_S^\perp)$.`)}` },
    { id: "strike", t: "Best-of avec strike : la loi normale bivariée", tf: "", html: R`
<p>Payoff $\big(\max[\alpha_1S_1(T),\alpha_2S_2(T)]-K\big)^+$. Prix non actualisé :
$$\alpha_1S_1(0)e^{rT}P^{(S_1)}(C_1\cap D_1)-K\tilde P(C_1\cap D_1)+\alpha_2S_2(0)e^{rT}P^{(S_2)}(C_2\cap D_2)-K\tilde P(C_2\cap D_2),$$
$C_1=\{\ln\frac{S_1(T)S_2(0)}{S_1(0)S_2(T)}\gt\ln\frac{\alpha_2S_2(0)}{\alpha_1S_1(0)}\}$ ($S_1$ est le meilleur), $D_1=\{\ln\frac{S_1(T)}{S_1(0)}\gt\ln\frac{K}{\alpha_1S_1(0)}\}$ (il dépasse le strike), et symétriquement $C_2,D_2$.</p>
${REM("dimension d’un problème d’évaluation", R`<p>Un seul événement : problème de dimension 1, même avec plusieurs variables corrélées (best-of à strike nul). Une seule variable : dimension 1 même avec plusieurs événements (barrière standard). Dimension 2 : plusieurs variables <b>et</b> plusieurs événements, d’où $N_2$.</p>`)}
${PROP("les quatre probabilités", R`<p>Corrélation de $\ln\frac{S_1S_2(0)}{S_1(0)S_2}$ et $\ln\frac{S_1}{S_1(0)}$ : covariance $(\sigma_1^2-\rho\sigma_1\sigma_2)t$, d’où $\theta_{12}=\frac{\sigma_1-\rho\sigma_2}{\sigma}$, et $\theta_{21}=\frac{\sigma_2-\rho\sigma_1}{\sigma}$.
$$P^{(S_1)}(C_1\cap D_1)=N_2\Bigg(\frac{\ln\frac{\alpha_1S_1(0)}{\alpha_2S_2(0)}+\frac{\sigma^2}{2}T}{\sigma\sqrt T},\ \frac{\ln\frac{\alpha_1S_1(0)}{K}+(r+\frac{\sigma_1^2}{2})T}{\sigma_1\sqrt T};\ \theta_{12}\Bigg),$$
$$\tilde P(C_1\cap D_1)=N_2\Bigg(\frac{\ln\frac{\alpha_1S_1(0)}{\alpha_2S_2(0)}+\frac{\sigma_2^2-\sigma_1^2}{2}T}{\sigma\sqrt T},\ \frac{\ln\frac{\alpha_1S_1(0)}{K}+(r-\frac{\sigma_1^2}{2})T}{\sigma_1\sqrt T};\ \theta_{12}\Bigg),$$
et $P^{(S_2)}(C_2\cap D_2)$, $\tilde P(C_2\cap D_2)$ en échangeant les indices 1 et 2 ($\theta_{21}$).</p>`)}` }
  ],
  defs: [
    { s: "bivar", t: [R`Décomposition d’une gaussienne corrélée`, ""], d: [R`$X,Y\sim\Norm(0,1)$ de corrélation $\rho$ : $Y=\rho X+\sqrt{1-\rho^2}V$, $V\sim\Norm(0,1)$ indépendante de $X$ ; sachant $X$, $Y\sim\Norm(\rho X,1-\rho^2)$.`, ""] },
    { s: "bivar", t: [R`$N_2(a,b;\rho)$`, ""], d: [R`$\P(X\le a,Y\le b)$ pour $(X,Y)$ gaussien centré réduit de corrélation $\rho$ ; densité $\frac{1}{2\pi\sqrt{1-\rho^2}}e^{-\frac{x^2}{2}-\frac{(y-\rho x)^2}{2(1-\rho^2)}}$.`, ""] },
    { s: "bivar", t: [R`Covariation de deux diffusions`, ""], d: [R`$\dd[X_1,X_2]_t=\sigma_1\sigma_2\rho\,\dd t$ si $\dd X_i=\mu_i\dd t+\sigma_i\dd B_i$ et $\Corr(B_1,B_2)=\rho$.`, ""] },
    { s: "deux", t: [R`Mesure associée à l’actif $S_i$ (numéraire)`, ""], d: [R`$\frac{\dd P^{(S_i)}}{\dd\tilde P}\big|_{\F_t}=\frac{e^{-rt}S_i(t)}{S_i(0)}$ ; alors $\E_{\tilde P}[S_i(T)\1_A]=S_i(0)e^{rT}P^{(S_i)}(A)$.`, ""] },
    { s: "deux", t: [R`Volatilité du ratio $S_1/S_2$`, ""], d: [R`$\sigma^2=\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2$ : variance par unité de temps de $\ln(S_1/S_2)$.`, ""] },
    { s: "bestof", t: [R`Best-of à strike nul`, ""], d: [R`$\alpha_1S_1(0)N(d_+)+\alpha_2S_2(0)N(d_+')$, $d_+=\frac{\ln(\alpha_1S_1(0)/\alpha_2S_2(0))+\sigma^2T/2}{\sigma\sqrt T}$, $d'_+$ en échangeant 1 et 2.`, ""] },
    { s: "bestof", t: [R`Option d’échange`, ""], d: [R`$(\alpha_1S_1-\alpha_2S_2)^+$ vaut $\alpha_1S_1(0)N(d_+)-\alpha_2S_2(0)N(d_+-\sigma\sqrt T)$ ; pas de $r$.`, ""] },
    { s: "quanto", t: [R`Option quanto`, ""], d: [R`Payoff $F(T)(S(T)-K)^+$ ; prix $e^{-r_dT}(A_1-KA_2)$, en décorrélant $B_S=\rho B_F+\sqrt{1-\rho^2}B_S^\perp$ avant Girsanov.`, ""] },
    { s: "strike", t: [R`Corrélations $\theta_{12}$, $\theta_{21}$`, ""], d: [R`$\theta_{12}=\frac{\sigma_1-\rho\sigma_2}{\sigma}$ : corrélation entre $\ln\frac{S_1S_2(0)}{S_1(0)S_2}$ et $\ln\frac{S_1}{S_1(0)}$ ; $\theta_{21}=\frac{\sigma_2-\rho\sigma_1}{\sigma}$.`, ""] }
  ],
  formulas: [
    { n: ["Décorrélation", ""], f: R`$$Y=\rho X+\sqrt{1-\rho^2}\,V,\qquad B_2=\rho B_1+\sqrt{1-\rho^2}\,B_2^\perp$$` },
    { n: ["Densité normale bivariée", ""], f: R`$$f(x,y)=\frac{1}{2\pi\sqrt{1-\rho^2}}\exp\Big(-\frac{x^2}{2}-\frac{(y-\rho x)^2}{2(1-\rho^2)}\Big)$$` },
    { n: ["Volatilité du ratio", ""], f: R`$$\sigma^2=\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2$$` },
    { n: ["Mesure associée à $S_2$", ""], f: R`$$\frac{\dd P^{(S_2)}}{\dd\tilde P}\Big|_{\F_t}=e^{\sigma_2\rho B_1+\sigma_2\sqrt{1-\rho^2}B_2^\perp-\frac{\sigma_2^2}{2}t},\qquad W_1=B_1-\sigma_2\rho t,\ W_2^\perp=B_2^\perp-\sigma_2\sqrt{1-\rho^2}\,t$$` },
    { n: ["Option d’échange", ""], f: R`$$\alpha_1S_1(0)N(d_+)-\alpha_2S_2(0)N(d_-),\qquad d_\pm=\frac{\ln\frac{\alpha_1S_1(0)}{\alpha_2S_2(0)}\pm\frac{\sigma^2}{2}T}{\sigma\sqrt T}$$` },
    { n: ["Quanto", ""], f: R`$$e^{-r_dT}\Big[F_0S_0e^{(2r_f-r_d+\rho\sigma_F\sigma_S)T}N(q_1)-KF_0e^{(r_f-r_d)T}N(q_2)\Big],\quad q_{1,2}=\frac{\ln\frac{S_0}{K}+(r_f\pm\frac{\sigma_S^2}{2}+\rho\sigma_F\sigma_S)T}{\sigma_S\sqrt T}$$` },
    { n: ["Corrélations du best-of avec strike", ""], f: R`$$\theta_{12}=\frac{\sigma_1-\rho\sigma_2}{\sqrt{\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2}},\qquad \theta_{21}=\frac{\sigma_2-\rho\sigma_1}{\sqrt{\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2}}$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 2, s: "bivar", q: [R`$X,Y\sim\Norm(0,1)$ de corrélation $\rho$. Sachant $X=x$, quelle est la loi de $Y$ ?`, ""], o: [[R`$\Norm(\rho x,1-\rho^2)$`, ""], [R`$\Norm(\rho x,1)$`, ""], [R`$\Norm(x,1-\rho^2)$`, ""], [R`$\Norm(\rho x,\sqrt{1-\rho^2})$`, ""]], e: R`$Y=\rho X+\sqrt{1-\rho^2}V$ : moyenne $\rho x$, variance $1-\rho^2$ (l’écart-type vaut $\sqrt{1-\rho^2}$, piège de la dernière option).` },
    { lv: 2, s: "deux", q: [R`Quelle est la variance de $\ln\frac{S_1(T)}{S_2(T)}$ ?`, ""], o: [[R`$(\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2)T$`, ""], [R`$(\sigma_1^2+\sigma_2^2)T$`, ""], [R`$(\sigma_1-\sigma_2)^2T$`, ""], [R`$(\sigma_1^2+2\rho\sigma_1\sigma_2+\sigma_2^2)T$`, ""]], e: R`$\Var(\sigma_1B_1-\sigma_2B_2)=\sigma_1^2T+\sigma_2^2T-2\sigma_1\sigma_2\rho T$. $(\sigma_1-\sigma_2)^2$ correspond à $\rho=1$ ; le $+$ est la variance d’un produit $S_1S_2$.` },
    { lv: 3, s: "bestof", q: [R`Sous $P^{(S_1)}$ (actif 1 en numéraire), l’espérance de $\ln\frac{S_1(T)S_2(0)}{S_1(0)S_2(T)}$ vaut :`, ""], o: [[R`$+\frac{\sigma^2}{2}T$`, ""], [R`$-\frac{\sigma^2}{2}T$`, ""], [R`$\frac{\sigma_2^2-\sigma_1^2}{2}T$`, ""], [R`$0$`, ""]], e: R`Sous $P^{(S_1)}$, $B_1$ prend la dérive $\sigma_1$ : moyenne $\frac{\sigma_1^2-2\rho\sigma_1\sigma_2+\sigma_2^2}{2}T$. $\frac{\sigma_2^2-\sigma_1^2}{2}T$ est l’espérance sous $\tilde P$ ; $-\frac{\sigma^2}{2}T$ sous $P^{(S_2)}$.` },
    { lv: 3, s: "bestof", q: [R`Que vaut une option d’échange $(S_1(T)-S_2(T))^+$ quand $S_1(0)=S_2(0)=S$ ?`, ""], o: [[R`$S\big(2N(\frac{\sigma\sqrt T}{2})-1\big)$`, ""], [R`$S\big(N(\frac{\sigma\sqrt T}{2})-e^{-rT}N(-\frac{\sigma\sqrt T}{2})\big)$`, ""], [R`$0$`, ""], [R`$S\,N(\sigma\sqrt T)$`, ""]], e: R`$d_\pm=\pm\frac{\sigma\sqrt T}{2}$ : $S(N(d_+)-N(-d_+))=S(2N(d_+)-1)$. Le taux $r$ n’apparaît pas ($S_2$ est le numéraire).` },
    { lv: 4, s: "quanto", q: [R`Dans le calcul de $A_1=\E[F_TS_T\1_{\{S_T\gt K\}}]$ de l’option quanto, pourquoi ne peut-on pas appliquer directement Girsanov à $B_F$ et à $B_S$ ?`, ""], o: [[R`Parce que $B_F$ et $B_S$ sont corrélés : il faut les décorréler pour utiliser la version multidimensionnelle`, ""], [R`Parce que $F$ n’est pas une martingale sous la mesure risque-neutre domestique, donc sa densité n’est pas définie`, ""], [R`Parce que le strike est libellé en devise étrangère et doit d’abord être converti en monnaie domestique au taux $F(0)$`, ""], [R`Parce que la densité $e^{\sigma_FB_F+\sigma_SB_S}$ n’est jamais d’espérance finie`, ""]], e: R`La version multidimensionnelle exige des browniens indépendants : on écrit $B_S=\rho B_F+\sqrt{1-\rho^2}B_S^\perp$, d’où $\theta_1=\sigma_F+\rho\sigma_S$, $\theta_2=\sigma_S\sqrt{1-\rho^2}$ et le facteur $e^{-\rho\sigma_F\sigma_ST}$.` },
    { lv: 4, s: "bivar", q: [R`$U\sim\Norm(m_U,s_U^2)$, $V\sim\Norm(m_V,s_V^2)$, corrélation $\theta$. Que vaut $\P(U\gt c,V\lt d)$ ?`, ""], o: [[R`$N_2\big(\frac{m_U-c}{s_U},\frac{d-m_V}{s_V};-\theta\big)$`, ""], [R`$N_2\big(\frac{m_U-c}{s_U},\frac{d-m_V}{s_V};\theta\big)$`, ""], [R`$N_2\big(\frac{c-m_U}{s_U},\frac{d-m_V}{s_V};\theta\big)$`, ""], [R`$N\big(\frac{m_U-c}{s_U}\big)N\big(\frac{d-m_V}{s_V}\big)$`, ""]], e: R`$\{U\gt c\}=\{-U\lt-c\}$ et $\Corr(-U,V)=-\theta$ : on change le signe de l’argument <b>et</b> de la corrélation. Le produit des $N$ suppose l’indépendance.` },
    { lv: 3, s: "strike", q: [R`Que vaut la corrélation $\theta_{12}$ entre $\ln\frac{S_1S_2(0)}{S_1(0)S_2}$ et $\ln\frac{S_1}{S_1(0)}$ ?`, ""], o: [[R`$\frac{\sigma_1-\rho\sigma_2}{\sigma}$`, ""], [R`$\frac{\sigma_1-\rho\sigma_2}{\sigma_1\sigma}$`, ""], [R`$\frac{\sigma_2-\rho\sigma_1}{\sigma}$`, ""], [R`$\rho$`, ""]], e: R`$\Cov=(\sigma_1^2-\rho\sigma_1\sigma_2)t$, écarts-types $\sigma\sqrt t$ et $\sigma_1\sqrt t$ : $\theta_{12}=\frac{\sigma_1(\sigma_1-\rho\sigma_2)}{\sigma\sigma_1}$. $\theta_{21}$ est la troisième option.` }
  ],
  open: [
    { lv: 2, s: "bivar", type: "calc", q: [R`Soient $X,Y\sim\Norm(0,1)$ de corrélation $\rho$. Montrer que $Y=\rho X+\sqrt{1-\rho^2}V$ avec $V\sim\Norm(0,1)$ indépendante de $X$.`, ""], a: [
      [R`L’ensemble des variables conjointement normales est un espace vectoriel : on décompose $Y=\lambda_1X+\lambda_2V$, $V\sim\Norm(0,1)$ indépendante de $X$.`, ""],
      [R`$\rho=\frac{\Cov(X,Y)}{\sigma_X\sigma_Y}=\Cov(X,\lambda_1X+\lambda_2V)=\lambda_1$.`, ""],
      [R`$\Var Y=1=\rho^2+\lambda_2^2$, donc $\lambda_2=\pm\sqrt{1-\rho^2}$ ; on retient la racine positive (écart-type conditionnel).`, ""],
      [R`Conséquence : $f_{X,Y}(x,y)=f_X(x)f_{Y\mid X}(y\mid x)$ avec $Y\mid X\sim\Norm(\rho X,1-\rho^2)$, d’où la densité bivariée.`, ""]],
      k: [[R`Décomposition orthogonale`, ""], [R`Bilinéarité de la covariance`, ""], [R`Variance 1 et signe de la racine`, ""]] },
    { lv: 4, s: "bestof", type: "calc", q: [R`Évaluer l’option d’échange de payoff $(\alpha_1S_1(T)-\alpha_2S_2(T))^+$.`, ""], a: [
      [R`Prix $e^{-rT}(A_3-A_4)$ avec $A_3=\E[\alpha_1S_1\1_E]$, $A_4=\E[\alpha_2S_2\1_E]$, $E=\{\alpha_1S_1(T)\gt\alpha_2S_2(T)\}$.`, ""],
      [R`$A_3=\alpha_1S_1(0)e^{rT}P^{(S_1)}(E)$ ; sous $P^{(S_1)}$, $\ln\frac{S_1S_2(0)}{S_1(0)S_2}\sim\Norm(\frac{\sigma^2}{2}T,\sigma^2T)$, donc $P^{(S_1)}(E)=N(d_+)$.`, ""],
      [R`$A_4=\alpha_2S_2(0)e^{rT}P^{(S_2)}(E)$ ; sous $P^{(S_2)}$ ($W_1=B_1-\sigma_2\rho t$, $W_2^\perp=B_2^\perp-\sigma_2\sqrt{1-\rho^2}t$), la même variable suit $\Norm(-\frac{\sigma^2}{2}T,\sigma^2T)$ : $P^{(S_2)}(E)=N(d_-)$.`, ""],
      [R`Prix $=\alpha_1S_1(0)N(d_+)-\alpha_2S_2(0)N(d_-)$, $d_\pm=\frac{\ln(\alpha_1S_1(0)/\alpha_2S_2(0))\pm\sigma^2T/2}{\sigma\sqrt T}$.`, ""]],
      k: [[R`Changement de numéraire pour chaque terme`, ""], [R`Girsanov multidimensionnel après décorrélation`, ""], [R`Moyennes $\pm\sigma^2T/2$`, ""], [R`Formule finale sans $r$`, ""]] },
    { lv: 4, s: "quanto", type: "calc", q: [R`Calculer $A_2=\E_{\tilde P}[F(T)\1_{\{S(T)\gt K\}}]$ pour l’option quanto.`, ""], a: [
      [R`$F(T)=F(0)e^{(r_f-r_d)T}e^{-\frac{\sigma_F^2}{2}T+\sigma_FB_F(T)}$ : $A_2=F(0)e^{(r_f-r_d)T}P^{(F)}(S_T\gt K)$ avec $\frac{\dd P^{(F)}}{\dd\tilde P}=e^{-\frac{\sigma_F^2}{2}t+\sigma_FB_F}$.`, ""],
      [R`Sous $P^{(F)}$, $W_F=B_F-\sigma_Ft$ est un MB ; $\ln\frac{S_T}{S_0}=(r_f-\frac{\sigma_S^2}{2})T+\sigma_S\big(\rho(W_F(T)+\sigma_FT)+\sqrt{1-\rho^2}B_S^\perp(T)\big)$.`, ""],
      [R`Moyenne $(r_f-\frac{\sigma_S^2}{2}+\rho\sigma_F\sigma_S)T$, variance $\sigma_S^2\rho^2T+\sigma_S^2(1-\rho^2)T=\sigma_S^2T$.`, ""],
      [R`$A_2=F(0)e^{(r_f-r_d)T}N\Big(\frac{\ln(S_0/K)+(r_f-\frac{\sigma_S^2}{2}+\rho\sigma_F\sigma_S)T}{\sigma_S\sqrt T}\Big)$.`, ""]],
      k: [[R`Mesure forward associée à $F$`, ""], [R`Décorrélation de $B_S$`, ""], [R`Correction de dérive $\rho\sigma_F\sigma_S$`, ""]] }
  ],
  studies: [
    { lv: 3, t: ["Best-of à strike nul : le terme $A_1$ pas à pas", ""], intro: R`<p>$A_1=\E_{\tilde P}\big[\alpha_1S_1(T)\1_{\{\alpha_1S_1(T)\gt\alpha_2S_2(T)\}}\big]$.</p>`, steps: [
      { q: [R`Changer de mesure.`, ""], a: R`<p>$\alpha_1S_1(T)=\alpha_1S_1(0)e^{rT}e^{\sigma_1B_1(T)-\frac{\sigma_1^2}{2}T}$ : $A_1=\alpha_1S_1(0)e^{rT}P^{(S_1)}\big(\ln\frac{S_1(T)S_2(0)}{S_1(0)S_2(T)}\gt\ln\frac{\alpha_2S_2(0)}{\alpha_1S_1(0)}\big)$, $W_1=B_1-\sigma_1t$.</p>` },
      { q: [R`Loi de la variable sous $P^{(S_1)}$.`, ""], a: R`<p>$(r-\frac{\sigma_1^2}{2})T+\sigma_1(W_1+\sigma_1T)-(r-\frac{\sigma_2^2}{2})T-\sigma_2\big(\rho(W_1+\sigma_1T)+\sqrt{1-\rho^2}B_2^\perp\big)$ : moyenne $\frac{\sigma^2}{2}T$, variance $\sigma^2T$.</p>` },
      { q: [R`Conclure.`, ""], a: R`<p>$A_1=\alpha_1S_1(0)e^{rT}N(d_+)$ ; $A_2$ par symétrie ; prix $e^{-rT}(A_1+A_2)=\alpha_1S_1(0)N(d_+)+\alpha_2S_2(0)N(d_+')$.</p>` }
    ] }
  ],
  exos: ["ratioVol", "exchange"]
});
})();
