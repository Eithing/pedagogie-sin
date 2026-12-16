// Usage :
//   npm run build                      -> tous les fichiers de sources/ (+ nettoyage de output/)
//   npm run build -- sources/tp/x.md   -> un ou plusieurs fichiers
//   npm run build:html                 -> HTML seulement (aperçu rapide, sans PDF)
//   npm run watch                      -> régénère à chaque enregistrement
//
// Sorties rangées par classe puis par séquence : output/<classe>/<séquence>/
// (classe : pipeline.config.json > classes ; séquence : champ « sequence: » du front matter,
//  ou séquence de la progression qui cite le document dans « ressources », sinon Hors_sequence)
//   TP / TD / cadrage : eleve/ELEVE_<nom>.pdf, prof/PROF_<nom>.pdf
//   Cours (séance)    : slides/SLIDES_<nom>.pdf + slides/<nom>.html (projection),
//                       prof/DEROULE_<nom>.pdf, eleve/ELEVE_<nom>.pdf, prof/PROF_<nom>.pdf
//   Autonomie         : eleve/ELEVE_<nom>.pdf, prof/PROF_<nom>.pdf (+ plan de travail, dépôt ENT)
//   Progression       : PROGRESSION_<classe>.pdf à la racine du dossier de la classe (pas de séquence)
//   Fiche de séquence : prof/SEQUENCE_<nom>.pdf (document enseignant unique)
//   Révision          : <nom>.pdf (fiche unique, sans version prof)
//   Champ « rangement: Eval/2nde » : toutes les sorties du document à plat dans output/Eval/2nde
//   Fichiers joints (front matter « fichiers: ») : copiés dans eleve/
//   Document réponse (« document_reponse: true ») : eleve/REPONSES_<nom>.docx
//   Fiche élève éditable (« fiche_docx: true ») : eleve/ELEVE_<nom>.docx, à retoucher sous Word / LibreOffice
//   Grille de compétences (« grille: ») : prof/GRILLE_<nom>.xlsx, compétences par élève et note calculée
// output/.manifest.json mémorise ce que chaque source a produit : les fichiers devenus inutiles
// (source renommée ou supprimée, ancien rangement) sont effacés automatiquement.
import fs from 'node:fs';
import path from 'node:path';
import { chargerConfig, listerSources, analyser, dossierClasse, dossierSequence, dossierDocument, fichierPronote, oublierSequences, RACINE } from './lib/commun.mjs';
import { variante, appliquerSujet } from './lib/document.mjs';
import { rendreHtml } from './lib/render.mjs';
import { rendreDiapos, rendreDeroule, corpsFiche } from './lib/seance.mjs';
import { rendreProgression } from './lib/progression.mjs';
import { ouvrirNavigateur, genererPdf } from './lib/pdf.mjs';
import { genererDocx, genererFicheDocx } from './lib/docx.mjs';
import { htmlAutonome } from './lib/autonome.mjs';
import { genererGrilleXlsx } from './lib/grille.mjs';

const args = process.argv.slice(2);
const htmlSeul = args.includes('--html');
const surveiller = args.includes('--watch');
const fichiersDemandes = args.filter((a) => !a.startsWith('--'));

let navigateur = null;

const SORTIE = () => path.join(RACINE, chargerConfig().dossierSortie);
const MANIFESTE = () => path.join(SORTIE(), '.manifest.json');
const lireManifeste = () => { try { return JSON.parse(fs.readFileSync(MANIFESTE(), 'utf8')); } catch { return {}; } };
const ecrireManifeste = (m) => fs.writeFileSync(MANIFESTE(), JSON.stringify(m, null, 2));
const relSortie = (f) => path.relative(SORTIE(), f).split(path.sep).join('/');

// Dossier d'un document pour une version donnée (eleve, prof, slides).
// Champ « rangement: Eval/2nde » du front matter : tout est rangé à plat dans output/Eval/2nde.
function dossierDe(meta, nom, config, sous) {
  if (meta.rangement) return path.join(SORTIE(), meta.rangement);
  return path.join(SORTIE(), dossierClasse(meta, config), dossierSequence(meta, nom, config), sous, dossierDocument(meta, nom, config));
}

