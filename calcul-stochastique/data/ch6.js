/* Chapitre 6 — Options et évaluation des actifs contingents sous une mesure martingale équivalente
   (cours « 0 définitions élémentaires sur les options » + « 7 évaluation des actifs contingents »).
   LaTeX : $…$ en ligne, $$…$$ centré ; écrire \lt et \gt au lieu de < et >. */
(() => {
const R = String.raw;
CHAPTERS.push({
  id: "ch6", num: 6, title: "Évaluation des actifs contingents (Black-Scholes)", fr: "",
  blurb: "Définitions des options, probabilité risque-neutre et MME, EDP de Black-Scholes par couverture en delta, théorème d’évaluation $f(0,S_0)=e^{-rT}\\E_{\\tilde P}[f(T,S_T)]$, formule du call par Girsanov (mesure forward-neutre), option puissance cappée.",
  sections: [
    { id: "options", t: "Définitions élémentaires sur les options", tf: "", html: R`
${DEF("call, put", R`<p><b>Call</b> (option d’achat) : droit de recevoir à l’échéance $T$ la différence, si elle est positive, entre le cours $S(T)$ du sous-jacent et le prix d’exercice $K$ : payoff $(S(T)-K)^+=\max(S(T)-K,0)$. Couverture contre une <b>hausse</b> de $S$ (position courte sur le sous-jacent : l’actif devra être acheté).</p><p><b>Put</b> (option de vente) : payoff $(K-S(T))^+$, couverture contre une <b>baisse</b> (position longue : l’actif devra être vendu).</p>`)}
${UL(R`La <b>prime</b> est le prix de l’option (coût d’une assurance). Être <b>long</b> une option = l’avoir achetée ; <b>court</b> = l’avoir vendue (prime encaissée).`, R`Le vendeur ne se contente pas d’attendre : il annule le risque par <b>réplication</b> (achat de $\delta$ titres pour un call vendu). Le prix équitable est le coût de ce portefeuille de réplication.`, R`Le call décroît avec $K$, le put croît avec $K$ ; les deux croissent avec $T$ (on est couvert plus longtemps).`, R`Valeur = <b>valeur intrinsèque</b> $(S(t)-K)^+$ + <b>valeur temps</b>, qui tend vers $0$ quand $t\to T$ (accélération dans le dernier tiers de la vie de l’option).`, R`Call <b>dans la monnaie</b> (ITM) si $S(t)\gt K$, <b>à la monnaie</b> (ATM) si $S(t)=K$, <b>en dehors</b> (OTM) si $S(t)\lt K$ (inversé pour un put).`)}` },
    { id: "rn", t: "Probabilité risque-neutre et mesure martingale équivalente", tf: "", html: R`
<p>On ne peut pas anticiper le cours futur sans risque d’erreur : on se place sous une mesure où le cours <b>actualisé</b> est une martingale, ce qui donne une évaluation sans hypothèse directionnelle sur le sous-jacent. Sous la <b>mesure risque-neutre</b> $\tilde P$ :
$$\dd S(t)=rS(t)\,\dd t+\sigma S(t)\,\dd B(t),$$
$r$ taux sans risque constant, $\sigma$ volatilité. La mesure de départ (avec prime de risque, $\dd S=\mu S\dd t+\sigma S\dd B$) est la mesure <b>historique</b> (réelle, physique).</p>
${UL(R`<b>MME</b> (mesure martingale équivalente) : mesure équivalente sous laquelle le prix actualisé est une martingale ; la PRN de Black-Scholes en est un cas particulier.`, R`<b>Viabilité</b> : AOA $\iff$ existence d’une MME (Harrison–Kreps 1979, Harrison–Pliska 1981).`, R`<b>Complétude</b> : tout payoff est réplicable par une stratégie admissible (autofinancée) $\iff$ unicité de la MME. Black-Scholes est complet ; volatilité stochastique ou sauts : marché incomplet, plusieurs MME.`)}
${PROP("exercice 1 du cours", R`<p>Si $\dd S=\mu S\,\dd t+\sigma S\,\dd B$, alors $\mu=r$ est nécessaire pour que $e^{-rt}S_t$ soit une martingale : $\dd(e^{-rt}S_t)=e^{-rt}S_t\big((\mu-r)\dd t+\sigma\,\dd B_t\big)$, le terme en $\dd t$ doit s’annuler.</p>`)}` },
    { id: "edp", t: "L’EDP de Black-Scholes", tf: "", html: R`
${LEM("EDP de Black-Scholes", R`<p>La valeur $f(t,S)$ d’une option européenne vérifie
$$\frac{\partial f}{\partial t}+rS\frac{\partial f}{\partial S}+\frac{\sigma^2S^2}{2}\frac{\partial^2f}{\partial S^2}-rf=0 .$$</p>`)}
${PROOF(R`<p>Le vendeur d’un call achète $\delta$ titres : $\Pi=\delta S-f(S,t)$, $\dd\Pi=\delta\,\dd S-\dd f$. Par Itô, $\dd f=\partial_tf\,\dd t+\partial_Sf\,\dd S+\frac{\sigma^2S^2}{2}\partial_{SS}f\,\dd t$, donc
$$\dd\Pi=\Big(\delta-\frac{\partial f}{\partial S}\Big)\dd S-\Big(\frac{\partial f}{\partial t}+\frac{\sigma^2S^2}{2}\frac{\partial^2f}{\partial S^2}\Big)\dd t .$$
Avec $\delta=\partial f/\partial S$ (couverture en delta), la partie aléatoire disparaît : le portefeuille est sans risque. Par absence d’arbitrage, il doit rapporter le taux sans risque : $\dd\Pi=r\Pi\,\dd t=r\big(\frac{\partial f}{\partial S}S-f\big)\dd t$. En identifiant, on obtient l’EDP.</p>`, "Démonstration (couverture en delta)")}
${REM("stratégie autofinancée", R`<p>Le vendeur utilise la prime pour acheter $\delta$ titres et place le reste au taux sans risque ; quand $\delta$ varie, il vend ou rachète en puisant dans ce placement, sans apport extérieur : réplication dynamique.</p>`)}` },
    { id: "eval", t: "Théorème d’évaluation des actifs contingents", tf: "", html: R`
${THM("évaluation des actifs contingents", R`<p>Sous $\tilde P$ (où $\dd S=rS\dd t+\sigma S\dd B$), si $f(t,S_t)\in C^{1,2}$ est la valeur d’une option européenne d’échéance $T$ :
$$f(0,S(0))=e^{-rT}\,\E_{\tilde P}\big[f(T,S(T))\big].$$
Le prix de non-arbitrage est l’espérance, sous la MME, du payoff actualisé.</p>`)}
${PROOF(R`<p>Itô puis EDP : $\dd f=\big(\partial_tf+rS\partial_Sf+\frac{\sigma^2S^2}{2}\partial_{SS}f\big)\dd t+\sigma S\partial_Sf\,\dd B=rf\,\dd t+\sigma S\partial_Sf\,\dd B$, soit $e^{rt}\dd\big[e^{-rt}f\big]=\sigma S\partial_Sf\,\dd B$. On intègre :
$$e^{-rT}f(T,S_T)-f(0,S_0)=\sigma S(0)\int_0^T\exp\Big(-\frac{\sigma^2}{2}t+\sigma B_t\Big)\partial_Sf\,\dd B_t .$$
L’intégrande est continu et adapté ; par l’isométrie, $\E\big[(\int\dots)^2\big]=\int_0^Te^{\sigma^2t}(\partial_Sf)^2\dd t\le A^2\int_0^Te^{\sigma^2t}\dd t\lt\infty$ ($\partial_Sf$ continue, bornée par $A$ sur $[0,T]$). C’est donc une vraie martingale, d’espérance nulle : $\E_{\tilde P}[e^{-rT}f(T,S_T)]=f(0,S_0)$.</p>`)}` },
    { id: "bs", t: "La formule de Black-Scholes du call", tf: "", html: R`
<p>Sous $\tilde P$, $S(T)=S(0)\exp\big((r-\frac{\sigma^2}{2})T+\sigma B(T)\big)$. Sans le facteur $e^{-rT}$ :
$$\E_{\tilde P}[(S_T-K)^+]=\underbrace{\E_{\tilde P}[S_T\1_{\{S_T\gt K\}}]}_{A_1}-K\underbrace{\E_{\tilde P}[\1_{\{S_T\gt K\}}]}_{A_2}.$$</p>
${PROP("le terme $A_2$", R`<p>$A_2=\tilde P(S_T\gt K)=1-\tilde P\Big(Z\le\frac{\ln(K/S_0)-(r-\sigma^2/2)T}{\sigma\sqrt T}\Big)=N\Bigg(\frac{\ln\frac{S_0}{K}+(r-\frac{\sigma^2}{2})T}{\sigma\sqrt T}\Bigg)=N(d_2)$.</p>`)}
${PROP("le terme $A_1$ par Girsanov", R`<p>$A_1=S_0e^{rT}\E_{\tilde P}[L(T)\1_{\{S_T\gt K\}}]$ avec $L(T)=\exp\big(-\frac{\sigma^2}{2}T+\sigma B(T)\big)$, de la forme $\exp\big(\int\theta\dd B-\frac12\int\theta^2\dd t\big)$ avec $\theta=\sigma$. Sous $\bar P$ défini par $\frac{\dd\bar P}{\dd\tilde P}\big|_{\F_t}=L(t)$, $\bar B(t)=B(t)-\sigma t$ est un MB et
$$\dd S=(r+\sigma^2)S\,\dd t+\sigma S\,\dd\bar B,\qquad S_T=S_0e^{(r+\frac{\sigma^2}{2})T+\sigma\bar B_T}.$$
Donc $A_1=S_0e^{rT}\,\bar P(S_T\gt K)=S_0e^{rT}N(d_1)$.</p>`)}
${THM("formule de Black-Scholes", R`<p>$$C_0=S_0\,N(d_1)-Ke^{-rT}N(d_2),\qquad d_{1,2}=\frac{\ln\frac{S_0}{K}+\big(r\pm\frac{\sigma^2}{2}\big)T}{\sigma\sqrt T}=\frac{\ln\frac{S_0}{K}+\bar\mu T}{\sigma\sqrt T},$$
avec $\bar\mu=r+\frac{\sigma^2}{2}$ pour $d_1$ et $\tilde\mu=r-\frac{\sigma^2}{2}$ pour $d_2$ ; $d_1=d_2+\sigma\sqrt T$.</p>`)}
${KEY(R`$N(d_2)=\tilde P(S_T\gt K)$ : probabilité de finir dans la monnaie sous la mesure <b>risque-neutre</b>. $N(d_1)=\bar P(S_T\gt K)$ : la même probabilité sous la mesure <b>forward-neutre</b> $\bar P$ (le facteur $S_0e^{rT}$ est le prix forward). Le call = sous-jacent pondéré moins strike actualisé pondéré, par les probabilités du même événement sous deux mesures.`)}
${PROP("put (par parité) ", R`<p>${OFF} $(S_T-K)^+-(K-S_T)^+=S_T-K$ donne $C_0-P_0=S_0-Ke^{-rT}$, d’où $P_0=Ke^{-rT}N(-d_2)-S_0N(-d_1)$.</p>`)}` },
    { id: "exos", t: "Exercices du cours : densité risque-neutre, option puissance", tf: "", html: R`
${PROP("densité de Radon-Nikodym de la PRN (exercice 2)", R`<p>Sous la mesure historique $P$, $\dd S=\mu S\dd t+\sigma S\dd B$. Avec $\theta=-\frac{\mu-r}{\sigma}$ :
$$\frac{\dd\tilde P}{\dd P}\Big|_{\F_t}=\exp\Big(-\frac{\mu-r}{\sigma}B(t)-\frac12\Big(\frac{\mu-r}{\sigma}\Big)^2t\Big),\qquad \tilde B(t)=B(t)+\frac{\mu-r}{\sigma}t$$
est un MB sous $\tilde P$ et $\dd S=rS\dd t+\sigma S\dd\tilde B$. $\frac{\mu-r}{\sigma}$ est le <b>ratio de Sharpe</b> (prix de marché du risque). On peut aussi rester sous $P$ avec un facteur d’actualisation aléatoire : $\E_{\tilde P}[(S_T-K)^+]=\E_P\big[e^{-\frac{\mu-r}{\sigma}B_T-\frac12(\frac{\mu-r}{\sigma})^2T}(S_T-K)^+\big]$.</p>`)}
${PROP("$A_1$ sans Girsanov (exercice 3)", R`<p>$\E[S_T\1_{\{S_T\gt K\}}]=\int_{z_0}^\infty S_0e^{(r-\frac{\sigma^2}{2})T+\sigma\sqrt Tz}\frac{e^{-z^2/2}}{\sqrt{2\pi}}\dd z=S_0e^{rT}\int_{z_0}^\infty\frac{e^{-(z-\sigma\sqrt T)^2/2}}{\sqrt{2\pi}}\dd z$ avec $z_0=\frac{\ln(K/S_0)-(r-\sigma^2/2)T}{\sigma\sqrt T}=-d_2$. Changement de variable $y=z-\sigma\sqrt T$ et symétrie : $S_0e^{rT}N(d_2+\sigma\sqrt T)=S_0e^{rT}N(d_1)$.</p>`)}
${PROP("option puissance cappée (exercice 4)", R`<p>Payoff $S^n(T)\1_{\{S(T)\lt K\}}$, $n\gt0$. On écrit $S_T^n=S_0^ne^{n(r-\frac{\sigma^2}{2})T+n\sigma B_T}$ et on fait apparaître la densité $\exp\big(n\sigma B_T-\frac{n^2\sigma^2T}{2}\big)$ ($\theta=n\sigma$) :
$$V=\alpha\,N(\beta),\qquad \alpha=e^{-rT}S_0^n\,e^{nrT-\frac{n\sigma^2T}{2}+\frac{n^2\sigma^2T}{2}},\qquad \beta=\frac{\ln\frac{K}{S_0}-\big(r+\sigma^2(n-\frac12)\big)T}{\sigma\sqrt T},$$
car sous $\bar P$, $\bar B=B-n\sigma t$ est un MB et $\ln\frac{S_T}{S_0}=\big(r+\sigma^2(n-\frac12)\big)T+\sigma\bar B_T$.</p>`)}
${METH("calculer $\\E[e^{aB_T}\\1_{A}]$", R`<ol><li>Écrire $e^{aB_T}=e^{a^2T/2}\cdot e^{aB_T-a^2T/2}$ : le second facteur est une densité de Girsanov ($\theta=a$).</li><li>Sous la nouvelle mesure, $B_T=\bar B_T+aT$ : la dérive augmente de $a$.</li><li>Il reste $e^{a^2T/2}\,\bar P(A)$, une probabilité gaussienne $N(\cdot)$.</li></ol>`)}` }
  ],
  defs: [
    { s: "options", t: [R`Call / put européen`, ""], d: [R`Call : payoff $(S_T-K)^+$ (couverture contre la hausse) ; put : $(K-S_T)^+$ (couverture contre la baisse). $K$ prix d’exercice, $T$ échéance.`, ""] },
    { s: "options", t: [R`Valeur intrinsèque, valeur temps`, ""], d: [R`VI = valeur en cas d’exercice immédiat, $(S_t-K)^+$ pour un call ; VT = valeur − VI, qui tend vers 0 à l’échéance.`, ""] },
    { s: "options", t: [R`ITM / ATM / OTM`, ""], d: [R`Call dans la monnaie si $S_t\gt K$, à la monnaie si $S_t=K$, en dehors si $S_t\lt K$ (sens inverse pour un put).`, ""] },
    { s: "rn", t: [R`Mesure risque-neutre`, ""], d: [R`Mesure sous laquelle $\dd S=rS\,\dd t+\sigma S\,\dd B$ : le prix actualisé $e^{-rt}S_t$ est une martingale (primes de risque nulles).`, ""] },
    { s: "rn", t: [R`Marché viable / complet`, ""], d: [R`Viable (AOA) $\iff$ il existe une MME. Complet (tout payoff réplicable) $\iff$ la MME est unique. Black-Scholes est complet.`, ""] },
    { s: "edp", t: [R`EDP de Black-Scholes`, ""], d: [R`$f_t+rSf_S+\frac{\sigma^2S^2}{2}f_{SS}-rf=0$, obtenue avec $\delta=\partial f/\partial S$ et $\dd\Pi=r\Pi\,\dd t$.`, ""] },
    { s: "eval", t: [R`Théorème d’évaluation`, ""], d: [R`$f(0,S_0)=e^{-rT}\E_{\tilde P}[f(T,S_T)]$ ; preuve : Itô + EDP $\Rightarrow$ $e^{-rt}f$ est une intégrale d’Itô de $\mathcal L^2$, donc une martingale.`, ""] },
    { s: "bs", t: [R`Formule de Black-Scholes (call)`, ""], d: [R`$C_0=S_0N(d_1)-Ke^{-rT}N(d_2)$, $d_{1,2}=\frac{\ln(S_0/K)+(r\pm\sigma^2/2)T}{\sigma\sqrt T}$.`, ""] },
    { s: "bs", t: [R`Interprétation de $N(d_1)$, $N(d_2)$`, ""], d: [R`$N(d_2)=\tilde P(S_T\gt K)$ (risque-neutre) ; $N(d_1)=\bar P(S_T\gt K)$ (forward-neutre, densité $e^{\sigma B_t-\sigma^2t/2}$).`, ""] },
    { s: "exos", t: [R`Densité de la PRN par rapport à la mesure historique`, ""], d: [R`$\frac{\dd\tilde P}{\dd P}\big|_{\F_t}=\exp\big(-\lambda B_t-\frac12\lambda^2t\big)$, $\lambda=\frac{\mu-r}{\sigma}$ (ratio de Sharpe) ; $\tilde B_t=B_t+\lambda t$.`, ""] }
  ],
  formulas: [
    { n: ["Dynamique risque-neutre", ""], f: R`$$\dd S_t=rS_t\,\dd t+\sigma S_t\,\dd B_t,\qquad S_T=S_0e^{(r-\frac{\sigma^2}{2})T+\sigma B_T}$$` },
    { n: ["EDP de Black-Scholes", ""], f: R`$$\frac{\partial f}{\partial t}+rS\frac{\partial f}{\partial S}+\frac{\sigma^2S^2}{2}\frac{\partial^2f}{\partial S^2}-rf=0$$` },
    { n: ["Théorème d’évaluation", ""], f: R`$$f(0,S_0)=e^{-rT}\,\E_{\tilde P}\big[f(T,S_T)\big]$$` },
    { n: ["Formule de Black-Scholes", ""], f: R`$$C_0=S_0N(d_1)-Ke^{-rT}N(d_2),\qquad d_{1,2}=\frac{\ln\frac{S_0}{K}+(r\pm\frac{\sigma^2}{2})T}{\sigma\sqrt T}$$` },
    { n: ["Mesure forward-neutre", ""], f: R`$$\frac{\dd\bar P}{\dd\tilde P}\Big|_{\F_t}=e^{\sigma B_t-\frac{\sigma^2}{2}t},\qquad \bar B_t=B_t-\sigma t,\qquad \dd S=(r+\sigma^2)S\,\dd t+\sigma S\,\dd\bar B$$` },
    { n: ["Densité risque-neutre / historique", ""], f: R`$$\frac{\dd\tilde P}{\dd P}\Big|_{\F_t}=\exp\Big(-\frac{\mu-r}{\sigma}B_t-\frac12\Big(\frac{\mu-r}{\sigma}\Big)^2t\Big),\qquad \tilde B_t=B_t+\frac{\mu-r}{\sigma}t$$` },
    { n: ["Option puissance cappée", ""], f: R`$$e^{-rT}\E[S_T^n\1_{\{S_T\lt K\}}]=e^{-rT}S_0^ne^{nrT+\frac{n(n-1)}{2}\sigma^2T}N(\beta),\quad \beta=\frac{\ln\frac{K}{S_0}-(r+\sigma^2(n-\frac12))T}{\sigma\sqrt T}$$` }
  ],
  vocab: [],
  qcm: [
    { lv: 1, s: "options", q: [R`Un put de prix d’exercice $K$ est dit dans la monnaie à la date $t$ si :`, ""], o: [[R`$S(t)\lt K$`, ""], [R`$S(t)\gt K$`, ""], [R`$S(t)=K$`, ""], [R`sa valeur temps est nulle`, ""]], e: R`Un put rapporte $K-S$ : il est ITM quand $S\lt K$. $S\gt K$ caractérise un call ITM.` },
    { lv: 2, s: "rn", q: [R`Sous la mesure historique, $\dd S=\mu S\dd t+\sigma S\dd B$. Quelle condition rend $e^{-rt}S_t$ martingale ?`, ""], o: [[R`$\mu=r$`, ""], [R`$\mu=r+\frac{\sigma^2}{2}$`, ""], [R`$\mu=r-\frac{\sigma^2}{2}$`, ""], [R`$\mu=\sigma$`, ""]], e: R`$\dd(e^{-rt}S)=e^{-rt}S((\mu-r)\dd t+\sigma\dd B)$ : il faut $\mu=r$. Les corrections en $\sigma^2/2$ concernent $\ln S$, pas $S$.` },
    { lv: 3, s: "bs", q: [R`Dans la formule de Black-Scholes, que représente $N(d_2)$ ?`, ""], o: [[R`$\tilde P(S_T\gt K)$ sous la mesure risque-neutre`, ""], [R`$\bar P(S_T\gt K)$ sous la mesure forward-neutre`, ""], [R`$P(S_T\gt K)$ sous la mesure historique`, ""], [R`le delta $\partial C/\partial S$ du call`, ""]], e: R`$A_2=\tilde P(S_T\gt K)=N(d_2)$. $N(d_1)$ est la probabilité sous la mesure forward-neutre (et aussi le delta du call) ; la probabilité historique ferait intervenir $\mu$.` },
    { lv: 3, s: "bs", q: [R`Sous la mesure forward-neutre $\bar P$ ($\frac{\dd\bar P}{\dd\tilde P}=e^{\sigma B_t-\sigma^2t/2}$), quelle est la dérive de $S$ ?`, ""], o: [[R`$r+\sigma^2$`, ""], [R`$r$`, ""], [R`$r-\sigma^2$`, ""], [R`$r+\frac{\sigma^2}{2}$`, ""]], e: R`$B=\bar B+\sigma t$ : $\dd S=rS\dd t+\sigma S(\dd\bar B+\sigma\dd t)=(r+\sigma^2)S\dd t+\sigma S\dd\bar B$. $r+\frac{\sigma^2}{2}$ est la dérive de $\ln S$ sous $\bar P$.` },
    { lv: 4, s: "edp", q: [R`Dans la dérivation de l’EDP, pourquoi choisit-on $\delta=\partial f/\partial S$ ?`, ""], o: [[R`Pour annuler le terme en $\dd S$ et rendre le portefeuille sans risque`, ""], [R`Pour annuler le terme en $\dd t$ et obtenir une martingale sous la mesure historique`, ""], [R`Pour que le portefeuille rapporte exactement le rendement espéré $\mu$ du sous-jacent`, ""], [R`Parce que la prime de l’option est égale à $\delta S$ à l’origine`, ""]], e: R`$\dd\Pi=(\delta-f_S)\dd S-(\dots)\dd t$ : $\delta=f_S$ supprime l’aléa. L’AOA impose ensuite $\dd\Pi=r\Pi\dd t$. Le terme en $\dd t$ ne s’annule pas, il est identifié.` },
    { lv: 3, s: "eval", q: [R`Dans la preuve du théorème d’évaluation, quel argument montre que l’intégrale stochastique est une vraie martingale ?`, ""], o: [[R`L’isométrie d’Itô et la bornitude de $\partial f/\partial S$ sur $[0,T]$`, ""], [R`La continuité des trajectoires de $S$ suffit à rendre l’intégrale stochastique de carré intégrable`, ""], [R`Le fait que $f$ soit positive, donc que l’intégrale soit minorée par une constante`, ""], [R`L’EDP de Black-Scholes à elle seule`, ""]], e: R`On montre $\E\int_0^Te^{\sigma^2t}(\partial_Sf)^2\dd t\lt\infty$ (intégrande dans $\mathcal L^2_T$) grâce à une borne $A$ sur $\partial_Sf$ ; sans cela on n’aurait qu’une martingale locale.` },
    { lv: 4, s: "exos", q: [R`$\mu=0{,}08$, $r=0{,}02$, $\sigma=0{,}3$. Quel MB $\tilde B$ fait passer de $P$ à la mesure risque-neutre ?`, ""], o: [[R`$\tilde B_t=B_t+0{,}2\,t$`, ""], [R`$\tilde B_t=B_t-0{,}2\,t$`, ""], [R`$\tilde B_t=B_t+0{,}06\,t$`, ""], [R`$\tilde B_t=B_t+0{,}3\,t$`, ""]], e: R`$\lambda=\frac{\mu-r}{\sigma}=\frac{0{,}06}{0{,}3}=0{,}2$ et $\dd S=\mu S\dd t+\sigma S\dd B=rS\dd t+\sigma S\,\dd(B_t+\lambda t)$. Le signe $-$ augmenterait la dérive ; $0{,}06$ oublie de diviser par $\sigma$.` },
    { lv: 4, s: "exos", q: [R`Que vaut $\E_{\tilde P}[S_T^2]$ dans le modèle de Black-Scholes ?`, ""], o: [[R`$S_0^2e^{(2r+\sigma^2)T}$`, ""], [R`$S_0^2e^{2rT}$`, ""], [R`$S_0^2e^{(2r-\sigma^2)T}$`, ""], [R`$S_0^2e^{(2r+2\sigma^2)T}$`, ""]], e: R`$S_T^2=S_0^2e^{(2r-\sigma^2)T+2\sigma B_T}$ et $\E[e^{2\sigma B_T}]=e^{2\sigma^2T}$ : exposant $2r-\sigma^2+2\sigma^2=2r+\sigma^2$.` }
  ],
  open: [
    { lv: 3, s: "edp", type: "explain", q: [R`Établir l’EDP de Black-Scholes par la couverture en delta.`, ""], a: [
      [R`Le vendeur détient $\Pi=\delta S-f(S,t)$, d’où $\dd\Pi=\delta\,\dd S-\dd f$.`, ""],
      [R`Itô : $\dd f=\partial_tf\,\dd t+\partial_Sf\,\dd S+\frac{\sigma^2S^2}{2}\partial_{SS}f\,\dd t$. Donc $\dd\Pi=(\delta-\partial_Sf)\dd S-(\partial_tf+\frac{\sigma^2S^2}{2}\partial_{SS}f)\dd t$.`, ""],
      [R`Avec $\delta=\partial_Sf$ la position est sans risque ; par absence d’arbitrage elle rapporte le taux sans risque : $\dd\Pi=r\Pi\,\dd t=r(S\partial_Sf-f)\dd t$.`, ""],
      [R`En identifiant : $\partial_tf+rS\partial_Sf+\frac{\sigma^2S^2}{2}\partial_{SS}f-rf=0$.`, ""]],
      k: [[R`Portefeuille $\delta S-f$`, ""], [R`Itô`, ""], [R`$\delta=\partial_Sf$ supprime l’aléa`, ""], [R`AOA : rendement au taux $r$`, ""]] },
    { lv: 4, s: "eval", type: "explain", q: [R`Démontrer le théorème d’évaluation : $f(0,S_0)=e^{-rT}\E_{\tilde P}[f(T,S_T)]$.`, ""], a: [
      [R`Itô sous $\tilde P$ : $\dd f=(f_t+rSf_S+\frac{\sigma^2S^2}{2}f_{SS})\dd t+\sigma Sf_S\,\dd B$ ; avec l’EDP, $\dd f=rf\,\dd t+\sigma Sf_S\,\dd B$.`, ""],
      [R`Règle du produit : $\dd(e^{-rt}f)=e^{-rt}\sigma Sf_S\,\dd B$, soit $e^{-rT}f(T,S_T)-f(0,S_0)=\sigma S_0\int_0^Te^{-\sigma^2t/2+\sigma B_t}f_S\,\dd B_t$.`, ""],
      [R`Intégrande continu adapté ; isométrie : $\E[(\int\dots)^2]=\int_0^Te^{-\sigma^2t}\E[e^{2\sigma B_t}]f_S^2\dd t\le A^2\int_0^Te^{\sigma^2t}\dd t\lt\infty$ : vraie martingale.`, ""],
      [R`Son espérance est nulle : $\E_{\tilde P}[e^{-rT}f(T,S_T)]=f(0,S_0)$.`, ""]],
      k: [[R`Itô + EDP`, ""], [R`Actualisation : terme en $\dd t$ nul`, ""], [R`Isométrie et borne sur $f_S$`, ""], [R`Espérance nulle d’une martingale issue de 0`, ""]] },
    { lv: 4, s: "bs", type: "calc", q: [R`Démontrer la formule de Black-Scholes du call en utilisant le théorème de Girsanov pour le terme $A_1$.`, ""], a: [
      [R`$\E_{\tilde P}[(S_T-K)^+]=A_1-KA_2$ avec $A_1=\E[S_T\1_{\{S_T\gt K\}}]$, $A_2=\tilde P(S_T\gt K)$.`, ""],
      [R`$A_2=\tilde P\big((r-\frac{\sigma^2}{2})T+\sigma\sqrt TZ\gt\ln\frac K{S_0}\big)=N(d_2)$.`, ""],
      [R`$A_1=S_0e^{rT}\E[L_T\1_{\{S_T\gt K\}}]$ avec $L_T=e^{\sigma B_T-\sigma^2T/2}$, densité de Girsanov ($\theta=\sigma$). Sous $\bar P$, $\bar B=B-\sigma t$ est un MB et $S_T=S_0e^{(r+\frac{\sigma^2}{2})T+\sigma\bar B_T}$.`, ""],
      [R`$A_1=S_0e^{rT}\bar P(S_T\gt K)=S_0e^{rT}N(d_1)$, d’où $C_0=e^{-rT}(A_1-KA_2)=S_0N(d_1)-Ke^{-rT}N(d_2)$.`, ""]],
      k: [[R`Décomposition $A_1-KA_2$`, ""], [R`$A_2=N(d_2)$`, ""], [R`Densité $L_T$, $\theta=\sigma$`, ""], [R`Nouvelle dérive $r+\sigma^2/2$ de $\ln S$`, ""]] },
    { lv: 4, s: "exos", type: "calc", q: [R`Une option puissance cappée verse $S^n(T)$, $n\gt0$, si $S(T)\lt K$. Calculer son prix dans le modèle de Black-Scholes.`, ""], a: [
      [R`$V=e^{-rT}\E[S_T^n\1_{\{S_T\lt K\}}]=e^{-rT}S_0^ne^{nrT}\E\big[e^{-\frac{n\sigma^2T}{2}+n\sigma B_T}\1_{\{\ln\frac{S_T}{S_0}\lt\ln\frac K{S_0}\}}\big]$.`, ""],
      [R`On fait apparaître la densité : $e^{-\frac{n\sigma^2T}{2}+n\sigma B_T}=e^{\frac{n^2\sigma^2T-n\sigma^2T}{2}}\cdot e^{n\sigma B_T-\frac{n^2\sigma^2T}{2}}$, d’où $\alpha=e^{-rT}S_0^ne^{nrT-\frac{n\sigma^2T}{2}+\frac{n^2\sigma^2T}{2}}$.`, ""],
      [R`Girsanov avec $\theta=n\sigma$ : $\bar B=B-n\sigma t$ MB sous $\bar P$, et $\ln\frac{S_T}{S_0}=(r-\frac{\sigma^2}{2})T+\sigma(\bar B_T+n\sigma T)$.`, ""],
      [R`$V=\alpha\,\bar P\Big(Z\lt\frac{\ln\frac K{S_0}-(r+\sigma^2(n-\frac12))T}{\sigma\sqrt T}\Big)=\alpha N(\beta)$.`, ""]],
      k: [[R`Faire apparaître la densité exponentielle`, ""], [R`$\theta=n\sigma$`, ""], [R`Nouvelle dérive $r+\sigma^2(n-\frac12)$`, ""], [R`Résultat $\alpha N(\beta)$`, ""]] },
    { lv: 2, s: "exos", type: "calc", q: [R`Déterminer la densité de Radon-Nikodym de la mesure risque-neutre par rapport à la mesure historique.`, ""], a: [
      [R`Sous $P$ : $\dd S=\mu S\dd t+\sigma S\dd B$. On pose $\theta=-\frac{\mu-r}{\sigma}$ et $\frac{\dd\tilde P}{\dd P}\big|_{\F_t}=\exp\big(\int_0^t\theta\,\dd B-\frac12\int_0^t\theta^2\dd s\big)$.`, ""],
      [R`Girsanov : $\tilde B_t=B_t-\int_0^t\theta\,\dd s=B_t+\frac{\mu-r}{\sigma}t$ est un MB sous $\tilde P$.`, ""],
      [R`$\dd S=\mu S\dd t+\sigma S\big(\dd\tilde B-\frac{\mu-r}{\sigma}\dd t\big)=rS\dd t+\sigma S\dd\tilde B$. $\frac{\mu-r}{\sigma}$ est le ratio de Sharpe.`, ""]],
      k: [[R`$\theta=-(\mu-r)/\sigma$`, ""], [R`Nouveau brownien`, ""], [R`Dérive $r$ obtenue ; ratio de Sharpe`, ""]] }
  ],
  studies: [
    { lv: 3, t: ["$\\E[S_T\\1_{\\{S_T\\gt K\\}}]$ sans Girsanov", ""], intro: R`<p>Exercice 3 du cours : $S_T=S_0e^{(r-\frac{\sigma^2}{2})T+\sigma\sqrt TZ}$, $Z\sim\Norm(0,1)$.</p>`, steps: [
      { q: [R`Écrire l’espérance comme une intégrale.`, ""], a: R`<p>$S_T\gt K\iff Z\gt z_0=\frac{\ln(K/S_0)-(r-\sigma^2/2)T}{\sigma\sqrt T}=-d_2$, donc $\E=\int_{z_0}^\infty S_0e^{(r-\frac{\sigma^2}{2})T+\sigma\sqrt Tz}\frac{e^{-z^2/2}}{\sqrt{2\pi}}\dd z$.</p>` },
      { q: [R`Compléter le carré.`, ""], a: R`<p>$\sigma\sqrt Tz-\frac{z^2}{2}-\frac{\sigma^2T}{2}=-\frac{(z-\sigma\sqrt T)^2}{2}$ : $\E=S_0e^{rT}\int_{z_0}^\infty\frac{e^{-(z-\sigma\sqrt T)^2/2}}{\sqrt{2\pi}}\dd z$.</p>` },
      { q: [R`Conclure.`, ""], a: R`<p>$y=z-\sigma\sqrt T$ : $S_0e^{rT}\P(Y\gt z_0-\sigma\sqrt T)=S_0e^{rT}N(d_2+\sigma\sqrt T)=S_0e^{rT}N(d_1)$.</p>` }
    ] },
    { lv: 2, t: ["Application numérique de Black-Scholes", ""], intro: R`<p>$S_0=K=100$, $r=0$, $\sigma=0{,}2$, $T=1$. (Calcul possible à la main.)</p>`, steps: [
      { q: [R`Calculer $d_1$ et $d_2$.`, ""], a: R`<p>$\ln(S_0/K)=0$, donc $d_1=\frac{0{,}02}{0{,}2}=0{,}1$ et $d_2=-0{,}1$.</p>` },
      { q: [R`Écrire le prix du call.`, ""], a: R`<p>$C_0=100\big(N(0{,}1)-N(-0{,}1)\big)=100\big(2N(0{,}1)-1\big)\approx100\times0{,}0797\approx7{,}97$.</p>` },
      { q: [R`Et le put ?`, ""], a: R`<p>Parité avec $r=0$ : $P_0=C_0-S_0+K=C_0\approx7{,}97$.</p>` }
    ] }
  ],
  exos: ["bsD", "sharpe"]
});
})();
