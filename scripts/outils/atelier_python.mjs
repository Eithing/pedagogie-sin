// Fabrique un atelier Python hors ligne (un seul fichier HTML, Skulpt intégré, module turtle compris).
// Usage : node scripts/outils/atelier_python.mjs <exemple.py> <sortie.html> [--texte]
// --texte : sans zone de dessin (programmes qui affichent seulement du texte avec print)
//   ex. node scripts/outils/atelier_python.mjs sources/cours/fichiers/dessin_python/dessin_neon.py sources/cours/fichiers/dessin_python/atelier_python_dessin.html
// Skulpt 1.2.0 (licence MIT) est téléchargé depuis npm dans un dossier temporaire, puis intégré au fichier.
// Le bouton « Charger … » du modèle charge l'exemple donné. Donner un nom de sortie propre au document (Pronote).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execSync } from 'node:child_process';

const texte = process.argv.includes('--texte');
const [exemple, sortie] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!exemple || !sortie) { console.log('Usage : node scripts/outils/atelier_python.mjs <exemple.py> <sortie.html>'); process.exit(1); }
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'skulpt-'));
execSync('npm pack skulpt@1.2.0 -q', { cwd: tmp });
execSync('tar xzf skulpt-1.2.0.tgz', { cwd: tmp });
const dist = path.join(tmp, 'package', 'dist');
const nomExemple = path.basename(exemple);
let h = fs.readFileSync(new URL('./atelier_python_modele.html', import.meta.url), 'utf8');
h = h.replace('/*SKULPT*/', () => '/* Skulpt 1.2.0 — Copyright (c) 2009-2016 Scott Graham and contributors to the Skulpt Project — licence MIT (skulpt.org) */\n' + fs.readFileSync(path.join(dist, 'skulpt.min.js'), 'utf8'))
  .replace('/*STDLIB*/', () => fs.readFileSync(path.join(dist, 'skulpt-stdlib.js'), 'utf8'))
  .replace('/*NEON*/', () => JSON.stringify(fs.readFileSync(exemple, 'utf8').replace(/\r\n/g, '\n')))
  .replaceAll('dessin_neon.py', nomExemple);
if (texte) {
  h = h.replaceAll('Atelier Python — dessin', 'Atelier Python')
    .replace('<div class="titre">Le dessin</div>', '')
    .replace('</style>', '  main { grid-template-columns: 1fr 1fr; }\n  #dessin { display: none; }\n</style>')
    .replace(/const DEPART = .*/, () => "const DEPART = '# Ecris ton programme ici, puis clique sur Executer\\n\\n';")
    .replaceAll('mon_dessin', 'mon_programme');
}
fs.writeFileSync(sortie, h);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(`${sortie} : ${(h.length / 1e6).toFixed(2)} Mo`);
