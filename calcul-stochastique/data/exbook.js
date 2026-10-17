/* Annales corrigées — examen du 15/12/2025 (2 h 30, sans document ni calculatrice) et un sujet blanc
   construit à partir des exercices du cours. LaTeX : $…$ / $$…$$ ; \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
EXBOOK.push({
  id: "2025.I", ch: "ch5", t: ["Examen du 15/12/2025 — I. Construction de l’intégrale d’Itô", ""],
  stmt: R`<p>Soit $(t_0=0,t_1,\dots,t_n=T)_{n\in\N}$ une suite de subdivisions de $[0,T]$. Soit $X(t)$ un processus pouvant être défini comme la limite d’une suite de processus simples $(X^{(n)}(t))_{n\in\N}$. Soit $I_T(X^{(n)})$ l’intégrale d’Itô de $X^{(n)}$ sur $[0,T]$ en temps discret :
$$I_T(X^{(n)})=\sum_{i=0}^{n-1}X^{(n)}(t_i)\big(B(t_{i+1})-B(t_i)\big),$$
où $B$ est un mouvement brownien sur $(\Omega,\F,\F_t,\P)$, $X$ et $B$ étant $\F_t$-mesurables. Montrer que la suite $(I_T(X^{(n)}))_{n\in\N}$ admet une limite unique, notée $I_T(X)=\lim_{n\to\infty}I_T(X^{(n)})$.</p>`,
  parts: [
    { q: ["Préciser le cadre et les hypothèses utilisées.", ""], a: R`<p>On se place dans $\mathcal L^2_T$ : $X$ progressivement mesurable avec $\E\int_0^TX^2(t)\,\dd t\lt\infty$. Les $X^{(n)}=\sum_iX^{(n)}(t_i)\1_{[t_i,t_{i+1}[}$ sont des processus simples de $\mathcal E^2_T$ : $X^{(n)}(t_i)$ est $\F_{t_i}$-mesurable (non-anticipation) et de carré intégrable ; « $X$ limite des $X^{(n)}$ » signifie $\E\int_0^T(X^{(n)}-X)^2\dd t\to0$ (densité de $\mathcal E^2_T$ dans $\mathcal L^2_T$). Enfin $B(t_{i+1})-B(t_i)$ est indépendant de $\F_{t_i}$.</p>` },
    { q: ["Établir l’isométrie de l’intégrale discrète.", ""], a: R`<p>Notons $\phi_i=X^{(n)}(t_i)$ et $\Delta B_i=B(t_{i+1})-B(t_i)$. Alors $I_T^2=\sum_i\phi_i^2\Delta B_i^2+2\sum_{i\lt j}\phi_i\phi_j\Delta B_i\Delta B_j$.</p>
<ul><li>$\E[\phi_i^2\Delta B_i^2]=\E\big[\phi_i^2\,\E[\Delta B_i^2\mid\F_{t_i}]\big]=\E[\phi_i^2]\,\Delta t_i$ (P2, P4, P5).</li>
<li>Pour $i\lt j$ : $t_{i+1}\le t_j$, donc $\phi_i\phi_j\Delta B_i$ est $\F_{t_j}$-mesurable et $\E[\phi_i\phi_j\Delta B_i\Delta B_j]=\E\big[\phi_i\phi_j\Delta B_i\,\E[\Delta B_j]\big]=0$.</li></ul>
<p>D’où $\E[I_T(X^{(n)})^2]=\sum_i\E[\phi_i^2]\Delta t_i=\E\int_0^T(X^{(n)})^2\dd t$. De même $\E[I_T(X^{(n)})]=0$.</p>` },
    { q: ["Montrer que la suite $(I_T(X^{(n)}))$ est de Cauchy dans $L^2(\\Omega)$.", ""], a: R`<p>Sur le raffinement commun des subdivisions, $X^{(m)}-X^{(n)}\in\mathcal E^2_T$ et $I_T$ est linéaire. Par l’isométrie :
$$\E\Big[\big(I_T(X^{(m)})-I_T(X^{(n)})\big)^2\Big]=\E\int_0^T\big(X^{(m)}-X^{(n)}\big)^2\dd t\le2\E\int_0^T(X^{(m)}-X)^2+2\E\int_0^T(X-X^{(n)})^2\xrightarrow[m,n\to\infty]{}0 .$$</p>` },
    { q: ["Conclure à l’existence de la limite.", ""], a: R`<p>$L^2(\Omega,\F,\P)$ est complet (Riesz–Fischer) : toute suite de Cauchy y converge. Il existe donc une v.a. $U$ telle que $\E[(I_T(X^{(n)})-U)^2]\to0$.</p><p><i>Attention</i> : c’est la complétude de $L^2(\Omega)$ (variables aléatoires) qui sert ici, pas celle de $\mathcal L^2_T$ (processus).</p>` },
    { q: ["Montrer l’unicité de la limite.", ""], a: R`<p>Soit $(Y^{(n)})$ une autre suite de processus simples convergeant vers $X$ ; par ce qui précède $I_T(Y^{(n)})\to V$. La suite entrelacée $Z^{(2k)}=X^{(2k)}$, $Z^{(2k+1)}=Y^{(2k+1)}$ converge aussi vers $X$, donc $I_T(Z^{(n)})\to W$. Ses sous-suites $(I_T(X^{(2k)}))$ et $(I_T(Y^{(2k+1)}))$ convergent respectivement vers $U$ et $V$ ; par unicité de la limite dans un espace métrique, $U=W=V$.</p><p>La limite ne dépend pas de la suite approximante : on pose $I_T(X)=\int_0^TX(t)\,\dd B(t)=\lim_nI_T(X^{(n)})$. Elle hérite (passage à la limite dans $L^2$) de $\E[I_T(X)]=0$, de l’isométrie et de la propriété de martingale.</p>` }
  ]
});
EXBOOK.push({
  id: "2025.II", ch: "ch8", t: ["Examen du 15/12/2025 — II. Option sur deux actifs", ""],
  stmt: R`<p>Sous la mesure neutre au risque $\tilde P$ : $\dd S_1=rS_1\,\dd t+\sigma_1S_1\,\dd B_1$, $\dd S_2=rS_2\,\dd t+\sigma_2S_2\,\dd B_2$, $\rho$ corrélation instantanée de $B_1$ et $B_2$, $\mu_i=r-\frac{\sigma_i^2}{2}$. Soit $K$ un prix d’exercice et $0\lt t_1\lt t_2$, $t_2$ étant l’échéance. On note $X_i(t)=\ln\frac{S_i(t)}{S_i(0)}$ (l’énoncé écrit $S_i$ pour le log-rendement).</p>
<ol><li>Montrer que $X_1(t_1)=\mu_1t_1+\sigma_1B_1(t_1)$ et $X_2(t_2)=\big[\mu_2t_1+\sigma_2\big(\rho B_1(t_1)+\sqrt{1-\rho^2}B_2^\perp(t_1)\big)\big]+\big[\mu_2(t_2-t_1)+\sigma_2B_3^\perp(t_2-t_1)\big]$, où $B_2^\perp$, $B_3^\perp$ sont des MB indépendants de $B_1$ et indépendants deux à deux.</li>
<li>Montrer qu’il existe une probabilité $P^{(S_2)}$ équivalente à $\tilde P$ telle que $\E_{\tilde P}\big[S_2(t_2)\1_{\{S_2(t_2)\gt S_1(t_1)\}}\1_{\{S_2(t_2)\lt K\}}\big]=S_2(0)e^{rt_2}P^{(S_2)}\big(S_2(t_2)\gt S_1(t_1),S_2(t_2)\lt K\big)$.</li>
<li>Calculer $A=\E_{\tilde P}\big[S_2(t_2)\1_{\{S_2(t_2)\gt S_1(t_1)\}}\1_{\{S_2(t_2)\lt K\}}\big]$.</li></ol>`,
  parts: [
    { q: ["1) Solution des EDS et décomposition.", ""], a: R`<p>Itô sur $\ln S_i$ : $\dd\ln S_i=(r-\frac{\sigma_i^2}{2})\dd t+\sigma_i\dd B_i$, donc $X_i(t)=\mu_it+\sigma_iB_i(t)$ (solution du MBG). D’où $X_1(t_1)=\mu_1t_1+\sigma_1B_1(t_1)$.</p>
<p>Décorrélation : $W_2:=\frac{B_2-\rho B_1}{\sqrt{1-\rho^2}}$ est une martingale continue issue de $0$, de variation quadratique $\frac{(1-2\rho^2+\rho^2)t}{1-\rho^2}=t$ et de covariation nulle avec $B_1$ : par Lévy c’est un MB $B_2^\perp$ indépendant de $B_1$ (couple gaussien décorrélé). Donc $B_2=\rho B_1+\sqrt{1-\rho^2}B_2^\perp$.</p>
<p>On coupe $[0,t_2]$ en $[0,t_1]\cup[t_1,t_2]$ : $X_2(t_2)=X_2(t_1)+\big(X_2(t_2)-X_2(t_1)\big)$ avec $X_2(t_2)-X_2(t_1)=\mu_2(t_2-t_1)+\sigma_2\big(B_2(t_2)-B_2(t_1)\big)$. L’accroissement $B_2(t_2)-B_2(t_1)\sim\Norm(0,t_2-t_1)$ est indépendant de $\F_{t_1}$, donc de $B_1(t_1)$ et $B_2^\perp(t_1)$ : on le note $B_3^\perp(t_2-t_1)$. D’où la décomposition annoncée.</p>` },
    { q: ["2) La mesure $P^{(S_2)}$.", ""], a: R`<p>$S_2(t_2)=S_2(0)e^{rt_2}L(t_2)$ avec
$$L(t)=\exp\Big(\sigma_2\rho B_1(t)+\sigma_2\sqrt{1-\rho^2}B_2^\perp(t)-\frac{\sigma_2^2\rho^2}{2}t-\frac{\sigma_2^2(1-\rho^2)}{2}t\Big),$$
de la forme du théorème de Girsanov <b>multidimensionnel</b> (browniens indépendants $B_1$, $B_2^\perp$) avec $\theta_1=\sigma_2\rho$, $\theta_2=\sigma_2\sqrt{1-\rho^2}$, constantes. $L$ est une martingale positive d’espérance 1 ; on définit $\frac{\dd P^{(S_2)}}{\dd\tilde P}\big|_{\F_t}=L(t)$, mesure équivalente à $\tilde P$, et $\E_{\tilde P}[S_2(t_2)\1_{C\cap D}]=S_2(0)e^{rt_2}\E_{\tilde P}[L(t_2)\1_{C\cap D}]=S_2(0)e^{rt_2}P^{(S_2)}(C\cap D)$.</p>
<p>Sous $P^{(S_2)}$ : $W_1=B_1-\sigma_2\rho t$ et $W_2^\perp=B_2^\perp-\sigma_2\sqrt{1-\rho^2}t$ sont des MB indépendants. Donc $B_2=\rho B_1+\sqrt{1-\rho^2}B_2^\perp$ a la dérive $\sigma_2\rho^2+\sigma_2(1-\rho^2)=\sigma_2$, y compris sur $[t_1,t_2]$ : $B_3^\perp(t_2-t_1)=W_3(t_2-t_1)+\sigma_2(t_2-t_1)$.</p>` },
    { q: ["3a) Réécrire les deux événements.", ""], a: R`<p>Posons $U=\ln\frac{S_2(t_2)S_1(0)}{S_2(0)S_1(t_1)}=X_2(t_2)-X_1(t_1)$ et $V=X_2(t_2)$. Alors
$$C=\{S_2(t_2)\gt S_1(t_1)\}=\Big\{U\gt\ln\frac{S_1(0)}{S_2(0)}\Big\},\qquad D=\{S_2(t_2)\lt K\}=\Big\{V\lt\ln\frac{K}{S_2(0)}\Big\}.$$
Sous $\tilde P$ : $U=r(t_2-t_1)-\frac{\sigma_2^2}{2}t_2+\frac{\sigma_1^2}{2}t_1+(\sigma_2\rho-\sigma_1)B_1(t_1)+\sigma_2\sqrt{1-\rho^2}B_2^\perp(t_1)+\sigma_2B_3^\perp(t_2-t_1)$.</p>` },
    { q: ["3b) Lois de $U$ et $V$ sous $P^{(S_2)}$, corrélation.", ""], a: R`<p>On remplace $B_1=W_1+\sigma_2\rho t$, $B_2^\perp=W_2^\perp+\sigma_2\sqrt{1-\rho^2}t$, $B_3^\perp(t_2-t_1)=W_3+\sigma_2(t_2-t_1)$ :</p>
$$\alpha:=\E_{P^{(S_2)}}[U]=r(t_2-t_1)-\frac{\sigma_2^2}{2}t_2+\frac{\sigma_1^2}{2}t_1+(\sigma_2^2\rho^2-\sigma_1\sigma_2\rho)t_1+\sigma_2^2(1-\rho^2)t_1+\sigma_2^2(t_2-t_1)=r(t_2-t_1)+\frac{\sigma_2^2}{2}t_2+\frac{\sigma_1^2}{2}t_1-\rho\sigma_1\sigma_2t_1,$$
$$s_U^2=\Var U=(\sigma_2\rho-\sigma_1)^2t_1+\sigma_2^2(1-\rho^2)t_1+\sigma_2^2(t_2-t_1)=\sigma_1^2t_1-2\rho\sigma_1\sigma_2t_1+\sigma_2^2t_2 .$$
<p>$V\sim\Norm\big((r+\frac{\sigma_2^2}{2})t_2,\ \sigma_2^2t_2\big)$. Covariance (inchangée par Girsanov) :</p>
$$\Cov(U,V)=(\sigma_2\rho-\sigma_1)\sigma_2\rho\,t_1+\sigma_2^2(1-\rho^2)t_1+\sigma_2^2(t_2-t_1)=\sigma_2^2t_2-\rho\sigma_1\sigma_2t_1,\qquad \theta=\frac{\sigma_2^2t_2-\rho\sigma_1\sigma_2t_1}{\sigma_2\sqrt{t_2}\,\sqrt{\sigma_1^2t_1-2\rho\sigma_1\sigma_2t_1+\sigma_2^2t_2}} .$$
<p>Vérification : si $t_1\to0$, $U=V$, et l’on trouve bien $\alpha=(r+\frac{\sigma_2^2}{2})t_2=\E[V]$ et $\theta=1$.</p>
<p><i>Remarque</i> : la correction distribuée oublie le décalage de $B_3^\perp$ dans $\alpha$ (alors qu’elle l’utilise pour l’événement $D$) et ne garde que la partie $B_1$ de la covariance ; la vérification $t_1\to0$ montre l’incohérence. La démarche (mesure $P^{(S_2)}$, Girsanov multidimensionnel, $N_2$) est la même.</p>` },
    { q: ["3c) Conclure.", ""], a: R`<p>$(U,V)$ est un vecteur gaussien. $\{U\gt c\}=\{-U\lt-c\}$ et $\Corr(-U,V)=-\theta$ :</p>
$$A=S_2(0)e^{rt_2}\,N_2\Bigg(\frac{\ln\frac{S_2(0)}{S_1(0)}+\alpha}{\sqrt{\sigma_1^2t_1-2\rho\sigma_1\sigma_2t_1+\sigma_2^2t_2}},\ \frac{\ln\frac{K}{S_2(0)}-\big(r+\frac{\sigma_2^2}{2}\big)t_2}{\sigma_2\sqrt{t_2}};\ -\theta\Bigg).$$
<p>Le prix de l’option de payoff $S_2(t_2)\1_C\1_D$ serait $e^{-rt_2}A=S_2(0)N_2(\dots)$.</p>` }
  ]
});
EXBOOK.push({
  id: "Blanc.1", ch: "ch3", t: ["Sujet blanc (non officiel, construit avec les exercices du cours) — martingales et Itô", ""],
  stmt: R`<p>$B$ est un MB standard, $(\F_t)$ sa filtration naturelle, $0\le s\lt t$. 2 h 30 sans calculatrice.</p><ol><li>Montrer que $e^{t/2}\cos(B_t)$ est une martingale.</li><li>Calculer $\E[B_s^2B_t^2]$ et $\Cov(B_s^2,B_t^2)$.</li><li>Résoudre $\dd r_t=a(b-r_t)\dd t+\sigma\dd B_t$ et donner la loi de $r_t$.</li><li>Calculer $\E\big[\big(\int_0^TB_t\,\dd B_t\big)^2\big]$ de deux façons.</li></ol>`,
  parts: [
    { q: ["1) $e^{t/2}\\cos B_t$.", ""], a: R`<p>$f=e^{t/2}\cos x$ : $\partial_tf=\frac12f$, $\partial_{xx}f=-f$, donc $\dd f=-e^{t/2}\sin(B_t)\,\dd B_t$ (terme en $\dd t$ nul). $\E\int_0^Te^t\sin^2B_t\,\dd t\le e^T-1\lt\infty$ : intégrande dans $\mathcal L^2_T$, vraie martingale.</p>` },
    { q: ["2) Moments des carrés.", ""], a: R`<p>$\E[B_s^2B_t^2]=\E\big[B_s^2\E[B_t^2\mid\F_s]\big]=\E[B_s^2(B_s^2+t-s)]=3s^2+s(t-s)=2s^2+st$ ; $\Cov=2s^2+st-st=2s^2$.</p>` },
    { q: ["3) Vasicek.", ""], a: R`<p>$\dd(e^{at}r_t)=abe^{at}\dd t+\sigma e^{at}\dd B_t$, d’où $r_t=b+e^{-at}(r_0-b)+\sigma\int_0^te^{a(u-t)}\dd B_u\sim\Norm\big(b+e^{-at}(r_0-b),\frac{\sigma^2}{2a}(1-e^{-2at})\big)$.</p>` },
    { q: ["4) $\\E[(\\int B\\,\\dd B)^2]$.", ""], a: R`<p>Isométrie : $\E\int_0^TB_t^2\dd t=\int_0^Tt\,\dd t=\frac{T^2}{2}$. Par Itô : $\int_0^TB\,\dd B=\frac{B_T^2-T}{2}$, de variance $\frac{\Var(B_T^2)}{4}=\frac{2T^2}{4}=\frac{T^2}{2}$ ✓.</p>` }
  ]
});
})();