// Une sortie = { cle, html, fichierHtml, pdf, format, libelle }
function sorties(doc, seance, progression, config, nom) {
  const classe = path.join(SORTIE(), dossierClasse(doc.meta, config));
  const dossier = progression ? classe : path.join(classe, dossierSequence(doc.meta, nom, config));
  // Chaque document a son propre dossier dans eleve/, prof/ et slides/
  const ici = (sous, fichier) => path.join(dossierDe(doc.meta, nom, config, sous), fichier);
  const cache = (cle) => path.join(SORTIE(), '.cache', `${nom}.${cle}.html`);
  const s = [];

  if (doc.meta.type === 'revision') {
    return [{
      cle: 'revision', html: rendreHtml({ meta: doc.meta, corps: variante(doc.corps, 'eleve', config), cible: 'eleve', config, fichierSource: doc.fichier }),
      fichierHtml: cache('revision'), pdf: ici('eleve', `${nom}.pdf`), libelle: 'FICHE DE RÉVISION',
    }];
  }

  // Fiches enseignant « contexte » et « sequence » : un seul PDF, dans prof/ (pas de version élève)
  if (['contexte', 'sequence'].includes(doc.meta.type)) {
    return [{
      cle: 'contexte', html: rendreHtml({ meta: doc.meta, corps: variante(doc.corps, 'prof', config), cible: 'prof', config, fichierSource: doc.fichier }),
      fichierHtml: cache('contexte'), pdf: ici('prof', `${nom}.pdf`), libelle: doc.meta.type === 'sequence' ? 'FICHE DE SÉQUENCE' : 'FICHE ENSEIGNANT',
    }];
  }

  if (progression) {
    return [{
      cle: 'progression', html: rendreProgression(doc, progression, config), fichierHtml: cache('progression'),
      pdf: path.join(dossier, `${nom}.pdf`), format: 'a4-paysage', libelle: `PROGRESSION — ${doc.meta.classe}`,
    }];
  }

  const fiche = seance ? corpsFiche(seance.seance) : doc.corps;
  // Sujets multiples (variantes: [A, B]) : un couple élève / prof par sujet, suffixé _A, _B…
  const sujets = !seance && doc.meta.variantes ? doc.meta.variantes : [null];
  for (const v of sujets) {
    const corps = v ? appliquerSujet(fiche, v, sujets) : fiche;
    const meta = v ? { ...doc.meta, sujet: v } : doc.meta;
    const suffixe = v ? `_${v}` : '';
    for (const cible of ['eleve', 'prof']) {
      s.push({
        cle: `${cible}${suffixe}`,
        html: rendreHtml({
          meta, corps: variante(corps, cible, config), cible, config, fichierSource: doc.fichier,
          libelleVariante: seance ? 'Fiche d\'activités — corrigé enseignant' : undefined,
        }),
        fichierHtml: cache(`${cible}${suffixe}`),
        pdf: ici(cible, `${cible === 'prof' ? 'PROF' : 'ELEVE'}_${nom}${suffixe}.pdf`),
        libelle: `${cible === 'prof' ? 'CORRIGÉ PROF' : 'ÉLÈVE'}${v ? ` — SUJET ${v}` : ''}`,
      });
    }
  }
  if (seance) {
    s.push({
      cle: 'deroule', html: rendreDeroule(doc, seance.seance, config, seance.tActivite), fichierHtml: cache('deroule'),
      pdf: ici('prof', `DEROULE_${nom}.pdf`), libelle: 'DÉROULÉ ENSEIGNANT',
    });
    s.push({
      cle: 'slides', html: rendreDiapos(doc, seance.seance, config),
      fichierHtml: ici('slides', `${nom}.html`), garderHtml: true,
      pdf: ici('slides', `SLIDES_${nom}.pdf`), format: 'diapo',
    });
  }
  return s;
}

