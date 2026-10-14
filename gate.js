/* Écran de mot de passe commun à toutes les pages de la plateforme.
   À charger en premier dans le <head> de chaque page : <script src="(../)gate.js"></script>.
   Ce n'est pas une vraie sécurité (le site reste un site statique public) : ça arrête les curieux et les moteurs de recherche.
   Changer le mot de passe : node .claude/skills/ing2-revision/scripts/set_password.js "nouveau mot de passe" */
(function () {
  var HASH = "d21906d10cf7dae27da78c705a14686c8785c103debf8e0db4ea5e30d8f52a69";   // SHA-256 de (SEL + mot de passe), écrit par set_password.js
  var SALT = "ing2-revision:";
  var KEY = "ing2-gate";

  function sha256(ascii) {   // SHA-256 en JS pur (marche aussi en file:// et sans crypto.subtle)
    function rr(v, n) { return (v >>> n) | (v << (32 - n)); }
    var words = [], h = [], k = [], hash = [], i, j, isP = {}, c = 0;
    for (var n = 2; c < 64; n++) {
      if (!isP[n]) { for (i = 0; i < 313; i += n) isP[i] = n; hash[c] = (Math.pow(n, .5) * 4294967296) | 0; k[c++] = (Math.pow(n, 1 / 3) * 4294967296) | 0; }
    }
    hash = hash.slice(0, 8);
    var bytes = unescape(encodeURIComponent(ascii)), bitLen = bytes.length * 8;
    bytes += "\x80";
    while (bytes.length % 64 - 56) bytes += "\x00";
    for (i = 0; i < bytes.length; i++) { j = bytes.charCodeAt(i); words[i >> 2] |= j << ((3 - i) % 4) * 8; }
    words[words.length] = (bitLen / 4294967296) | 0;
    words[words.length] = bitLen;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), old = hash;
      hash = hash.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2], a = hash[0], e = hash[4];
        var t1 = hash[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & hash[5]) ^ (~e & hash[6])) + k[i] +
          (w[i] = i < 16 ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & hash[1]) ^ (a & hash[2]) ^ (hash[1] & hash[2]));
        hash = [(t1 + t2) | 0].concat(hash);
        hash[4] = (hash[4] + t1) | 0;
      }
      for (i = 0; i < 8; i++) hash[i] = (hash[i] + old[i]) | 0;
    }
    var out = "";
    for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) { var b = (hash[i] >> (j * 8)) & 255; out += (b < 16 ? "0" : "") + b.toString(16); }
    return out;
  }
  window.__ing2sha256 = sha256;

  function stored() { try { return localStorage.getItem(KEY); } catch (e) { try { return sessionStorage.getItem(KEY); } catch (e2) { return window.__ing2gate || null; } } }
  function remember(v) { try { localStorage.setItem(KEY, v); } catch (e) { try { sessionStorage.setItem(KEY, v); } catch (e2) { window.__ing2gate = v; } } }
  if (stored() === HASH) return;

  var css = document.createElement("style");
  css.id = "ing2-gate-css";
  css.textContent = "body > *:not(#ing2-gate){display:none !important}" +
    "#ing2-gate{position:fixed;inset:0;z-index:9999;display:grid;place-items:center;padding:16px;background:#f4f3ee;color:#1a1d29;font-family:'Atkinson Hyperlegible','Segoe UI',system-ui,sans-serif}" +
    "#ing2-gate .box{width:min(380px,100%);background:#fff;border:1px solid #dcd9cf;border-radius:14px;padding:26px;display:grid;gap:14px}" +
    "#ing2-gate h1{margin:0;font-size:24px;font-family:'Archivo','Arial Narrow',Arial,sans-serif;font-weight:800}" +
    "#ing2-gate p{margin:0;font-size:14px;opacity:.75}" +
    "#ing2-gate input{font:inherit;font-size:16px;padding:10px 12px;border:1px solid #dcd9cf;border-radius:8px;width:100%;box-sizing:border-box}" +
    "#ing2-gate button{font:inherit;font-weight:700;padding:10px 14px;border:0;border-radius:8px;background:#23407a;color:#fff;cursor:pointer}" +
    "#ing2-gate .err{color:#b8392f;font-size:13.5px;min-height:1em}" +
    /* thème sombre en dernier pour l'emporter sur les règles ci-dessus */
    "@media (prefers-color-scheme: dark){#ing2-gate{background:#11131b;color:#e6e8ef}#ing2-gate .box{background:#181b26;border-color:#2c3040}#ing2-gate input{background:#11131b;color:#e6e8ef;border-color:#2c3040}#ing2-gate button{background:#8fb0f0;color:#0d1530}#ing2-gate .err{color:#f07a6e}}";
  document.head.appendChild(css);

  function show() {
    var g = document.createElement("div");
    g.id = "ing2-gate";
    g.innerHTML = '<form class="box"><h1>Révisions ING2</h1><p>Accès réservé. Entre le mot de passe de la promo.</p>' +
      '<input type="password" autocomplete="current-password" aria-label="Mot de passe" placeholder="Mot de passe" autofocus>' +
      '<button type="submit">Entrer</button><div class="err" aria-live="polite"></div></form>';
    document.body.appendChild(g);
    var form = g.querySelector("form"), input = g.querySelector("input"), err = g.querySelector(".err");
    input.focus();
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (sha256(SALT + input.value) === HASH) {
        remember(HASH);
        g.remove();
        css.remove();
      } else {
        err.textContent = "Mot de passe incorrect.";
        input.select();
      }
    });
  }
  if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
})();
