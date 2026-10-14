"use strict";
/* Corporate Finance — exercices générés. Chaque générateur renvoie { title:[en,fr], html, kind:"num"|"choice", answer, unit, choices, sol }.
   Les outils (fmtN, pick, dl, dm, S2, tab…) sont dans ../engine/helpers.js. */
Object.assign(GEN, {
  /* ===================== Ch. 1 ===================== */
  doubletax() {
    const e = rnd2(rndf(2, 9)), tc = pick([0.21, 0.25, 0.3, 0.34, 0.35]), td = pick([0.1, 0.15, 0.2, 0.25, 0.3]);
    const left = e * (1 - tc) * (1 - td), eff = 1 - (1 - tc) * (1 - td), askEff = Math.random() < 0.35;
    return {
      title: ["Double taxation of corporate earnings", "Double imposition des bénéfices des sociétés"],
      html: S2(`You are a shareholder in a corporation. The corporation earns ${dl(e)} per share before taxes. Once it has paid taxes, it distributes the rest of its earnings to you as a dividend.`, `Vous êtes actionnaire d’une société. Elle gagne ${dl(e)} par action avant impôts. Après avoir payé l’impôt, elle vous verse le reste en dividende.`) +
        S2(`The corporate tax rate is ${pctS(tc)} and the personal tax rate on dividend income is ${pctS(td)}.`, `Le taux d’impôt sur les sociétés est de ${pctS(tc)} et le taux d’impôt personnel sur les dividendes de ${pctS(td)}.`) +
        S2(askEff ? "What is the effective tax rate on the corporate earnings (in %)?" : "How much is left for you after all taxes are paid (per share)?", askEff ? "Quel est le taux d’imposition effectif total sur ces bénéfices (en %) ?" : "Combien vous reste-t-il par action après tous les impôts ?"),
      kind: "num", answer: askEff ? eff * 100 : left, unit: askEff ? "%" : "$",
      sol: F("After corporate tax", `${dl(e)} × (1 − ${fmtN(tc)}) = ${dl(e * (1 - tc))}`) + F("After dividend tax", `${dl(e * (1 - tc))} × (1 − ${fmtN(td)}) = <b>${dl(left)}</b>`) +
        F("Effective rate", `1 − (1 − ${fmtN(tc)})(1 − ${fmtN(td)}) = <b>${fmtN(eff * 100)}%</b>`, ["Corporate profits are taxed twice: at the corporate level, then again at the shareholder level when paid as dividends.", "Les bénéfices d’une société sont taxés deux fois : au niveau de la société, puis chez l’actionnaire quand ils sont versés en dividendes."])
    };
  },
  partnertax() {
    const pr = pick([1, 2, 3, 5]), n = pick([2, 4, 5]), tp = pick([0.3, 0.35, 0.4, 0.45]), tc = pick([0.25, 0.3, 0.34]), td = pick([0.15, 0.2, 0.3]);
    const share = pr / n, corpTot = pr * tc + pr * (1 - tc) * td, partTot = pr * tp, ask = pick(["share", "corp"]);
    return {
      title: ["Taxation: partnership vs corporation", "Fiscalité : partnership ou corporation"],
      html: S2(`A firm earns a profit of ${dm(pr, 0)}. Case 1: it is a partnership with ${n} partners, each with a ${pctS(1 / n)} share; partners pay personal income tax at ${pctS(tp)}. Case 2: it is a corporation (tax rate ${pctS(tc)}) that pays all after-tax profit as dividends, taxed at ${pctS(td)} for shareholders.`, `Une entreprise réalise un bénéfice de ${dm(pr, 0)}. Cas 1 : c’est une partnership de ${n} associés à ${pctS(1 / n)} chacun, imposés à ${pctS(tp)} sur leur revenu personnel. Cas 2 : c’est une société (taux ${pctS(tc)}) qui distribue tout son bénéfice après impôt en dividendes, taxés à ${pctS(td)} chez l’actionnaire.`) +
        S2(ask === "share" ? "In case 1, how much personal tax does each partner pay (in $ million)?" : "In case 2, what is the total tax paid (corporate + personal), in $ million?", ask === "share" ? "Dans le cas 1, combien d’impôt personnel paie chaque associé (en M$) ?" : "Dans le cas 2, quel est l’impôt total payé (société + actionnaires), en M$ ?"),
      kind: "num", answer: ask === "share" ? share * tp : corpTot, unit: "M$",
      sol: (ask === "share" ? F("Partner", `${dm(pr, 0)} × ${pctS(1 / n)} = ${dm(share)} → tax = ${dm(share)} × ${fmtN(tp)} = <b>${dm(share * tp, 3)}</b>`, ["A partnership pays no corporate tax: profits are taxed once, as the partners’ personal income.", "Une partnership ne paie pas d’impôt sur les sociétés : le bénéfice est taxé une seule fois, comme revenu personnel des associés."])
        : F("Corporate tax", `${dm(pr, 0)} × ${fmtN(tc)} = ${dm(pr * tc, 3)}`) + F("Dividend tax", `${dm(pr * (1 - tc), 3)} × ${fmtN(td)} = ${dm(pr * (1 - tc) * td, 3)}`) + F("Total", `<b>${dm(corpTot, 3)}</b>`, ["Double taxation: the corporation pays tax, then shareholders pay tax on the dividends.", "Double imposition : la société paie l’impôt, puis les actionnaires paient l’impôt sur les dividendes."])) +
        `<p class="small muted">${T(`For comparison: partnership total = ${dm(partTot, 3)}; corporation total = ${dm(corpTot, 3)}.`, `Pour comparer : total partnership = ${dm(partTot, 3)} ; total société = ${dm(corpTot, 3)}.`)}</p>`
    };
  },

  /* ===================== Ch. 3 ===================== */
  arbitrage() {
    const X = pick([500, 1000, 1100, 1200, 2000, 5000]), r = pick([0.04, 0.05, 0.06, 0.08, 0.1]), pv = X / (1 + r);
    const cheap = Math.random() < 0.5, P = Math.round(pv * (cheap ? rndf(0.88, 0.97) : rndf(1.03, 1.1)));
    const ask = pick(["price", "profit", "strategy"]);
    const stmt = S2(`A security promises a risk-free payment of ${dl(X)} in one year. The risk-free interest rate is ${pctS(r)}. The security currently trades at ${dl(P)}.`, `Un titre promet un paiement sans risque de ${dl(X)} dans un an. Le taux sans risque est de ${pctS(r)}. Le titre cote actuellement ${dl(P)}.`);
    const solBase = F("No-arbitrage price", `PV = ${dl(X)} / ${fmtN(1 + r)} = <b>${dl(pv)}</b>`, ["Unless the price equals the PV of the security’s cash flows, an arbitrage opportunity appears.", "Si le prix n’est pas égal à la VA des flux du titre, une opportunité d’arbitrage apparaît."]);
    const how = cheap
      ? F("Arbitrage", `Buy the security (${dl(P)}) and borrow ${dl(pv)} at ${pctS(r)} today → profit today ${dl(pv - P)}; in one year the ${dl(X)} payment repays the loan exactly.`)
      : F("Arbitrage", `Sell (short) the security for ${dl(P)} and invest ${dl(pv)} at ${pctS(r)} → profit today ${dl(P - pv)}; in one year the investment pays ${dl(X)}, which covers the payment you owe.`);
    if (ask === "price") return { title: ["No-arbitrage price", "Prix de non-arbitrage"], html: stmt + S2("What is the no-arbitrage price of the security?", "Quel est le prix de non-arbitrage du titre ?"), kind: "num", answer: pv, unit: "$", sol: solBase };
    if (ask === "profit") return { title: ["Arbitrage profit", "Profit d’arbitrage"], html: stmt + S2("How much risk-free profit can you lock in today per security, with no capital?", "Quel profit sans risque pouvez-vous verrouiller aujourd’hui, par titre et sans capital ?"), kind: "num", answer: Math.abs(P - pv), unit: "$", sol: solBase + how };
    return {
      title: ["Arbitrage strategy", "Stratégie d’arbitrage"], html: stmt + S2("Which strategy makes a profit without risk and without capital?", "Quelle stratégie permet un profit sans risque et sans capital ?"), kind: "choice",
      choices: [["Buy the security and borrow its PV at the risk-free rate", "Acheter le titre et emprunter sa VA au taux sans risque"], ["Short the security and invest its PV at the risk-free rate", "Vendre le titre à découvert et placer sa VA au taux sans risque"], ["No arbitrage: the price is fair", "Pas d’arbitrage : le prix est juste"]],
      answer: cheap ? 0 : 1, sol: solBase + how + `<p>${T(cheap ? "The security is cheap (price < PV): buy low, “sell” the future cash flow through a loan." : "The security is expensive (price > PV): sell high, replicate the payment with a risk-free investment.", cheap ? "Le titre est bon marché (prix < VA) : on l’achète et on « vend » son flux futur via un emprunt." : "Le titre est cher (prix > VA) : on le vend et on reproduit le paiement avec un placement sans risque.")}</p>`
    };
  },
  noarbmulti() {
    const c0 = pick([0, 50, 100, 200]), c1 = pick([100, 200, 500, 1000]), c2 = pick([0, 100, 500, 1000]), r = pick([0.04, 0.05, 0.08, 0.1]);
    const pv = c0 + c1 / (1 + r) + c2 / (1 + r) ** 2;
    const parts = [c0 ? `${dl(c0)} today` : "", `${dl(c1)} in one year`, c2 ? `${dl(c2)} in two years` : ""].filter(Boolean).join(", ");
    const partsFr = [c0 ? `${dl(c0)} aujourd’hui` : "", `${dl(c1)} dans un an`, c2 ? `${dl(c2)} dans deux ans` : ""].filter(Boolean).join(", ");
    return {
      title: ["Valuing a security (Law of One Price)", "Valoriser un titre (loi du prix unique)"],
      html: S2(`A security pays its owner ${parts}, without any risk. The risk-free interest rate is ${pctS(r)} per year. What is the no-arbitrage price of the security today${c0 ? " (before the first payment is made)" : ""}?`, `Un titre verse à son détenteur ${partsFr}, sans aucun risque. Le taux sans risque est de ${pctS(r)} par an. Quel est son prix de non-arbitrage aujourd’hui${c0 ? " (avant le premier paiement)" : ""} ?`),
      kind: "num", answer: pv, unit: "$",
      sol: F("Price", `= ${c0 ? dl(c0) + " + " : ""}${dl(c1)}/${fmtN(1 + r)}${c2 ? ` + ${dl(c2)}/${fmtN(1 + r)}²` : ""} = <b>${dl(pv)}</b>`, ["Price(security) = PV(all cash flows paid by the security).", "Prix(titre) = VA(tous les flux versés par le titre)."])
    };
  },

  /* ===================== Ch. 4 ===================== */
  annuity() {
    const r = pick([0.03, 0.04, 0.05, 0.06, 0.08, 0.1]), n = pick([3, 5, 8, 10, 15, 20, 25, 30]), ask = pick(["pv", "fv", "loan", "save"]);
    const af = (1 - (1 + r) ** -n) / r, ff = ((1 + r) ** n - 1) / r;
    if (ask === "loan" || ask === "save") {
      const amt = pick([50000, 100000, 150000, 200000, 250000]), c = ask === "loan" ? amt / af : amt / ff;
      return {
        title: ask === "loan" ? ["Loan payment (annuity)", "Échéance d’un emprunt (annuité)"] : ["Saving for a target (annuity FV)", "Épargner pour un objectif (VF d’annuité)"],
        html: ask === "loan" ? S2(`You borrow ${dl(amt)} for ${n} years at ${pctS(r)}, repaid with constant annual payments, the first one in one year. What is the annual payment?`, `Vous empruntez ${dl(amt)} sur ${n} ans à ${pctS(r)}, remboursés par annuités constantes, la première dans un an. Quelle est l’annuité ?`)
          : S2(`You want to have ${dl(amt)} at date ${n}. You save a constant amount at the end of each year for ${n} years at ${pctS(r)}. How much must you save each year?`, `Vous voulez disposer de ${dl(amt)} à la date ${n}. Vous épargnez un montant constant à la fin de chaque année pendant ${n} ans à ${pctS(r)}. Combien épargner chaque année ?`),
        kind: "num", answer: c, unit: "$",
        sol: ask === "loan"
          ? F("Loan = PV of the payments", `${fmt0(amt)} = C × (1/${fmtN(r)})(1 − 1/${fmtN(1 + r)}<sup>${n}</sup>) = C × ${fmtN(af, 4)}`) + F("Payment", `C = ${fmt0(amt)} / ${fmtN(af, 4)} = <b>${dl(rnd2(c))}</b>`, ["The bank lends the PV of the constant annuity of payments.", "La banque prête la VA de l’annuité constante des remboursements."])
          : F("Target = FV of the savings", `${fmt0(amt)} = C × ((${fmtN(1 + r)}<sup>${n}</sup> − 1)/${fmtN(r)}) = C × ${fmtN(ff, 4)}`) + F("Saving", `C = ${fmt0(amt)} / ${fmtN(ff, 4)} = <b>${dl(rnd2(c))}</b>`, ["The target is at date N: use the FV of the annuity, not its PV.", "L’objectif est à la date N : on utilise la VF de l’annuité, pas sa VA."])
      };
    }
    const c = pick([500, 1000, 2000, 2500, 5000, 10000]), pv = c * af, fv = c * ff;
    return {
      title: ask === "pv" ? ["Present value of an annuity", "Valeur actuelle d’une annuité"] : ["Future value of an annuity", "Valeur future d’une annuité"],
      html: S2(`An investment pays ${dl(c)} at the end of each year for ${n} years. r = ${pctS(r)}. ${ask === "pv" ? "What is it worth today?" : `What is it worth at date ${n}?`}`, `Un placement verse ${dl(c)} à la fin de chaque année pendant ${n} ans. r = ${pctS(r)}. ${ask === "pv" ? "Combien vaut-il aujourd’hui ?" : `Combien vaut-il à la date ${n} ?`}`),
      kind: "num", answer: ask === "pv" ? pv : fv, unit: "$",
      sol: ask === "pv"
        ? F("PV of a constant annuity", `${fmt0(c)} × (1/${fmtN(r)})(1 − 1/${fmtN(1 + r)}<sup>${n}</sup>) = <b>${dl(rnd2(pv))}</b>`, ["An annuity is a constant cashflow C paid every period for N periods; first payment at date 1.", "Une annuité est un flux constant C versé à chaque période pendant N périodes ; premier versement à la date 1."])
        : F("FV of a constant annuity", `${fmt0(c)} × (1/${fmtN(r)})(${fmtN(1 + r)}<sup>${n}</sup> − 1) = <b>${dl(rnd2(fv))}</b>`) + F("Check", `PV × (1 + r)<sup>N</sup> = ${fmtN(pv)} × ${fmtN(1 + r)}<sup>${n}</sup> = ${fmtN(fv)}`)
    };
  },
  perpetuity() {
    const kind = pick(["const", "today", "delayed", "growing", "justpaid"]), r = pick([0.04, 0.05, 0.06, 0.08, 0.1]), c = pick([100, 500, 1000, 2000, 5000]);
    const g = pick([0.01, 0.02, 0.03]), t = pick([2, 3, 4, 5]);
    const ans = { const: c / r, today: c + c / r, delayed: c / r / (1 + r) ** (t - 1), growing: c / (r - g), justpaid: c * (1 + g) / (r - g) }[kind];
    const txt = {
      const: [`${dl(c)} per year forever, first payment in one year`, `${dl(c)} par an indéfiniment, premier versement dans un an`],
      today: [`${dl(c)} per year forever, first payment today`, `${dl(c)} par an indéfiniment, premier versement aujourd’hui`],
      delayed: [`${dl(c)} per year forever, first payment at date ${t}`, `${dl(c)} par an indéfiniment, premier versement à la date ${t}`],
      growing: [`${dl(c)} next year, then growing at ${pctS(g)} per year forever`, `${dl(c)} l’an prochain, puis en hausse de ${pctS(g)} par an indéfiniment`],
      justpaid: [`a cash flow of ${dl(c)} has just been paid; future cash flows grow at ${pctS(g)} per year forever`, `un flux de ${dl(c)} vient d’être versé ; les flux futurs croissent de ${pctS(g)} par an indéfiniment`]
    }[kind];
    const sol = {
      const: F("Constant perpetuity", `PV = C/r = ${fmt0(c)}/${fmtN(r)} = <b>${dl(rnd2(ans))}</b>`),
      today: F("Payment today + perpetuity from date 1", `PV = C + C/r = ${fmt0(c)} + ${fmt0(c)}/${fmtN(r)} = <b>${dl(rnd2(ans))}</b>`, ["C/r values the payments from date 1 on; the payment of today is added undiscounted.", "C/r valorise les versements à partir de la date 1 ; celui d’aujourd’hui s’ajoute sans actualisation."]),
      delayed: F(`Value at date ${t - 1}`, `C/r = ${fmt0(c)}/${fmtN(r)} = ${dl(c / r)}`) + F("Value today", `${fmtN(c / r)} / ${fmtN(1 + r)}<sup>${t - 1}</sup> = <b>${dl(rnd2(ans))}</b>`, [`C/r gives the value one period before the first payment, i.e. at date ${t - 1}, not ${t}.`, `C/r donne la valeur une période avant le premier versement, soit à la date ${t - 1}, pas ${t}.`]),
      growing: F("Growing perpetuity (r > g)", `PV = C/(r − g) = ${fmt0(c)}/(${fmtN(r)} − ${fmtN(g)}) = <b>${dl(rnd2(ans))}</b>`),
      justpaid: F("First future cash flow", `C = ${fmt0(c)} × ${fmtN(1 + g)} = ${dl(c * (1 + g))}`) + F("Growing perpetuity (r > g)", `PV = ${fmtN(c * (1 + g))}/(${fmtN(r)} − ${fmtN(g)}) = <b>${dl(rnd2(ans))}</b>`, ["C is the cash flow at date 1, not the one just paid.", "C est le flux de la date 1, pas celui qui vient d’être versé."])
    }[kind];
    return {
      title: kind === "growing" || kind === "justpaid" ? ["Growing perpetuity", "Perpétuité croissante"] : ["Constant perpetuity", "Perpétuité constante"],
      html: S2(`An asset pays ${txt[0]}. The discount rate is ${pctS(r)}. What is it worth today?`, `Un actif verse ${txt[1]}. Le taux d’actualisation est de ${pctS(r)}. Combien vaut-il aujourd’hui ?`),
      kind: "num", answer: ans, unit: "$", sol
    };
  },
  npvstream() {
    const r = pick([0.06, 0.08, 0.1, 0.12]), n = pick([3, 4, 5]), cfs = Array.from({ length: n }, () => rint(4, 16) * 50);
    const pvs = cfs.map((c, i) => c / (1 + r) ** (i + 1)), pv = pvs.reduce((a, b) => a + b, 0), cost = Math.round(pv * rndf(0.85, 1.15) / 50) * 50, npv = pv - cost;
    return {
      title: ["NPV of a stream of cash flows", "NPV d’une série de flux"],
      html: S2(`An investment costs ${dl(cost)} today and pays the cash flows below at the end of each year. r = ${pctS(r)}. What is its NPV?`, `Un investissement coûte ${dl(cost)} aujourd’hui et rapporte les flux ci-dessous en fin d’année. r = ${pctS(r)}. Quelle est sa NPV ?`) +
        tab(["Date", "0", ...cfs.map((c, i) => String(i + 1))], [["Cash flow", fmt0(-cost), ...cfs.map(fmt0)]]),
      kind: "num", answer: npv, unit: "$",
      sol: tab(["Date", "Cash flow", "PV"], [["0", fmt0(-cost), fmtN(-cost)], ...cfs.map((c, i) => [String(i + 1), fmt0(c), `${fmt0(c)}/${fmtN(1 + r)}<sup>${i + 1}</sup> = ${fmtN(pvs[i])}`])]) +
        F("NPV = PV (all cash flows)", `−${fmt0(cost)} + ${fmtN(pv)} = <b>${npv < 0 ? "−" : ""}${dl(Math.abs(rnd2(npv)))}</b>`, [npv > 0 ? "NPV > 0: accept the investment." : "NPV < 0: reject the investment.", npv > 0 ? "NPV > 0 : on accepte l’investissement." : "NPV < 0 : on rejette l’investissement."])
    };
  },

  /* ===================== Ch. 5 ===================== */
  phoneplan() {
    const n = pick([3, 4, 5]), pay = pick([10000, 12000, 15000, 20000]), kd = pick([0.05, 0.06, 0.07]), ke = pick([0.09, 0.1, 0.12]), cb = 0.01, sav = 0.02;
    const af = (1 - (1 + kd) ** -n) / kd, pv = pay * af, now = Math.round(pv * rndf(0.97, 1.03) / 500) * 500;
    return {
      title: ["Which interest rate? (payment plan)", "Quel taux utiliser ? (plan de paiement)"],
      html: S2(`Your firm is buying a new office phone system. It can either pay €${fmt0(now)} now, or €${fmt0(pay)} per year for ${n} years (first payment in one year).`, `Votre entreprise achète un nouveau standard téléphonique. Elle peut payer ${fmt0(now)} € comptant, ou ${fmt0(pay)} € par an pendant ${n} ans (premier paiement dans un an).`) +
        S2(`Central bank’s lending rate: ${pctS(cb)}. Commercial banks offer savers ${pctS(sav)}. Your firm’s cost of equity is ${pctS(ke)}; its cost of debt is ${pctS(kd)}.`, `Taux directeur de la banque centrale : ${pctS(cb)}. Les banques rémunèrent l’épargne à ${pctS(sav)}. Coût des capitaux propres de l’entreprise : ${pctS(ke)} ; coût de sa dette : ${pctS(kd)}.`) +
        S2(`Using the right interest rate, what is the PV of “€${fmt0(pay)} per year for ${n} years”?`, `Avec le bon taux, quelle est la VA de « ${fmt0(pay)} € par an pendant ${n} ans » ?`),
      kind: "num", answer: pv, unit: "€",
      sol: `<p>${T(`The payment plan is a promise by the firm to pay fixed amounts: it has the same risk as the firm’s debt. The right rate is the market rate of cash flows with similar risk: the cost of debt, ${pctS(kd)}.`, `Le plan de paiement est une promesse de l’entreprise de payer des montants fixes : il a le même risque que sa dette. Le bon taux est le taux de marché de flux de risque comparable : le coût de la dette, ${pctS(kd)}.`)}</p>` +
        F("PV", `= ${fmt0(pay)} × [1 − 1/${fmtN(1 + kd)}<sup>${n}</sup>] / ${fmtN(kd)} = <b>€${fmtN(pv)}</b>`) +
        `<p>${T(pv > now ? `PV of the plan (€${fmt0(pv)}) > €${fmt0(now)}: paying now is cheaper.` : `PV of the plan (€${fmt0(pv)}) < €${fmt0(now)}: the payment plan is cheaper.`, pv > now ? `VA du plan (${fmt0(pv)} €) > ${fmt0(now)} € : payer comptant coûte moins cher.` : `VA du plan (${fmt0(pv)} €) < ${fmt0(now)} € : le plan de paiement coûte moins cher.`)}</p>` +
        `<p class="small muted">${T(`With the cost of equity (${pctS(ke)}) you would get €${fmt0(pay * (1 - (1 + ke) ** -n) / ke)}: too low, because the plan is not as risky as equity.`, `Avec le coût des capitaux propres (${pctS(ke)}) on trouverait ${fmt0(pay * (1 - (1 + ke) ** -n) / ke)} € : trop bas, car le plan n’est pas aussi risqué que des actions.`)}</p>`
    };
  },
  pension() {
    const c = pick([5, 8, 10, 12]), g = pick([0.01, 0.02, 0.025]), r = pick([0.03, 0.035, 0.04]), wrong = pick([0.07, 0.08]), askWrong = Math.random() < 0.35;
    const pv = c / (r - g), pvw = c / (wrong - g);
    return {
      title: ["PV of a growing liability", "VA d’un passif croissant"],
      html: S2(`A state’s promised pension payments amount to ${dl(c)} billion per year (first payment next year), and this obligation is expected to grow at ${pctS(g)} per year forever. The state’s cost of debt is ${pctS(r)}.`, `Les pensions promises par un État représentent ${dl(c)} milliards par an (premier versement l’an prochain), et cette obligation devrait croître de ${pctS(g)} par an indéfiniment. Le coût de la dette de l’État est de ${pctS(r)}.`) +
        S2(askWrong ? `What PV (in $ billion) do you get if you wrongly discount at ${pctS(wrong)}?` : "What is the PV of the liability (in $ billion)?", askWrong ? `Quelle VA (en milliards $) obtient-on si l’on actualise à tort à ${pctS(wrong)} ?` : "Quelle est la VA de ce passif (en milliards $) ?"),
      kind: "num", answer: askWrong ? pvw : pv, unit: "$bn",
      sol: F("Growing perpetuity", `PV = C / (r − g) = ${fmtN(c, 0)} / (${fmtN(r, 3)} − ${fmtN(g, 3)}) = <b>${fmtN(pv)} bn</b>`) + F(`At ${pctS(wrong)}`, `${fmtN(c, 0)} / (${fmtN(wrong, 2)} − ${fmtN(g, 3)}) = ${fmtN(pvw)} bn`) +
        `<p>${T("Pension promises are like the state’s debt: discount them at a rate of similar risk (the cost of debt). Using 8% makes the liability look much smaller than it is.", "Les pensions promises ressemblent à la dette de l’État : on les actualise à un taux de risque comparable (le coût de la dette). Avec 8 %, le passif paraît bien plus petit qu’il n’est.")}</p>`
    };
  },
  pvfv() {
    const amt = pick([1000, 5000, 10000, 25000]), r = pick([0.02, 0.03, 0.05, 0.08, 0.1]), n = pick([1, 2, 3, 5, 10]), askPV = Math.random() < 0.6;
    const pv = amt / (1 + r) ** n, fv = amt * (1 + r) ** n;
    return {
      title: askPV ? ["Present value", "Valeur actuelle"] : ["Future value", "Valeur future"],
      html: askPV ? S2(`You will receive €${fmt0(amt)} in ${n} year${n > 1 ? "s" : ""}. The market interest rate for cash flows of similar risk is ${pctS(r)}. What is it worth today?`, `Vous recevrez ${fmt0(amt)} € dans ${n} an${n > 1 ? "s" : ""}. Le taux de marché pour des flux de risque comparable est de ${pctS(r)}. Combien cela vaut-il aujourd’hui ?`)
        : S2(`You invest €${fmt0(amt)} today at ${pctS(r)} per year. How much will you have in ${n} year${n > 1 ? "s" : ""}?`, `Vous placez ${fmt0(amt)} € aujourd’hui à ${pctS(r)} par an. Combien aurez-vous dans ${n} an${n > 1 ? "s" : ""} ?`),
      kind: "num", answer: askPV ? pv : fv, unit: "€",
      sol: askPV ? F("PV", `= ${fmt0(amt)} / ${fmtN(1 + r)}<sup>${n}</sup> = <b>€${fmtN(pv)}</b>`, ["€1 today ≠ €1 in the future: €1 today = €(1 + r) in one year.", "1 € aujourd’hui ≠ 1 € plus tard : 1 € aujourd’hui = (1 + r) € dans un an."]) : F("FV", `= ${fmt0(amt)} × ${fmtN(1 + r)}<sup>${n}</sup> = <b>€${fmtN(fv)}</b>`)
    };
  },

  /* ===================== Ch. 14 ===================== */
  levret() {
    const hi = pick([1200, 1400, 1500, 1600, 2000]), lo = pick([600, 800, 900, 1000]), ru = pick([0.1, 0.12, 0.15, 0.2]), rf = pick([0.04, 0.05, 0.06]);
    const exp = (hi + lo) / 2, V = exp / (1 + ru), D = Math.round(rndf(0.2, 0.75) * Math.min(lo / (1 + rf), V) / 50) * 50, E = V - D, owe = D * (1 + rf);
    const eH = hi - owe, eL = lo - owe, rH = eH / E - 1, rL = eL / E - 1, rE = (rH + rL) / 2;
    const ask = pick(["E", "rH", "rL", "rE"]);
    const labels = { E: ["What is the value of the levered equity today?", "Quelle est la valeur des capitaux propres endettés aujourd’hui ?", E, "$"], rH: ["What is the return of levered equity if the economy is strong (in %)?", "Quelle est la rentabilité des capitaux propres endettés si l’économie est forte (en %) ?", rH * 100, "%"], rL: ["What is the return of levered equity if the economy is weak (in %)?", "Quelle est la rentabilité des capitaux propres endettés si l’économie est faible (en %) ?", rL * 100, "%"], rE: ["What is the expected return of levered equity (in %)?", "Quelle est la rentabilité espérée des capitaux propres endettés (en %) ?", rE * 100, "%"] }[ask];
    return {
      title: ["Levered equity: value and returns", "Capitaux propres endettés : valeur et rentabilités"],
      html: S2(`A project generates cash flows of either ${dl(hi)} or ${dl(lo)} next year (strong or weak economy, equally likely). Its cost of capital is ${pctS(ru)}. The entrepreneur borrows ${dl(D)} at the risk-free rate of ${pctS(rf)} and sells levered equity for the rest. Assume perfect capital markets.`, `Un projet génère ${dl(hi)} ou ${dl(lo)} l’an prochain (économie forte ou faible, équiprobables). Son coût du capital est de ${pctS(ru)}. L’entrepreneur emprunte ${dl(D)} au taux sans risque de ${pctS(rf)} et vend des actions pour le reste. Marchés parfaits.`) + S2(labels[0], labels[1]),
      kind: "num", answer: labels[2], unit: labels[3],
      sol: F("Firm value (MM I)", `V = [(${fmt0(hi)} + ${fmt0(lo)})/2] / ${fmtN(1 + ru)} = ${dl(V)}`) + F("Levered equity", `E = V − D = ${dl(V)} − ${dl(D)} = <b>${dl(E)}</b>`) +
        F("Owed to debt holders", `${dl(D)} × ${fmtN(1 + rf)} = ${dl(owe)}`) + F("Equity cash flows", `strong: ${fmt0(hi)} − ${fmtN(owe)} = ${dl(eH)} · weak: ${fmt0(lo)} − ${fmtN(owe)} = ${dl(eL)}`) +
        F("Returns", `strong: ${fmtN(rH * 100)}% · weak: ${fmtN(rL * 100)}% · expected: <b>${fmtN(rE * 100)}%</b>`, ["Leverage increases the risk of equity even when there is no risk that the firm will default.", "Le levier augmente le risque des actions même quand l’entreprise ne risque pas le défaut."]) +
        F("Check with MM II", `r<sub>E</sub> = ${pctS(ru)} + ${fmtN(D)}/${fmtN(E)} × (${pctS(ru)} − ${pctS(rf)}) = ${fmtN((ru + D / E * (ru - rf)) * 100)}%`)
    };
  },
  mm2() {
    const ru = pick([0.08, 0.1, 0.12, 0.15]), rd = pick([0.04, 0.05, 0.06, 0.07]), inverse = Math.random() < 0.35;
    if (!inverse) {
      const de = pick([0.25, 0.5, 0.75, 1, 1.5, 2]), give = pick(["ratio", "amounts"]), E = 1000, D = de * E, re = ru + de * (ru - rd);
      return {
        title: ["MM Proposition II: cost of levered equity", "MM II : coût des capitaux propres endettés"],
        html: S2(`A firm’s unlevered cost of capital is ${pctS(ru)}. Its debt cost of capital is ${pctS(rd)}. ${give === "ratio" ? `Its market debt-equity ratio is ${fmtN(de)}.` : `The market value of its debt is ${dm(D, 0)} and the market value of its equity is ${dm(E, 0)}.`} Assume perfect capital markets. What is its equity cost of capital (in %)?`, `Le coût du capital non endetté d’une entreprise est de ${pctS(ru)}, le coût de sa dette de ${pctS(rd)}. ${give === "ratio" ? `Son ratio dette/fonds propres en valeur de marché est de ${fmtN(de)}.` : `Valeur de marché de la dette : ${dm(D, 0)} ; des capitaux propres : ${dm(E, 0)}.`} Marchés parfaits. Quel est son coût des capitaux propres (en %) ?`),
        kind: "num", answer: re * 100, unit: "%",
        sol: F("MM II", `r<sub>E</sub> = r<sub>U</sub> + (D/E)(r<sub>U</sub> − r<sub>D</sub>) = ${pctS(ru)} + ${fmtN(de)} × (${pctS(ru)} − ${pctS(rd)}) = <b>${fmtN(re * 100)}%</b>`, ["The levered equity return equals the unlevered return plus a premium due to leverage, proportional to D/E.", "La rentabilité des actions endettées = rentabilité sans dette + une prime de levier proportionnelle à D/E."])
      };
    }
    const D = pick([200, 300, 400, 500, 600]), E = pick([400, 500, 600, 800, 1000]), re = pick([0.12, 0.14, 0.15, 0.18, 0.2]), ruu = E / (D + E) * re + D / (D + E) * rd;
    return {
      title: ["Unlevered cost of capital", "Coût du capital non endetté"],
      html: S2(`A firm has debt worth ${dm(D, 0)} with a cost of ${pctS(rd)} and equity worth ${dm(E, 0)} with a cost of ${pctS(re)}. Assuming perfect capital markets, what would its cost of equity be if it had no debt (r<sub>U</sub>, in %)?`, `Une entreprise a ${dm(D, 0)} de dette coûtant ${pctS(rd)} et ${dm(E, 0)} de capitaux propres coûtant ${pctS(re)}. En marchés parfaits, quel serait son coût des capitaux propres sans dette (r<sub>U</sub>, en %) ?`),
      kind: "num", answer: ruu * 100, unit: "%",
      sol: F("Portfolio of debt and equity", `r<sub>U</sub> = E/(E+D) × r<sub>E</sub> + D/(E+D) × r<sub>D</sub> = ${fmtN(E / (D + E))} × ${pctS(re)} + ${fmtN(D / (D + E))} × ${pctS(rd)} = <b>${fmtN(ruu * 100)}%</b>`, ["Holding all the debt and all the equity is like holding unlevered equity: its return is the weighted average.", "Détenir toute la dette et toutes les actions revient à détenir l’action non endettée : sa rentabilité est la moyenne pondérée."])
    };
  },
  homemade() {
    const U = pick([1000, 2000, 5000]), D = Math.round(U * pick([0.3, 0.4, 0.5, 0.6]) / 10) * 10, rf = pick([0.04, 0.05, 0.06]), frac = pick([0.01, 0.05, 0.1]), reverse = Math.random() < 0.5;
    const hi = Math.round(U * 1.4), lo = Math.round(U * 0.9), owe = D * (1 + rf);
    if (!reverse) return {
      title: ["Homemade leverage: replicate levered equity", "Levier « maison » : reproduire l’action endettée"],
      html: S2(`An all-equity firm is worth ${dl(U)} and will pay ${dl(hi)} or ${dl(lo)} next year. You would prefer to hold ${pctS(frac)} of the equity of the same firm if it had borrowed ${dl(D)} at the risk-free rate of ${pctS(rf)}. How much must you borrow personally to replicate this position?`, `Une entreprise sans dette vaut ${dl(U)} et versera ${dl(hi)} ou ${dl(lo)} l’an prochain. Vous préféreriez détenir ${pctS(frac)} des actions de la même entreprise si elle avait emprunté ${dl(D)} au taux sans risque de ${pctS(rf)}. Combien devez-vous emprunter personnellement pour reproduire cette position ?`),
      kind: "num", answer: frac * D, unit: "$",
      sol: F("Strategy", `Buy ${pctS(frac)} of the unlevered equity (${dl(frac * U)}) and borrow ${pctS(frac)} × ${dl(D)} = <b>${dl(frac * D)}</b> at ${pctS(rf)}`) +
        F("Payoffs", `${pctS(frac)} × (${fmt0(hi)} − ${fmtN(owe)}) = ${dl(frac * (hi - owe))} or ${pctS(frac)} × (${fmt0(lo)} − ${fmtN(owe)}) = ${dl(frac * (lo - owe))}`) +
        F("Cost", `${dl(frac * U)} − ${dl(frac * D)} = ${dl(frac * (U - D))} = ${pctS(frac)} of (V − D)`, ["Investors can use personal leverage to replicate the effect of firm leverage.", "Les investisseurs peuvent utiliser leur propre levier pour reproduire celui de l’entreprise."])
    };
    const E = U - D;
    return {
      title: ["Homemade leverage: undo the firm’s leverage", "Levier « maison » : annuler le levier de l’entreprise"],
      html: S2(`A firm has borrowed ${dl(D)} (risk-free, ${pctS(rf)}) and its equity is worth ${dl(E)}. Its assets will pay ${dl(hi)} or ${dl(lo)} next year. You want the payoffs of ${pctS(frac)} of the unlevered equity. What is the total cost of the replicating portfolio?`, `Une entreprise a emprunté ${dl(D)} (sans risque, ${pctS(rf)}) et ses actions valent ${dl(E)}. Ses actifs verseront ${dl(hi)} ou ${dl(lo)} l’an prochain. Vous voulez les flux de ${pctS(frac)} de l’action non endettée. Quel est le coût total du portefeuille de réplication ?`),
      kind: "num", answer: frac * (E + D), unit: "$",
      sol: F("Strategy", `Buy ${pctS(frac)} of the equity (${dl(frac * E)}) <b>and</b> ${pctS(frac)} of the debt (${dl(frac * D)})`) +
        F("Payoffs", `debt + equity = ${pctS(frac)} × ${fmt0(hi)} = ${dl(frac * hi)} or ${pctS(frac)} × ${fmt0(lo)} = ${dl(frac * lo)}`) +
        F("Cost", `<b>${dl(frac * (E + D))}</b>`, ["Combining the cash flows of debt and equity produces cash flows identical to unlevered equity.", "Combiner les flux de la dette et des actions donne exactement les flux de l’action non endettée."])
    };
  },
  mm1arb() {
    const hi = 1400, lo = 900, rf = 0.05, D = pick([300, 400, 500, 600]), Ev = Math.round((1000 - D) * rndf(0.97, 1.03)), Uv = Math.round(1000 * rndf(0.97, 1.03));
    const gap = Uv - (Ev + D);
    if (Math.abs(gap) < 3) return GEN.mm1arb();
    const levCheap = gap > 0;
    return {
      title: ["MM I arbitrage", "Arbitrage MM I"],
      html: S2(`Two firms have identical date-1 cash flows of ${dl(hi)} or ${dl(lo)}. Firm U is unlevered; its equity is worth ${dl(Uv)}. Firm L has borrowed ${dl(D)} at the risk-free rate of 5%; its equity is worth ${dl(Ev)}. Perfect capital markets otherwise.`, `Deux entreprises ont des flux identiques en date 1 : ${dl(hi)} ou ${dl(lo)}. U n’a pas de dette ; ses actions valent ${dl(Uv)}. L a emprunté ${dl(D)} au taux sans risque de 5 % ; ses actions valent ${dl(Ev)}. Marchés parfaits par ailleurs.`) + S2("Which arbitrage is available?", "Quel arbitrage est possible ?"),
      kind: "choice",
      choices: [["Buy L’s equity and debt, sell U’s equity", "Acheter actions et dette de L, vendre les actions de U"], ["Buy U’s equity, sell L’s equity and L’s debt", "Acheter les actions de U, vendre actions et dette de L"], ["Buy L’s equity only and sell U’s equity", "Acheter seulement les actions de L et vendre celles de U"], ["No arbitrage: MM I holds", "Pas d’arbitrage : MM I est vérifiée"]],
      answer: levCheap ? 0 : 1,
      sol: F("Values", `V<sup>L</sup> = E + D = ${fmt0(Ev)} + ${fmt0(D)} = ${dl(Ev + D)} vs V<sup>U</sup> = ${dl(Uv)}`) +
        (levCheap ? tab(["Position", "Date 0", "Strong", "Weak"], [["Buy levered equity", `−${fmt0(Ev)}`, fmtN(hi - D * 1.05), fmtN(lo - D * 1.05)], ["Buy L’s debt", `−${fmt0(D)}`, fmtN(D * 1.05), fmtN(D * 1.05)], ["Sell unlevered equity", `+${fmt0(Uv)}`, `−${fmt0(hi)}`, `−${fmt0(lo)}`], ["<b>Total</b>", `<b>+${fmt0(gap)}</b>`, "0", "0"]])
          : tab(["Position", "Date 0", "Strong", "Weak"], [["Buy unlevered equity", `−${fmt0(Uv)}`, fmt0(hi), fmt0(lo)], ["Sell levered equity", `+${fmt0(Ev)}`, `−${fmtN(hi - D * 1.05)}`, `−${fmtN(lo - D * 1.05)}`], ["Sell (borrow) L’s debt", `+${fmt0(D)}`, `−${fmtN(D * 1.05)}`, `−${fmtN(D * 1.05)}`], ["<b>Total</b>", `<b>+${fmt0(-gap)}</b>`, "0", "0"]])) +
        `<p>${T("Buying only the levered equity is not an arbitrage: its payoffs differ from U’s equity. Arbitrageurs’ trades push the two firm values together until V^L = V^U.", "Acheter seulement les actions de L n’est pas un arbitrage : leurs flux diffèrent de ceux de U. Les arbitragistes font converger les deux valeurs jusqu’à V^L = V^U.")}</p>`
    };
  },

  /* ===================== Ch. 15 ===================== */
  taxshield() {
    const ebit = pick([500, 800, 1000, 1850, 2400]), int = Math.round(ebit * rndf(0.1, 0.35) / 10) * 10, t = pick([0.21, 0.25, 0.3, 0.35, 0.4]);
    const niL = (ebit - int) * (1 - t), niU = ebit * (1 - t), its = t * int;
    const ask = pick(["ni", "total", "its"]);
    const q = { ni: ["What is net income with leverage?", "Quel est le résultat net avec dette ?", niL], total: ["What is the total amount available to all investors (debt + equity holders) with leverage?", "Quel est le montant total disponible pour tous les investisseurs (créanciers + actionnaires) avec dette ?", niL + int], its: ["By how much does leverage increase the total paid to investors?", "De combien la dette augmente-t-elle le total versé aux investisseurs ?", its] }[ask];
    return {
      title: ["Interest tax shield", "Économie d’impôt sur les intérêts"],
      html: S2(`A firm has EBIT of ${dm(ebit, 0)} and interest expense of ${dm(int, 0)}. Its corporate tax rate is ${pctS(t)}.`, `Une entreprise a un EBIT de ${dm(ebit, 0)} et des charges d’intérêts de ${dm(int, 0)}. Son taux d’impôt sur les sociétés est de ${pctS(t)}.`) + S2(q[0] + " (in $ million)", q[1] + " (en M$)"),
      kind: "num", answer: q[2], unit: "M$",
      sol: tab(["($ million)", "With leverage", "Without leverage"], [["EBIT", fmt0(ebit), fmt0(ebit)], ["Interest expense", `−${fmt0(int)}`, "0"], ["Income before tax", fmt0(ebit - int), fmt0(ebit)], [`Taxes (${pctS(t)})`, `−${fmtN((ebit - int) * t)}`, `−${fmtN(ebit * t)}`], ["Net income", fmtN(niL), fmtN(niU)], ["Total to all investors", fmtN(niL + int), fmtN(niU)]]) +
        F("Interest tax shield", `= τ<sub>c</sub> × interest = ${fmtN(t)} × ${fmt0(int)} = <b>${fmtN(its)}</b>`, ["Corporations pay taxes on their profits after interest payments are deducted, so interest reduces corporate taxes.", "Les sociétés paient l’impôt sur leur bénéfice après déduction des intérêts : les intérêts réduisent l’impôt."])
    };
  },
  pvits() {
    const int = pick([30, 50, 60, 80, 100]), n = pick([5, 8, 10]), t = pick([0.25, 0.3, 0.35, 0.39]), r = pick([0.04, 0.05, 0.06, 0.08]);
    const its = t * int, pv = its * (1 - (1 + r) ** -n) / r;
    return {
      title: ["PV of the interest tax shield (fixed schedule)", "VA de l’économie d’impôt (échéancier fixe)"],
      html: S2(`A firm plans to pay ${dm(int, 0)} in interest each year for the next ${n} years, then repay the principal. These payments are risk-free, the marginal tax rate stays at ${pctS(t)}, and the risk-free rate is ${pctS(r)}. By how much does the interest tax shield increase firm value (in $ million)?`, `Une entreprise prévoit de payer ${dm(int, 0)} d’intérêts par an pendant ${n} ans, puis de rembourser le principal. Ces paiements sont sans risque, le taux marginal d’imposition reste à ${pctS(t)} et le taux sans risque est de ${pctS(r)}. De combien l’économie d’impôt augmente-t-elle la valeur de l’entreprise (en M$) ?`),
      kind: "num", answer: pv, unit: "M$",
      sol: F("Annual tax shield", `${fmtN(t)} × ${fmt0(int)} = ${dm(its)} for ${n} years`) + F("PV (annuity)", `= ${fmtN(its)} × (1/${fmtN(r)}) × (1 − 1/${fmtN(1 + r)}<sup>${n}</sup>) = <b>${dm(pv)}</b>`, ["Same method as ALCO: $23.4 million for 8 years at 6% → $145.31 million.", "Même méthode qu’ALCO : 23,4 M$ pendant 8 ans à 6 % → 145,31 M$."])
    };
  },
  permdebt() {
    const D = pick([10, 50, 100, 200, 500]), t = pick([0.21, 0.25, 0.3, 0.35]), r = pick([0.04, 0.05, 0.06, 0.08]), VU = Math.round(D * rndf(2, 6)), ask = pick(["its", "pv", "vl"]);
    const its = t * r * D, pv = t * D;
    const q = { its: ["What is the annual interest tax shield (in $ million)?", "Quelle est l’économie d’impôt annuelle (en M$) ?", its], pv: ["What is the PV of the interest tax shield, assuming its risk is the same as the debt (in $ million)?", "Quelle est la VA de l’économie d’impôt, si son risque est celui de la dette (en M$) ?", pv], vl: [`The firm would be worth ${dm(VU, 0)} without leverage. What is its value with this debt (in $ million)?`, `L’entreprise vaudrait ${dm(VU, 0)} sans dette. Que vaut-elle avec cette dette (en M$) ?`, VU + pv] }[ask];
    return {
      title: ["Permanent debt", "Dette permanente"],
      html: S2(`A firm has ${dm(D, 0)} of permanent debt and pays interest only, at ${pctS(r)} per year. Its marginal tax rate is ${pctS(t)} for the foreseeable future.`, `Une entreprise a ${dm(D, 0)} de dette permanente et ne paie que les intérêts, à ${pctS(r)} par an. Son taux marginal d’imposition est de ${pctS(t)} pour l’avenir prévisible.`) + S2(q[0], q[1]),
      kind: "num", answer: q[2], unit: "M$",
      sol: F("Annual ITS", `τ<sub>c</sub> × r × D = ${fmtN(t)} × ${fmtN(r)} × ${fmt0(D)} = ${dm(its, 3)}`) + F("PV(ITS)", `= τ<sub>c</sub> × r × D / r = τ<sub>c</sub> × D = ${fmtN(t)} × ${fmt0(D)} = <b>${dm(pv)}</b>`, ["The interest rate cancels out: with permanent debt, PV(ITS) = τc × D.", "Le taux d’intérêt se simplifie : avec une dette permanente, VA(ITS) = τc × D."]) +
        (ask === "vl" ? F("MM I with taxes", `V<sup>L</sup> = V<sup>U</sup> + PV(ITS) = ${fmt0(VU)} + ${fmtN(pv)} = <b>${dm(VU + pv)}</b>`) : "")
    };
  },

  /* ===================== Ch. 16 ===================== */
  distress() {
    const vals = pick([[150, 135, 95, 80], [160, 120, 90, 70], [200, 150, 100, 60], [140, 110, 90, 75]]), F0 = pick([100, 90, 110]), loss = pick([0.2, 0.25, 0.3]), rf = pick([0.04, 0.05, 0.06]);
    const dPay = vals.map(v => v >= F0 ? F0 : v * (1 - loss)), ePay = vals.map(v => Math.max(v - F0, 0));
    const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
    const VU = avg(vals) / (1 + rf), Dv = avg(dPay) / (1 + rf), Ev = avg(ePay) / (1 + rf), VL = Dv + Ev, ask = pick(["D", "E", "VL", "FDC"]);
    const q = { D: ["What is the initial value of the debt?", "Quelle est la valeur initiale de la dette ?", Dv], E: ["What is the initial value of the levered equity?", "Quelle est la valeur initiale des capitaux propres ?", Ev], VL: ["What is the total value of the levered firm?", "Quelle est la valeur totale de l’entreprise endettée ?", VL], FDC: ["What is the present value of financial distress costs?", "Quelle est la valeur actuelle des coûts de détresse financière ?", VU - VL] }[ask];
    return {
      title: ["Firm value when financial distress is costly", "Valeur de l’entreprise quand la détresse coûte"],
      html: S2(`Next year the firm will be worth ${vals.map(v => dl(v) + "m").join(", ")}, all equally likely; the risk is diversifiable and the risk-free rate is ${pctS(rf)}. It has zero-coupon debt with a face value of ${dm(F0, 0)} due next year. In default, ${pctS(loss)} of the asset value is lost to bankruptcy costs. No taxes.`, `L’an prochain l’entreprise vaudra ${vals.map(v => dl(v) + "m").join(", ")}, chaque cas étant équiprobable ; le risque est diversifiable et le taux sans risque est de ${pctS(rf)}. Elle a une dette zéro-coupon de nominal ${dm(F0, 0)} à échéance l’an prochain. En cas de défaut, ${pctS(loss)} de la valeur des actifs part en coûts de faillite. Pas d’impôts.`) + S2(q[0] + " (in $ million)", q[1] + " (en M$)"),
      kind: "num", answer: q[2], unit: "M$",
      sol: tab(["Asset value", ...vals.map(fmt0)], [["Debt payoff", ...dPay.map(x => fmtN(x))], ["Equity payoff", ...ePay.map(x => fmtN(x))]]) +
        F("Unlevered", `V<sup>U</sup> = ${fmtN(avg(vals))} / ${fmtN(1 + rf)} = ${dm(VU)}`) + F("Debt", `D = ${fmtN(avg(dPay))} / ${fmtN(1 + rf)} = ${dm(Dv)}`) + F("Equity", `E = ${fmtN(avg(ePay))} / ${fmtN(1 + rf)} = ${dm(Ev)}`) +
        F("Levered firm", `V<sup>L</sup> = D + E = <b>${dm(VL)}</b> → PV(distress costs) = V<sup>U</sup> − V<sup>L</sup> = <b>${dm(VU - VL)}</b>`, ["Bankruptcy costs are borne by debt holders in default, but equity holders pay them up front through a lower price for the debt.", "Les coûts de faillite tombent sur les créanciers en cas de défaut, mais les actionnaires les paient d’avance via un prix plus bas de la dette."])
    };
  },
  riskshift() {
    const F0 = pick([1000, 2000, 5000]), A0 = Math.round(F0 * pick([0.8, 0.85, 0.9])), p = pick([0.3, 0.4, 0.5]), Vh = Math.round(F0 * pick([1.2, 1.3, 1.5])), Vl = Math.round(F0 * pick([0.2, 0.3]));
    const EV = p * Vh + (1 - p) * Vl, eqNew = p * (Vh - F0), ask = pick(["eq", "loss"]);
    return {
      title: ["Excessive risk-taking (asset substitution)", "Prise de risque excessive"],
      html: S2(`A firm in financial distress has a loan of $${fmt0(F0)}k due at the end of the year. With its current strategy its assets will be worth only $${fmt0(A0)}k, so it will default. A new strategy needs no investment: with probability ${pctS(p)} assets rise to $${fmt0(Vh)}k, otherwise they fall to $${fmt0(Vl)}k.`, `Une entreprise en détresse doit rembourser ${fmt0(F0)} k$ en fin d’année. Avec sa stratégie actuelle, ses actifs ne vaudront que ${fmt0(A0)} k$ : elle fera défaut. Une nouvelle stratégie ne demande aucun investissement : avec une probabilité de ${pctS(p)} les actifs montent à ${fmt0(Vh)} k$, sinon ils tombent à ${fmt0(Vl)} k$.`) +
        S2(ask === "eq" ? "What is the equity holders’ expected payoff under the new strategy (in $ thousand)?" : "By how much does the new strategy change the expected value of the firm’s assets (in $ thousand, negative if it falls)?", ask === "eq" ? "Quel est le gain espéré des actionnaires avec la nouvelle stratégie (en k$) ?" : "De combien la nouvelle stratégie change-t-elle la valeur espérée des actifs (en k$, négatif si elle baisse) ?"),
      kind: "num", answer: ask === "eq" ? eqNew : EV - A0, unit: "k$",
      sol: F("Expected asset value", `${fmtN(p)} × ${fmt0(Vh)} + ${fmtN(1 - p)} × ${fmt0(Vl)} = ${fmt0(EV)} vs ${fmt0(A0)} → change = <b>${fmt0(EV - A0)}</b>`) +
        F("Equity payoff", `old strategy: 0 for sure · new: ${fmtN(p)} × (${fmt0(Vh)} − ${fmt0(F0)}) = <b>${fmt0(eqNew)}</b>`) +
        `<p>${T("Facing financial distress, shareholders have an incentive to invest in negative-NPV projects that are risky: they keep the upside, debt holders bear the downside. Anticipating this, debt holders pay less for the debt initially.", "En détresse financière, les actionnaires ont intérêt à investir dans des projets risqués à VAN négative : ils gardent le gain, les créanciers supportent la perte. Les créanciers l’anticipent et paient la dette moins cher au départ.")}</p>`
    };
  },
  overhang() {
    const F0 = pick([1000, 1200, 2000]), A = Math.round(F0 * pick([0.8, 0.9])), I = Math.round(F0 * pick([0.1, 0.15])), X = Math.round(I * pick([1.3, 1.5, 1.8, 2.5, 4]));
    const eqWith = Math.max(A + X - F0, 0), invest = eqWith > I;
    return {
      title: ["Debt overhang and underinvestment", "Surendettement et sous-investissement"],
      html: S2(`A firm has debt with a face value of ${dl(F0)} due in one year; its assets will be worth ${dl(A)}. It can invest ${dl(I)} today in a project paying ${dl(X)} in one year (assume the required return is low enough for a positive NPV). The only way to fund it is for existing equity holders to contribute the ${dl(I)}. Ignore discounting for the decision.`, `Une entreprise a une dette de nominal ${dl(F0)} à rembourser dans un an ; ses actifs vaudront ${dl(A)}. Elle peut investir ${dl(I)} aujourd’hui dans un projet qui rapporte ${dl(X)} dans un an (VAN positive). Le seul moyen de le financer est que les actionnaires actuels apportent les ${dl(I)}. Ignorez l’actualisation pour la décision.`) +
        S2("Will the equity holders fund the project?", "Les actionnaires vont-ils financer le projet ?"),
      kind: "choice",
      choices: [["Yes: their payoff rises by more than what they put in", "Oui : leur gain augmente de plus que leur apport"], ["No: most of the project’s value goes to the debt holders", "Non : l’essentiel de la valeur du projet va aux créanciers"], ["No: the project has a negative NPV", "Non : le projet a une VAN négative"]],
      answer: invest ? 0 : 1,
      sol: F("Without project", `equity gets max(${fmt0(A)} − ${fmt0(F0)}, 0) = 0`) + F("With project", `equity gets max(${fmt0(A)} + ${fmt0(X)} − ${fmt0(F0)}, 0) = ${dl(eqWith)} for an investment of ${dl(I)}`) +
        `<p>${T(invest ? "Here the equity holders recover more than their investment, so they invest." : "Equity holders would not make the investment even though NPV > 0: the value of the project accrues to the debt holders. This is the debt overhang (underinvestment) problem.", invest ? "Ici les actionnaires récupèrent plus que leur apport : ils investissent." : "Les actionnaires n’investissent pas alors que la VAN > 0 : la valeur du projet va aux créanciers. C’est le problème de surendettement (sous-investissement).")}</p>`
    };
  },
  tradeoff() {
    /* PV(FDC) convexe : fdc(i) = c × (i − 1)², c choisi pour placer l’optimum au palier k */
    const t = pick([0.15, 0.2, 0.25]), step = pick([10, 20]), levels = [0, 1, 2, 3, 4, 5].map(k => k * step), m = t * step, k = pick([1, 2, 3, 4]);
    const c = k === 1 ? 1.3 * m : m / (2 * k - 2);
    const its = levels.map(d => t * d), fdc = levels.map((_, i) => rnd2(c * Math.max(0, i - 1) ** 2)), net = levels.map((_, i) => its[i] - fdc[i]);
    const best = net.indexOf(Math.max(...net));
    return {
      title: ["Trade-off theory: optimal debt", "Théorie du compromis : dette optimale"],
      html: S2(`A firm is considering adding leverage. Its managers estimate the following (in $ million):`, `Une entreprise envisage de s’endetter. Ses dirigeants estiment (en M$) :`) + tab(["Debt", ...levels.map(fmt0)], [["PV(interest tax shield)", ...its.map(x => fmtN(x))], ["PV(financial distress costs)", ...fdc.map(x => fmtN(x))]]) + S2("Which debt level maximizes the value of the firm?", "Quel niveau de dette maximise la valeur de l’entreprise ?"),
      kind: "choice", choices: levels.map(d => [dm(d, 0), dm(d, 0)]), answer: best,
      sol: F("Trade-off", "V<sup>L</sup> = V<sup>U</sup> + PV(ITS) − PV(FDC)") + tab(["Debt", ...levels.map(fmt0)], [["PV(ITS) − PV(FDC)", ...net.map((x, i) => i === best ? `<b>${fmtN(x)}</b>` : fmtN(x))]]) +
        `<p>${T(`The optimal debt is ${dm(levels[best], 0)}: it gives the largest net benefit of leverage. Beyond it, the extra distress costs exceed the extra tax savings.`, `La dette optimale est ${dm(levels[best], 0)} : c’est là que le bénéfice net du levier est maximal. Au-delà, les coûts de détresse supplémentaires dépassent les économies d’impôt supplémentaires.`)}</p>`
    };
  },
  perks() {
    const sell = pick([0.2, 0.3, 0.4, 0.5]), cost = pick([100000, 500000, 1000000, 2000000]), ask = pick(["own", "others"]);
    return {
      title: ["Agency cost of equity: perks", "Coût d’agence des fonds propres : avantages en nature"],
      html: S2(`An owner-manager can finance an expansion either with debt (keeping 100% of the firm) or by selling ${pctS(sell)} of the firm to new shareholders. After the equity issue, he buys a corporate jet worth $${fmt0(cost)} that adds nothing to firm value.`, `Un dirigeant-propriétaire peut financer une expansion par dette (il garde 100 % de l’entreprise) ou en vendant ${pctS(sell)} de l’entreprise à de nouveaux actionnaires. Après l’émission, il achète un jet de $${fmt0(cost)} qui n’ajoute aucune valeur.`) +
        S2(ask === "own" ? "How much of the cost of the jet does he bear personally?" : "How much of the cost of the jet is paid by the new shareholders?", ask === "own" ? "Quelle part du coût du jet supporte-t-il personnellement ?" : "Quelle part du coût du jet est payée par les nouveaux actionnaires ?"),
      kind: "num", answer: ask === "own" ? (1 - sell) * cost : sell * cost, unit: "$",
      sol: F("Owner", `${pctS(1 - sell)} × ${fmt0(cost)} = ${dl((1 - sell) * cost)}`) + F("New shareholders", `${pctS(sell)} × ${fmt0(cost)} = ${dl(sell * cost)}`) +
        `<p>${T("With leverage, the owner retains 100% ownership and bears the full cost of any perks. By issuing equity, the firm incurs agency costs of reduced effort and excessive spending on perks; if securities are fairly priced, the original owner pays these costs.", "Avec de la dette, le propriétaire garde 100 % et supporte tout le coût des avantages. En émettant des actions, l’entreprise subit des coûts d’agence (moins d’effort, dépenses excessives) ; si les titres sont bien évalués, c’est le propriétaire initial qui les paie.")}</p>`
    };
  },

  /* ===================== Ch. 17 ===================== */
  cumex() {
    const sh = pick([10, 20, 50]), cash = pick([20, 40, 50, 100]), fcf = pick([40, 48, 60, 90]), r = pick([0.08, 0.1, 0.12]), ask = pick(["cum", "ex"]);
    const d0 = cash / sh, d1 = fcf / sh, pex = d1 / r, pcum = d0 + pex;
    return {
      title: ["Cum-dividend and ex-dividend prices", "Prix cum-dividende et ex-dividende"],
      html: S2(`An all-equity firm has ${fmt0(sh)} million shares outstanding and ${dm(cash, 0)} of excess cash, which it will pay out as a dividend now. It expects free cash flows of ${dm(fcf, 0)} per year forever, all paid as dividends. Its equity cost of capital is ${pctS(r)}. Perfect capital markets.`, `Une entreprise sans dette a ${fmt0(sh)} millions d’actions et ${dm(cash, 0)} de trésorerie excédentaire, versée maintenant en dividende. Elle prévoit des free cash flows de ${dm(fcf, 0)} par an à perpétuité, entièrement distribués. Coût des capitaux propres : ${pctS(r)}. Marchés parfaits.`) +
        S2(ask === "cum" ? "What is the cum-dividend share price?" : "What is the share price on the ex-dividend date?", ask === "cum" ? "Quel est le prix cum-dividende de l’action ?" : "Quel est le prix de l’action à la date ex-dividende ?"),
      kind: "num", answer: ask === "cum" ? pcum : pex, unit: "$",
      sol: F("Dividend now", `${dm(cash, 0)} / ${fmt0(sh)}m = ${dl(d0)}`) + F("Future dividends", `${dm(fcf, 0)} / ${fmt0(sh)}m = ${dl(d1)} per year`) +
        F("P<sub>cum</sub>", `= current dividend + PV(future dividends) = ${fmtN(d0)} + ${fmtN(d1)}/${fmtN(r)} = <b>${dl(pcum)}</b>`) + F("P<sub>ex</sub>", `= PV(future dividends) = <b>${dl(pex)}</b>`, ["In a perfect capital market, the stock price falls by the amount of the dividend on the ex-dividend date.", "En marché parfait, le prix baisse du montant du dividende à la date ex-dividende."])
    };
  },
  buyback() {
    const sh = pick([10, 20, 25]), cash = pick([20, 30, 50]), fcf = pick([40, 48, 60]), r = pick([0.1, 0.12]), V = cash + fcf / r, P = V / sh;
    const nRep = cash / P, n2 = sh - nRep, div2 = fcf / n2, ask = pick(["n", "div", "price"]);
    const q = { n: ["How many shares (in millions) will it repurchase?", "Combien d’actions (en millions) va-t-elle racheter ?", nRep, "m"], div: ["What will the future dividend per share be after the repurchase?", "Quel sera le dividende futur par action après le rachat ?", div2, "$"], price: ["What is the share price after the repurchase?", "Quel est le prix de l’action après le rachat ?", P, "$"] }[ask];
    return {
      title: ["Share repurchase instead of a dividend", "Rachat d’actions au lieu d’un dividende"],
      html: S2(`An all-equity firm has ${fmt0(sh)} million shares, ${dm(cash, 0)} of excess cash and expects free cash flows of ${dm(fcf, 0)} per year forever. Its cost of equity is ${pctS(r)}. Instead of paying a dividend this year, it uses the ${dm(cash, 0)} to repurchase shares on the open market. Perfect capital markets.`, `Une entreprise sans dette a ${fmt0(sh)} millions d’actions, ${dm(cash, 0)} de trésorerie excédentaire et prévoit ${dm(fcf, 0)} de free cash flow par an à perpétuité. Coût des capitaux propres : ${pctS(r)}. Au lieu de verser un dividende cette année, elle utilise les ${dm(cash, 0)} pour racheter des actions sur le marché. Marchés parfaits.`) + S2(q[0], q[1]),
      kind: "num", answer: q[2], unit: q[3],
      sol: F("Initial price", `(${fmt0(cash)} + ${fmt0(fcf)}/${fmtN(r)}) / ${fmt0(sh)} = ${dl(P)}`) + F("Shares repurchased", `${fmt0(cash)} / ${fmtN(P)} = ${fmtN(nRep, 3)} million → ${fmtN(n2, 3)} million left`) +
        F("Future dividend", `${fmt0(fcf)} / ${fmtN(n2, 3)} = ${dl(div2)}`) + F("Price after", `${fmtN(div2)} / ${fmtN(r)} = <b>${dl(div2 / r)}</b>`, ["In perfect capital markets, an open market repurchase has no effect on the stock price; it equals the cum-dividend price.", "En marché parfait, un rachat sur le marché n’a aucun effet sur le prix ; il est égal au prix cum-dividende."])
    };
  },
  bigdiv() {
    const sh = 10, cash = 20, fcf = 48, r = 0.12, P = 42, extra = pick([8, 18, 28, 38]), nNew = extra / P, n2 = sh + nNew, d = fcf / n2, d0 = (cash + extra) / sh;
    const ask = pick(["n", "div"]);
    return {
      title: ["High dividend financed by an equity issue", "Dividende élevé financé par émission d’actions"],
      html: S2(`Genron has 10 million shares at $42, $20 million of excess cash and free cash flows of $48 million per year forever (cost of equity 12%). It wants to pay a dividend of ${dl(d0)} per share now, so it needs an extra ${dm(extra, 0)} and raises it by selling new shares at $42. Perfect capital markets.`, `Genron a 10 millions d’actions à 42 $, 20 M$ de trésorerie excédentaire et 48 M$ de free cash flow par an à perpétuité (coût des capitaux propres 12 %). Elle veut verser ${dl(d0)} par action maintenant : il lui faut ${dm(extra, 0)} de plus, levés en vendant de nouvelles actions à 42 $. Marchés parfaits.`) +
        S2(ask === "n" ? "How many new shares (in millions) must Genron issue?" : "What will the future dividend per share be?", ask === "n" ? "Combien de nouvelles actions (en millions) Genron doit-elle émettre ?" : "Quel sera le dividende futur par action ?"),
      kind: "num", answer: ask === "n" ? nNew : d, unit: ask === "n" ? "m" : "$",
      sol: F("New shares", `${fmt0(extra)} / 42 = ${fmtN(nNew, 3)} million → ${fmtN(n2, 3)} million shares`) + F("Future dividend", `48 / ${fmtN(n2, 3)} = <b>${dl(d)}</b>`) +
        F("Cum-dividend price", `${fmtN(d0)} + ${fmtN(d)}/0.12 = ${dl(d0 + d / r)}`, ["Again, the share value is unchanged: there is a trade-off between current and future dividends.", "Là encore, la valeur de l’action est inchangée : arbitrage entre dividendes actuels et futurs."])
    };
  },
  retaincash() {
    const C = pick([10, 20, 50]), rf = pick([0.04, 0.05, 0.06]), t = pick([0.2, 0.25, 0.3, 0.35]), ask = pick(["div", "loss"]);
    const divR = C * (1 + rf * (1 - t)), divN = C * (1 + rf);
    return {
      title: ["Taxes and cash retention", "Impôt et conservation de la trésorerie"],
      html: S2(`A firm has ${dm(C, 0)} of excess cash and a marginal tax rate of ${pctS(t)}. It can invest the cash in one-year Treasury bills paying ${pctS(rf)} and pay a dividend next year, or pay a dividend now to a tax-exempt shareholder (an endowment) who invests in T-bills itself.`, `Une entreprise a ${dm(C, 0)} de trésorerie excédentaire et un taux marginal d’imposition de ${pctS(t)}. Elle peut placer ce cash en bons du Trésor à un an à ${pctS(rf)} et verser un dividende l’an prochain, ou verser le dividende maintenant à un actionnaire exonéré d’impôt (une fondation) qui place lui-même en bons du Trésor.`) +
        S2(ask === "div" ? "If the firm retains the cash, what dividend can it pay next year (in $ million)?" : "How much does the endowment lose next year (in $ million) if the firm retains the cash?", ask === "div" ? "Si l’entreprise garde le cash, quel dividende peut-elle verser l’an prochain (en M$) ?" : "Combien la fondation perd-elle l’an prochain (en M$) si l’entreprise garde le cash ?"),
      kind: "num", answer: ask === "div" ? divR : divN - divR, unit: "M$",
      sol: F("After-tax return", `${pctS(rf)} × (1 − ${fmtN(t)}) = ${fmtN(rf * (1 - t) * 100, 2)}%`) + F("Retain", `${fmt0(C)} × ${fmtN(1 + rf * (1 - t), 4)} = <b>${dm(divR, 3)}</b>`) + F("Pay now", `${fmt0(C)} × ${fmtN(1 + rf)} = ${dm(divN, 3)} → loss = <b>${dm(divN - divR, 3)}</b>`) +
        `<p>${T("Corporate taxes make it costly for a firm to retain excess cash: cash is equivalent to negative leverage, so the tax advantage of leverage implies a tax disadvantage to holding cash.", "L’impôt sur les sociétés rend coûteux le fait de garder du cash : le cash est un levier négatif, donc l’avantage fiscal de la dette implique un désavantage fiscal à détenir du cash.")}</p>`
    };
  },
  divdates() {
    const set = pick([
      { d: "Monday 3 March", e: "Thursday 6 March", r: "Friday 7 March", p: "Monday 31 March", buy: "Wednesday 5 March", ok: true },
      { d: "Monday 3 March", e: "Thursday 6 March", r: "Friday 7 March", p: "Monday 31 March", buy: "Thursday 6 March", ok: false },
      { d: "31 January", e: "7 February", r: "9 February", p: "9 March", buy: "8 February", ok: false },
      { d: "31 January", e: "7 February", r: "9 February", p: "9 March", buy: "6 February", ok: true }
    ]);
    return {
      title: ["Dividend payment procedure", "Procédure de versement du dividende"],
      html: S2(`Declaration date: ${set.d}. Ex-dividend date: ${set.e}. Record date: ${set.r}. Payment date: ${set.p}. You buy the stock on ${set.buy}. Will you receive this dividend?`, `Date de déclaration : ${set.d}. Date ex-dividende : ${set.e}. Date d’enregistrement : ${set.r}. Date de paiement : ${set.p}. Vous achetez l’action le ${set.buy}. Recevrez-vous ce dividende ?`),
      kind: "choice", choices: [["Yes", "Oui"], ["No", "Non"]], answer: set.ok ? 0 : 1,
      sol: `<p>${T("Ex-dividend date: a date on or after which anyone buying the stock will not be eligible for the dividend. Before it, the stock trades cum-dividend.", "Date ex-dividende : à partir de cette date (incluse), un acheteur de l’action n’a plus droit au dividende. Avant, l’action cote cum-dividende.")}</p><p><b>${set.ok ? "Yes: you bought before the ex-dividend date (cum-dividend)." : "No: you bought on or after the ex-dividend date."}</b></p>`
    };
  },

  /* ===================== Ch. 23 ===================== */
  postmoney() {
    const F0 = pick([1, 2, 3, 4, 5]), A = pick([0.25, 0.5, 0.75, 1]), p = pick([0.5, 1, 1.5, 2, 2.5, 4]), N = pick([1, 1.5, 2, 3, 4]), I = p * N;
    const tot = F0 + A + N, post = p * tot, pre = p * (F0 + A), stake = F0 / tot, ask = pick(["post", "pre", "stake"]);
    const q = { post: ["What is the post-money valuation (in $ million)?", "Quelle est la valorisation post-money (en M$) ?", post, "M$"], pre: ["What is the pre-money valuation (in $ million)?", "Quelle est la valorisation pré-money (en M$) ?", pre, "M$"], stake: ["What percentage of the firm will you own after the round?", "Quel pourcentage de l’entreprise détiendrez-vous après le tour ?", stake * 100, "%"] }[ask];
    return {
      title: ["Pre-money, post-money and dilution", "Pré-money, post-money et dilution"],
      html: S2(`You founded your firm and own ${fmtN(F0, nd(F0))} million shares. Since then, you sold ${fmtN(A, nd(A))} million shares to angel investors. A venture capitalist now invests ${dm(I)} and receives ${fmtN(N, nd(N))} million newly issued shares.`, `Vous avez fondé votre entreprise et détenez ${fmtN(F0, nd(F0))} millions d’actions. Depuis, vous avez vendu ${fmtN(A, nd(A))} million(s) d’actions à des business angels. Un capital-risqueur investit maintenant ${dm(I)} et reçoit ${fmtN(N, nd(N))} millions d’actions nouvelles.`) + S2(q[0], q[1]),
      kind: "num", answer: q[2], unit: q[3],
      sol: F("Price of the round", `${fmtN(I)} / ${fmtN(N)} = ${dl(p)} per share`) + F("Shares after the round", `${fmtN(F0)} + ${fmtN(A)} + ${fmtN(N)} = ${fmtN(tot)} million`) +
        F("Post-money", `${fmtN(tot)} × ${fmtN(p)} = <b>${dm(post)}</b>`, ["Value of the whole firm (old plus new shares) at the price in the funding round.", "Valeur de toute l’entreprise (anciennes et nouvelles actions) au prix du tour."]) +
        F("Pre-money", `${fmtN(F0 + A)} × ${fmtN(p)} = <b>${dm(pre)}</b> = post-money − fund raised`) + F("Your stake", `${fmtN(F0)} / ${fmtN(tot)} = <b>${pctS(stake, 2)}</b>`, ["What you paid to found the firm does not matter: all shares are valued at the round price.", "Ce que vous avez payé à la création ne compte pas : toutes les actions sont valorisées au prix du tour."])
    };
  },
  vcround() {
    const s = pick([0.2, 0.25, 0.3, 0.4]), I = pick([2, 3, 5, 8, 10, 12]), S = pick([2, 4, 5, 8, 10]);
    const post = I / s, pre = post - I, price = pre / S, N = I / price, ask = pick(["pre", "price", "new"]);
    const q = { pre: ["What is the pre-money valuation (in $ million)?", "Quelle est la valorisation pré-money (en M$) ?", pre, "M$"], price: ["What is the price per share of the round?", "Quel est le prix par action du tour ?", price, "$"], new: ["How many new shares (in millions) must the firm issue to the VC?", "Combien d’actions nouvelles (en millions) l’entreprise doit-elle émettre pour le VC ?", N, "m"] }[ask];
    return {
      title: ["Pricing a venture capital round", "Fixer le prix d’un tour de capital-risque"],
      html: S2(`A start-up has ${fmt0(S)} million shares outstanding. A venture capitalist offers to invest ${dm(I, 0)} in exchange for ${pctS(s)} of the firm after the round (post-money).`, `Une start-up a ${fmt0(S)} millions d’actions. Un capital-risqueur propose d’investir ${dm(I, 0)} contre ${pctS(s)} de l’entreprise après le tour (post-money).`) + S2(q[0], q[1]),
      kind: "num", answer: q[2], unit: q[3],
      sol: F("Post-money", `${fmtN(I, 0)} / ${fmtN(s)} = ${dm(post)}`, ["The VC pays the amount invested for its share of the post-money value.", "Le VC paie le montant investi pour sa part de la valeur post-money."]) + F("Pre-money", `post − fund raised = ${fmtN(post)} − ${fmtN(I, 0)} = <b>${dm(pre)}</b>`) +
        F("Price per share", `pre-money / existing shares = ${fmtN(pre)} / ${fmt0(S)} = <b>${dl(price)}</b>`) + F("New shares", `${fmtN(I, 0)} / ${fmtN(price)} = <b>${fmtN(N, 3)} million</b>`, ["Check: N / (S + N) = the VC’s stake.", "Vérification : N / (S + N) = la part du VC."])
    };
  },
  auctionipo() {
    const d = pick([0.25, 0.5]), p0 = pick([10, 12, 15, 20, 25]), prices = [0, 1, 2, 3, 4].map(i => p0 - i * d), bids = prices.map(() => rint(4, 14) * 25000);
    const cum = []; bids.reduce((a, b, i) => (cum[i] = a + b), 0);
    const k = rint(1, 3), Q = cum[k - 1] + 25000 * rint(1, (cum[k] - cum[k - 1]) / 25000), price = prices[k], ask = pick(["price", "price", "proceeds"]);
    return {
      title: ["Auction IPO: clearing price", "IPO par enchères : prix d’équilibre"],
      html: S2(`A firm is selling ${fmt0(Q)} shares in an auction IPO. At the end of the bidding period, the investment bank has received the following bids:`, `Une entreprise vend ${fmt0(Q)} actions par une IPO aux enchères. À la fin de la période d’enchères, la banque a reçu les offres suivantes :`) +
        tab(["Price ($)", "Number of shares bid"], prices.map((p, i) => [fmtN(p), fmt0(bids[i])])) +
        S2(ask === "price" ? "What will the offer price be?" : "How much will the firm raise before fees (in $ million)?", ask === "price" ? "Quel sera le prix d’offre ?" : "Combien l’entreprise lèvera-t-elle avant frais (en M$) ?"),
      kind: "num", answer: ask === "price" ? price : Q * price / 1e6, unit: ask === "price" ? "$" : "M$",
      sol: tab(["Price ($)", "Cumulative demand"], prices.map((p, i) => [fmtN(p), (i === k ? "<b>" : "") + fmt0(cum[i]) + (i === k ? "</b>" : "")])) +
        F("Offer price", `highest price with cumulative demand ≥ ${fmt0(Q)} → <b>${dl(price)}</b>`, ["The underwriter takes bids from investors and then sets the price that clears the market; all winning bidders pay the same price.", "Le souscripteur recueille les offres puis fixe le prix qui équilibre le marché ; tous les gagnants paient le même prix."]) +
        F("Proceeds", `${fmt0(Q)} × ${fmtN(price)} = <b>${dm(Q * price / 1e6, 3)}</b>`)
    };
  },
  ipoproceeds() {
    const Np = pick([2, 3, 4, 5, 8, 10]), Ns = pick([0, 0, 1, 2]), P = pick([10, 12, 12.5, 15, 18, 20, 25]), s = pick([0.06, 0.065, 0.07]), r1 = pick([0.08, 0.12, 0.183, 0.25]), close = P * (1 + r1);
    const firm = Np * P * (1 - s), fee = (Np + Ns) * P * s, left = (Np + Ns) * (close - P), ask = pick(["firm", "fee", "left"]);
    const q = { firm: ["How much does the company itself receive (in $ million)?", "Combien l’entreprise elle-même reçoit-elle (en M$) ?", firm], fee: ["What is the underwriters’ total spread on the deal (in $ million)?", "Quelle est la commission totale des souscripteurs sur l’opération (en M$) ?", fee], left: ["The stock closes at " + dl(rnd2(close)) + " on its first day. How much money was “left on the table” by the sellers (in $ million)?", "L’action clôture à " + dl(rnd2(close)) + " le premier jour. Combien d’argent les vendeurs ont-ils « laissé sur la table » (en M$) ?", (Np + Ns) * (rnd2(close) - P)] }[ask];
    return {
      title: ["IPO proceeds, spread and underpricing", "IPO : produit, commission et sous-évaluation"],
      html: S2(`In a firm commitment IPO, a company sells ${fmt0(Np)} million new (primary) shares${Ns ? ` and its founders sell ${fmt0(Ns)} million existing (secondary) shares` : ""} at an offer price of ${dl(P)}. The underwriting spread is ${pctS(s)} of the issue price.`, `Dans une IPO en prise ferme, une entreprise vend ${fmt0(Np)} millions d’actions nouvelles (primaires)${Ns ? ` et ses fondateurs ${fmt0(Ns)} million(s) d’actions existantes (secondaires)` : ""} au prix d’offre de ${dl(P)}. La commission de garantie est de ${pctS(s)} du prix d’émission.`) + S2(q[0], q[1]),
      kind: "num", answer: q[2], unit: "M$",
      sol: F("Price paid by the underwriters", `${fmtN(P)} × (1 − ${fmtN(s, 3)}) = ${dl(P * (1 - s))} per share`) +
        F("To the company", `${fmt0(Np)}m primary shares × ${fmtN(P * (1 - s), 3)} = <b>${dm(firm, 3)}</b>`, ["Secondary shares are sold by existing shareholders: no funds flow to the company.", "Les actions secondaires sont vendues par les actionnaires existants : aucun fonds ne va à l’entreprise."]) +
        F("Underwriters’ spread", `${fmt0(Np + Ns)}m × ${fmtN(P)} × ${fmtN(s, 3)} = <b>${dm(fee, 3)}</b>`) +
        (ask === "left" ? F(`Money left on the table ${OFF}`, `${fmt0(Np + Ns)}m × (${fmtN(rnd2(close))} − ${fmtN(P)}) = <b>${dm(q[2], 3)}</b>`, ["The cost of underpricing is borne by the pre-IPO shareholders who sell.", "Le coût de la sous-évaluation est supporté par les actionnaires d’avant l’IPO qui vendent."]) : "")
    };
  },
  vcfees() {
    const C = pick([100, 200, 250, 400, 500, 1000]), T = 10, m = pick([1.5, 2, 2.5, 3]), R = C * m, mf = 0.02, cr = 0.2;
    const fees = mf * C * T, carry = cr * (R - C), ask = pick(["total", "carry", "fees"]);
    const q = { total: ["How much do the general partners earn in total (in $ million)?", "Combien les commandités gagnent-ils au total (en M$) ?", fees + carry], carry: ["What is the carried interest (in $ million)?", "Quel est le carried interest (en M$) ?", carry], fees: ["What are the total management fees over the life of the fund (in $ million)?", "Quel est le total des frais de gestion sur la vie du fonds (en M$) ?", fees] }[ask];
    return {
      title: ["Venture capital fees: “20%–2%”", "Les frais d’un fonds de VC : « 20 % – 2 % »"],
      html: S2(`A venture capital fund has ${dm(C, 0)} of committed capital and a ${T}-year life. Its general partners charge an annual management fee of 2% of committed capital and a carried interest of 20% of profits. The fund’s investments return ${dm(R, 0)} in total (before carried interest). Ignore hurdles and the time value of money.`, `Un fonds de capital-risque a ${dm(C, 0)} de capital engagé et une durée de ${T} ans. Ses commandités prennent 2 % par an du capital engagé en frais de gestion et 20 % des profits en carried interest. Les investissements du fonds rendent ${dm(R, 0)} au total (avant carried interest). On ignore les hurdles et l’actualisation.`) + S2(q[0], q[1]),
      kind: "num", answer: q[2], unit: "M$",
      sol: F("Management fees", `2% × ${fmt0(C)} × ${T} years = <b>${dm(fees, 0)}</b>`) + F("Profit", `${fmt0(R)} − ${fmt0(C)} = ${dm(R - C, 0)}`) + F("Carried interest", `20% × ${fmt0(R - C)} = <b>${dm(carry, 0)}</b>`) +
        F("Total to the general partners", `<b>${dm(fees + carry, 0)}</b>`, ["Simplified (off-slides): in practice fees reduce the capital invested and carry is computed after returning the committed capital.", "Simplifié (hors slides) : en pratique les frais réduisent le capital investi et le carry se calcule après remboursement du capital engagé."])
    };
  },

  /* ===================== Ch. 24 ===================== */
  bondraise() {
    const n = pick([50, 100, 200, 250, 500]), px = pick([0.97, 0.98, 0.985, 0.99, 1]), f = pick([0.005, 0.01, 0.015, 0.02]);
    const gross = n * 1000 * px / 1000, raised = gross * (1 - f);
    return {
      title: ["Face value vs money raised", "Nominal et argent réellement levé"],
      html: S2(`A firm issues ${fmt0(n)},000 bonds with a face value of $1,000 each, at ${fmtN(px * 100, 1)}% of par. Underwriting fees are ${pctS(f)} of the issue price.`, `Une entreprise émet ${fmt0(n)} 000 obligations de 1 000 $ de nominal, à ${fmtN(px * 100, 1)} % du pair. Les frais de placement sont de ${pctS(f)} du prix d’émission.`) +
        S2("How much money does the firm actually raise (in $ million)?", "Combien d’argent l’entreprise lève-t-elle réellement (en M$) ?"),
      kind: "num", answer: raised, unit: "M$",
      sol: F("Total face value", `${fmt0(n)},000 × $1,000 = ${dm(n, 0)}`) + F("Issue price", `${fmtN(px * 100, 1)}% × ${fmt0(n)} = ${dm(gross, 3)}`) +
        F("Money raised", `${fmtN(gross, 3)} × (1 − ${fmtN(f, 3)}) = <b>${dm(raised, 3)}</b>`, ["The face value does not always correspond to the actual money raised because of underwriting fees and/or if the bond is issued at a discount.", "Le nominal ne correspond pas toujours à l’argent levé, à cause des frais et/ou d’une émission avec décote."])
    };
  },
  callrefi() {
    const F0 = pick([200, 300, 500, 600, 1000]), c = pick([0.07, 0.075, 0.08, 0.085, 0.09, 0.1]), cp = pick([1, 1.02, 1.03, 1.05]), ask = pick(["decide", "saving", "premium"]);
    const y = rnd2(ask === "decide" ? c + pick([-0.03, -0.02, -0.015, 0.01, 0.015, 0.02]) : c - pick([0.01, 0.015, 0.02, 0.025, 0.03]), 4);
    const call = y < c, saving = F0 * (c - y), prem = F0 * (cp - 1);
    const base = S2(`A firm has ${dm(F0, 0)} of callable bonds outstanding with a ${pctS(c)} coupon. They are callable at ${fmtN(cp * 100, 0)}% of face value. The firm could now issue new debt at ${pctS(y)}.`, `Une entreprise a ${dm(F0, 0)} d’obligations callables en circulation, coupon ${pctS(c)}, remboursables à ${fmtN(cp * 100, 0)} % du nominal. Elle pourrait maintenant s’endetter à ${pctS(y)}.`);
    const why = ["The issuer exercises the call only when the coupon rate exceeds the prevailing market rate; if rates rise, there is no need to refinance.", "L’émetteur n’exerce le call que si le coupon dépasse le taux de marché ; si les taux montent, il n’y a pas besoin de refinancer."];
    if (ask === "decide") return {
      title: ["Should the issuer call?", "L’émetteur doit-il exercer le call ?"],
      html: base + S2("Ignoring transaction costs and the call premium, does the firm have an incentive to call the bonds and refinance?", "Hors frais et prime de call, l’entreprise a-t-elle intérêt à rembourser et refinancer ?"),
      kind: "choice", choices: [["Yes, call and refinance", "Oui, rembourser et refinancer"], ["No, keep the bonds", "Non, garder les obligations"]], answer: call ? 0 : 1,
      sol: F("Compare", `coupon ${pctS(c)} ${call ? ">" : "<"} new rate ${pctS(y)} → <b>${call ? "call" : "do not call"}</b>`, why)
    };
    return {
      title: ask === "saving" ? ["Refinancing a callable bond", "Refinancer une obligation callable"] : ["Cost of calling a bond", "Coût du remboursement anticipé"],
      html: base + S2(ask === "saving" ? "If the firm calls the bonds and refinances the same amount at the new rate, how much annual interest does it save (in $ million)?" : "If the firm calls all the bonds, how much does it pay above face value (the call premium, in $ million)?", ask === "saving" ? "Si l’entreprise rembourse et refinance le même montant au nouveau taux, quelle économie d’intérêts annuelle réalise-t-elle (en M$) ?" : "Si l’entreprise rembourse toutes les obligations, combien paie-t-elle au-dessus du nominal (prime de call, en M$) ?"),
      kind: "num", answer: ask === "saving" ? saving : prem, unit: "M$",
      sol: F("Call price", `${fmtN(cp * 100, 0)}% × ${fmt0(F0)} = ${dm(F0 * cp, 0)} → premium <b>${dm(prem, 0)}</b>`, ["The call price is generally set at or above, and expressed as a percentage of, the face value.", "Le prix de call est en général égal ou supérieur au nominal et exprimé en % de celui-ci."]) +
        F(`Annual interest saved ${OFF}`, `${fmt0(F0)} × (${pctS(c)} − ${pctS(y)}) = <b>${dm(saving, 2)}</b>`, why)
    };
  },
  convertible() {
    const n = pick([10, 12, 16, 20, 25, 40]), cpx = 1000 / n, P = rnd2(cpx * pick([0.6, 0.75, 0.9, 1.1, 1.25, 1.5])), conv = n * P, ask = pick(["cprice", "payoff", "payoff", "decide"]);
    const pay = Math.max(1000, conv), doConv = conv > 1000;
    const base = S2(`You hold a convertible bond with a $1,000 face value and a conversion ratio of ${n}. It matures today and the firm is solvent. The stock trades at ${dl(P)}.`, `Vous détenez une obligation convertible de 1 000 $ de nominal et de ratio de conversion ${n}. Elle arrive à échéance aujourd’hui et l’entreprise est solvable. L’action cote ${dl(P)}.`);
    const sol = F("Conversion price", `1,000 / ${n} = ${dl(rnd2(cpx))}`) + F("Value if converted", `${n} × ${fmtN(P)} = ${dl(rnd2(conv))}`) +
      F("Payoff", `max(1,000, ${fmtN(conv)}) = <b>${dl(rnd2(pay))}</b> → ${doConv ? "convert" : "take the cash"}`, ["If the price of the stock exceeds the conversion price, you convert; otherwise, you take the cash.", "Si le cours dépasse le prix de conversion, vous convertissez ; sinon, vous prenez le cash."]);
    if (ask === "decide") return { title: ["Convert or take the cash?", "Convertir ou prendre le cash ?"], html: base + S2("What should you do?", "Que devez-vous faire ?"), kind: "choice", choices: [["Convert into shares", "Convertir en actions"], ["Take the $1,000 face value", "Prendre les 1 000 $ de nominal"]], answer: doConv ? 0 : 1, sol };
    return {
      title: ["Convertible bond at maturity", "Obligation convertible à l’échéance"],
      html: base + S2(ask === "cprice" ? "What price per share are you implicitly paying if you convert?" : "What is the value of what you receive at maturity?", ask === "cprice" ? "Quel prix par action payez-vous implicitement en convertissant ?" : "Que vaut ce que vous recevez à l’échéance ?"),
      kind: "num", answer: ask === "cprice" ? cpx : pay, unit: "$", sol
    };
  }
});