async function construire(fichier, config, manifeste) {
  const { doc, seance, progression, ok } = analyser(fichier, config);
  if (!ok) return false;

  const nom = path.basename(fichier, '.md');
  const produits = [];
  for (const s of sorties(doc, seance, progression, config, nom)) {
    fs.mkdirSync(path.dirname(s.fichierHtml), { recursive: true });
    // HTML conservé (projection des diapos) : autonome, pour l'ouvrir sur n'importe quel ordinateur
    fs.writeFileSync(s.fichierHtml, s.garderHtml ? htmlAutonome(s.html) : s.html);
    if (s.garderHtml) produits.push(s.fichierHtml);
    if (htmlSeul) { console.log(`    → ${relSortie(s.fichierHtml)}`); continue; }

    navigateur ??= await ouvrirNavigateur(config);
    fs.mkdirSync(path.dirname(s.pdf), { recursive: true });
    const debordements = await genererPdf(navigateur, s.fichierHtml, s.pdf, { meta: doc.meta, config, libelle: s.libelle, format: s.format });
    produits.push(s.pdf);
    console.log(`    → ${relSortie(s.pdf)}`);
    if (debordements.length) console.log(`    avert.  contenu trop long (coupé) sur les diapos ${debordements.join(', ')} : alléger ou découper`);
  }

  // Texte du cahier de textes Pronote (titre + description), dans le dossier prof du document
  if (!progression && !['contexte', 'sequence'].includes(doc.meta.type)) {
    const cible = path.join(dossierDe(doc.meta, nom, config, 'prof'), `PRONOTE_${nom}.txt`);
    fs.mkdirSync(path.dirname(cible), { recursive: true });
    fs.writeFileSync(cible, fichierPronote(doc.meta, nom, config, { corps: doc.corps, seance: seance?.seance }));
    produits.push(cible);
    console.log(`    → ${relSortie(cible)}`);
  }

  // Grille de compétences (« grille: ») : tableur, une ligne par élève, un niveau par compétence, note calculée
  if (doc.meta.grille && !htmlSeul) {
    const cible = path.join(dossierDe(doc.meta, nom, config, 'prof'), `GRILLE_${nom}.xlsx`);
    await genererGrilleXlsx(doc.meta, doc.corps, cible);
    produits.push(cible);
    console.log(`    → ${relSortie(cible)}`);
  }

  // Document réponse Word / LibreOffice (autonomie, « document_reponse: true »)
  if (doc.meta.document_reponse) {
    const cible = path.join(dossierDe(doc.meta, nom, config, 'eleve'), `REPONSES_${nom}.docx`);
    await genererDocx(doc, cible);
    produits.push(cible);
    console.log(`    → ${relSortie(cible)}`);
  }

  // Fiche élève éditable Word / LibreOffice (« fiche_docx: true »), même contenu que le PDF élève
  if (doc.meta.fiche_docx && !htmlSeul && !doc.meta.variantes) {
    const cible = path.join(dossierDe(doc.meta, nom, config, 'eleve'), `ELEVE_${nom}.docx`);
    navigateur ??= await ouvrirNavigateur(config);
    const fiche = seance ? corpsFiche(seance.seance) : doc.corps;
    await genererFicheDocx({ meta: doc.meta, corps: variante(fiche, 'eleve', config), fichierSource: doc.fichier, navigateur, cheminSortie: cible });
    produits.push(cible);
    console.log(`    → ${relSortie(cible)}`);
  }

  // Fichiers joints (champ « fichiers: » : outils, données, code de départ) copiés tels quels avec la version élève
  for (const joint of [].concat(doc.meta.fichiers ?? [])) {
    const cible = path.join(dossierDe(doc.meta, nom, config, 'eleve'), path.basename(joint));
    fs.mkdirSync(path.dirname(cible), { recursive: true });
    fs.copyFileSync(path.resolve(path.dirname(fichier), joint), cible);
    produits.push(cible);
    console.log(`    → ${relSortie(cible)}`);
  }

  if (!htmlSeul) {
    const cle = path.relative(RACINE, fichier).split(path.sep).join('/');
    const nouveaux = produits.map(relSortie);
    for (const ancien of manifeste[cle] ?? []) if (!nouveaux.includes(ancien)) supprimer(ancien);
    manifeste[cle] = nouveaux;
  }
  return true;
}

