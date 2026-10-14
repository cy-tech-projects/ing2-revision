// Change le mot de passe de l'écran d'accès (gate.js à la racine du dépôt).
// Seule l'empreinte SHA-256 est écrite dans gate.js : le mot de passe en clair n'est jamais versionné.
// Usage : node set_password.js "nouveau mot de passe"
// Après publication, chacun devra saisir le nouveau mot de passe une fois.
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const pwd = process.argv[2];
if (!pwd || pwd.length < 6) { console.log('Usage : node set_password.js "mot de passe" (6 caractères minimum)'); process.exit(1); }
const gate = path.resolve(__dirname, "..", "..", "..", "..", "gate.js");
const hash = crypto.createHash("sha256").update("ing2-revision:" + pwd, "utf8").digest("hex");
const src = fs.readFileSync(gate, "utf8");
const out = src.replace(/var HASH = "[^"]*";/, `var HASH = "${hash}";`);
if (out === src && !src.includes(hash)) { console.log("Ligne HASH introuvable dans gate.js"); process.exit(1); }
fs.writeFileSync(gate, out);
console.log("Mot de passe mis à jour dans gate.js. Publie (commit + push) pour l'appliquer au site.");
