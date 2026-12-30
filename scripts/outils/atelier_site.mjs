// Fabrique un atelier « site web » hors ligne : editeur a plusieurs fichiers, apercu avec un faux serveur
// (journal des requetes 200 / 404), images, export et import en .zip. Un seul fichier HTML, sans dependance.
// Usage : node scripts/outils/atelier_site.mjs <dossier du site de depart> <sortie.html> "<titre>" [--sans-verifier]
// --sans-verifier : cache le bouton « Vérifier cette page » (quand les eleves doivent trouver les erreurs seuls).
// Donner un nom de sortie propre au document (Pronote refuse les doublons).
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const verifier = !args.includes('--sans-verifier');
const [depart, sortie, titre = 'Atelier site web'] = args.filter((a) => !a.startsWith('--'));
if (!depart || !sortie) { console.log('Usage : node scripts/outils/atelier_site.mjs <dossier> <sortie.html> "<titre>" [--sans-verifier]'); process.exit(1); }
const TYPES = { svg: 'svg+xml', jpg: 'jpeg', jpeg: 'jpeg', png: 'png', gif: 'gif', webp: 'webp' };
const fichiers = {};
for (const f of fs.readdirSync(depart)) {
  const ext = path.extname(f).slice(1).toLowerCase();
  const b = fs.readFileSync(path.join(depart, f));
  fichiers[f] = TYPES[ext] ? `data:image/${TYPES[ext]};base64,${b.toString('base64')}` : b.toString('utf8').replace(/\r\n/g, '\n');
}
if (!fichiers['index.html']) throw new Error('Le site de depart doit contenir index.html');
const config = JSON.stringify({ cle: path.basename(sortie, '.html'), verifier, fichiers }).replace(/</g, '\\u003c');
const h = fs.readFileSync(new URL('./atelier_site_modele.html', import.meta.url), 'utf8')
  .replaceAll('/*TITRE*/', titre).replace('/*CONFIG*/', () => config);
fs.writeFileSync(sortie, h);
console.log(`${sortie} : ${Math.round(h.length / 1024)} Ko, ${Object.keys(fichiers).join(', ')}`);