let supprimes = [];
function supprimer(rel) {
  const f = path.join(SORTIE(), rel);
  if (fs.existsSync(f)) { fs.rmSync(f); supprimes.push(rel); }
}

// Après une génération complète : retire les sorties des sources disparues et tout fichier
// que plus aucune source ne produit (anciens rangements), puis les dossiers vides.
function nettoyer(manifeste, sources) {
  const actives = new Set(sources.map((f) => path.relative(RACINE, f).split(path.sep).join('/')));
  for (const cle of Object.keys(manifeste)) {
    if (!actives.has(cle)) { (manifeste[cle] ?? []).forEach(supprimer); delete manifeste[cle]; }
  }
  const attendus = new Set(Object.values(manifeste).flat());
  const parcourir = (dossier) => {
    for (const e of fs.readdirSync(dossier, { withFileTypes: true })) {
      const f = path.join(dossier, e.name);
      if (e.isDirectory()) {
        if (e.name === '.cache') continue;
        parcourir(f);
        if (!fs.readdirSync(f).length) fs.rmdirSync(f);
      } else if (e.name !== '.manifest.json' && !attendus.has(relSortie(f))) {
        supprimer(relSortie(f));
      }
    }
  };
  parcourir(SORTIE());
}

async function toutConstruire(fichiers, { complet = false } = {}) {
  const config = chargerConfig();
  oublierSequences();
  const manifeste = lireManifeste();
  supprimes = [];
  let ok = true;
  for (const f of fichiers) {
    try {
      ok = (await construire(f, config, manifeste)) && ok;
    } catch (e) {
      ok = false;
      console.log(`    ERREUR  ${e.message}`);
    }
  }
  if (!htmlSeul) {
    if (complet && ok) nettoyer(manifeste, fichiers);
    fs.mkdirSync(SORTIE(), { recursive: true });
    ecrireManifeste(manifeste);
  }
  if (supprimes.length) {
    console.log(`\nNettoyage : ${supprimes.length} fichier(s) obsolète(s) supprimé(s)`);
    supprimes.forEach((s) => console.log(`    ✗ ${s}`));
  }
  return ok;
}

const config = chargerConfig();
const fichiers = listerSources(fichiersDemandes, config);
if (!fichiers.length) console.log('Aucun fichier source trouvé.');
const ok = await toutConstruire(fichiers, { complet: !fichiersDemandes.length });

if (!surveiller) {
  await navigateur?.close();
  process.exit(ok ? 0 : 1);
}

// Mode surveillance : sources/ (le fichier modifié, ou tout si une image ou des données changent)
// et templates/*.css, referentiels/ (tout).
console.log('\nSurveillance active (Ctrl+C pour arrêter)…');
const enAttente = new Map();
function planifier(cle, action) {
  clearTimeout(enAttente.get(cle));
  enAttente.set(cle, setTimeout(action, 300));
}
const toutes = () => toutConstruire(listerSources(fichiersDemandes, chargerConfig()));
const dossierSources = path.join(RACINE, config.dossierSources);
fs.watch(dossierSources, { recursive: true }, (_evt, nom) => {
  if (!nom) return;
  const f = path.join(dossierSources, nom);
  if (nom.endsWith('.md') && !path.basename(nom).startsWith('_') && fs.existsSync(f)) planifier(f, () => toutConstruire([f]));
  else if (/\.(svg|png|jpe?g|webp|ya?ml)$/i.test(nom) || path.basename(nom).startsWith('_')) planifier('tout', toutes);
});
for (const d of ['templates', 'referentiels']) {
  fs.watch(path.join(RACINE, d), { recursive: true }, (_evt, nom) => {
    if (nom && /\.(css|ya?ml)$/.test(nom)) planifier('tout', toutes);
  });
}
