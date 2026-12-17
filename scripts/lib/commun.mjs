// Configuration, recherche des sources, rangement des sorties et affichage des diagnostics.
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import { lireDocument, valider, appliquerSujet, estNote } from './document.mjs';
import { verifierFormules, RACINE } from './render.mjs';
import { validerSeance, MODALITES, sansMinutage } from './seance.mjs';
import { validerProgression } from './progression.mjs';
import { validerGrille, insererGrille } from './grille.mjs';

export { RACINE };

export function chargerConfig() {
  const fichier = path.join(RACINE, 'pipeline.config.json');
  return JSON.parse(fs.readFileSync(fichier, 'utf8'));
}

// Fichiers passés en argument, ou tous les .md du dossier sources
// (hors dossiers d'images et fichiers commençant par « _ », qui sont des données incluses).
export function listerSources(args, config) {
  if (args.length) return args.map((a) => path.resolve(a));
  const dossier = path.join(RACINE, config.dossierSources);
  return fs.readdirSync(dossier, { recursive: true })
    .filter((f) => f.endsWith('.md') && !f.split(/[\\/]/).includes('img') && !path.basename(f).startsWith('_'))
    .map((f) => path.join(dossier, f))
    .sort();
}

// Dossier de sortie d'un document : champ « dossier » du front matter, sinon d'après le niveau
// (pipeline.config.json > classes : la première règle dont un motif apparaît dans le niveau).
export function dossierClasse(meta, config) {
  if (meta.dossier) return meta.dossier;
  const niveau = String(meta.niveau ?? '').toLowerCase();
  const regle = (config.classes ?? []).find((c) => c.motifs.some((m) => niveau.includes(m.toLowerCase())));
  return regle?.dossier ?? 'Divers';
}

// Séquences connues de chaque dossier de classe, lues dans les progressions (et leur catalogue).
// Clé « <dossier>|<id> » → { id, dossier: "S1_Internet", ressources }.
let index = null;
export const oublierSequences = () => { index = null; };
const slug = (t) => String(t).replace(/µ/g, 'u').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
export function indexSequences(config) {
  if (index) return index;
  index = new Map();
  const dossier = path.join(RACINE, config.dossierSources, 'progression');
  if (!fs.existsSync(dossier)) return index;
  for (const f of fs.readdirSync(dossier).filter((n) => n.endsWith('.md') && !n.startsWith('_'))) {
    const { meta } = lireDocument(path.join(dossier, f));
    const classe = dossierClasse(meta, config);
    const catalogue = meta.catalogue ? yaml.load(fs.readFileSync(path.join(RACINE, meta.catalogue), 'utf8')) : {};
    const parId = new Map((catalogue.sequences ?? []).map((s) => [s.id, s]));
    const locales = (meta.sequences ?? []).map((e) => ({ ...(e.ref ? parId.get(e.ref) : {}), ...e, id: e.id ?? e.ref }));
    for (const s of [...(catalogue.sequences ?? []), ...locales]) {
      const cle = `${classe}|${s.id}`;
      const deja = index.get(cle);
      const ressources = [...(deja?.ressources ?? []), ...[].concat(s.ressources ?? []).map(String)];
      index.set(cle, { id: s.id, titre: s.titre ?? s.court ?? '', dossier: `${s.id}_${slug(s.court ?? s.titre ?? '')}`, ressources });
    }
  }
  return index;
}

// Sous-dossier de séquence d'un document : champ « sequence: S2 » du front matter,
// sinon la séquence de la progression qui le cite dans ses « ressources », sinon « Hors_sequence ».
export function dossierSequence(meta, nom, config) {
  const classe = dossierClasse(meta, config);
  const seqs = [...indexSequences(config).entries()].filter(([k]) => k.startsWith(`${classe}|`)).map(([, s]) => s);
  if (meta.sequence) return seqs.find((s) => s.id === String(meta.sequence))?.dossier ?? null;
  return seqs.find((s) => s.ressources.some((r) => r.split(/[\s(]/)[0] === nom))?.dossier ?? 'Hors_sequence';
}

// Dossier propre à un document, dans eleve/, prof/ et slides/ : « <séquence>_<Type>_<nom court> »,
// ex. T1_Distanciel_Voyant-Aerez-CO2. Nom court : champ « court: » du front matter,
// sinon le nom du fichier sans le préfixe TYPE_Niveau_.
const TYPES_DOSSIER = { tp: 'TP', td: 'TD', cours: 'Cours', evaluation: 'Eval', autonomie: 'Distanciel', cadrage: 'Cadrage', contexte: 'Contexte', sequence: 'Sequence' };
const tiret = (t) => String(t).replace(/µ/g, 'u').replace(/₂/g, '2').normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function dossierDocument(meta, nom, config) {
  const seq = dossierSequence(meta, nom, config)?.split('_')[0] ?? 'HS';
  const court = meta.court ?? nom.split('_').slice(2).join('-');
  return [seq === 'Hors' ? 'HS' : seq, TYPES_DOSSIER[meta.type] ?? meta.type, tiret(court)].join('_');
}

// Textes du cahier de textes Pronote (titre + description courte de la séance).
// Champ « pronote: » du front matter : { titre, description } ou une liste, avec « pour: » quand un même
// document sert à plusieurs classes ou créneaux. Sinon, texte construit automatiquement.
const TYPES_PRONOTE = { tp: 'TP', td: 'TD', cours: 'Cours', evaluation: 'Évaluation', autonomie: 'Travail à distance', cadrage: 'Cadrage', revision: 'Fiche de révision' };
export function textesPronote(meta, nom, config) {
  if (meta.pronote) return [].concat(meta.pronote);
  const classe = dossierClasse(meta, config);
  const seq = [...indexSequences(config).entries()].find(([k, s]) => k.startsWith(`${classe}|`) && s.dossier === dossierSequence(meta, nom, config))?.[1];
  const entete = seq ? `${seq.id} ${seq.titre}` : '';
  const note = meta.bareme != null && meta.type !== 'cours' ? 'Noté.' : 'Non noté.';
  return [{
    titre: [entete, `${TYPES_PRONOTE[meta.type] ?? meta.type} : ${meta.titre}`].filter(Boolean).join(' — '),
    description: [meta.accroche, note].filter(Boolean).join(' '),
  }];
}
export function fichierPronote(meta, nom, config, { corps, seance } = {}) {
  const textes = textesPronote(meta, nom, config);
  const blocs = textes.map((t) => [
    t.pour ? `=== ${t.pour} ===` : null,
    'Titre de la séance :', t.titre, '',
    'Description :', t.description,
  ].filter((l) => l != null).join('\r\n'));
  if (!['revision'].includes(meta.type)) blocs.push(contenuDetaille(meta, textes, config, corps, seance));
  if (meta.type === 'autonomie') blocs.push(travailAFaire(meta, nom));
  // BOM UTF-8 et fins de ligne Windows : le fichier s'ouvre proprement dans le Bloc-notes
  return '﻿' + blocs.join('\r\n\r\n') + '\r\n';
}

// Libellés officiels (referentiels/bo/*.yaml) par identifiant : « texte » d'une compétence, « contenu » d'une connaissance
let libellesBo;
function libelleBo(id, classe) {
  if (!libellesBo) {
    libellesBo = {};
    const dossier = path.join(RACINE, 'referentiels', 'bo');
    for (const f of fs.readdirSync(dossier).filter((f) => f.endsWith('.yaml'))) {
      const m = new Map();
      const parcourir = (n) => {
        if (Array.isArray(n)) return n.forEach(parcourir);
        if (!n || typeof n !== 'object') return;
        if (n.id != null && (n.texte || n.contenu) && !m.has(String(n.id))) m.set(String(n.id), n.texte ?? n.contenu);
        Object.values(n).forEach(parcourir);
      };
      parcourir(yaml.load(fs.readFileSync(path.join(dossier, f), 'utf8')));
      libellesBo[f] = m;
    }
  }
  // Le programme de la classe d'abord (SNT pour la 2nde), puis les autres
  const fichiers = Object.keys(libellesBo).sort((a, b) => Number(!/snt/i.test(classe) === /snt/i.test(a)) - Number(!/snt/i.test(classe) === /snt/i.test(b)));
  for (const f of fichiers) if (libellesBo[f].has(String(id))) return libellesBo[f].get(String(id));
  return null;
}

// Texte brut pour Pronote : sans balises Markdown
const brut = (t) => String(t).replace(/\*\*|__|`/g, '').replace(/\[\[([^\]]+)\]\]/g, '$1').replace(/\{[^}]*\}/g, '').trim();

// Déroulé automatique : phases d'une séance (cours), ou sections « ## » du document (TP, TD, autonomie)
function derouleAuto(meta, corps, seance) {
  if (seance?.etapes?.length) {
    const min = (n) => (seance.minutage ? ` ${n} min` : '');
    const phases = [];
    for (const e of seance.etapes) {
      if (e.type === 'phase' || !phases.length) phases.push({ titre: e.type === 'phase' ? e.titre : 'Lancement', expose: 0, activites: [], retenir: 0 });
      const p = phases.at(-1);
      if (e.type === 'expose') p.expose += e.duree;
      else if (e.type === 'activite') p.activites.push(e);
      else if (e.type === 'retenir') p.retenir += e.duree;
    }
    return phases.map((p) => {
      const parts = [
        p.expose ? `présentation au tableau${min(p.expose)}` : null,
        ...p.activites.map((a) => `activité « ${brut(a.titre)} »${min(a.duree)}${a.modalite ? `, ${MODALITES[a.modalite]}` : ''}`),
        p.retenir ? `trace écrite${min(p.retenir)}` : null,
      ].filter(Boolean);
      const total = p.expose + p.retenir + p.activites.reduce((s, a) => s + a.duree, 0);
      return total ? `${brut(p.titre)}${seance.minutage ? ` (${total} min)` : ''} : ${parts.join(' ; ')}` : null;
    }).filter(Boolean);
  }
  // TP, TD, autonomie : les missions ou étapes (« ### ») si le document en a, sinon les sections (« ## »)
  const lignes = (corps ?? '').split('\n');
  const nQuestions = lignes.filter((l) => /^::: question\b/.test(l)).length;
  const propre = (t) => brut(t).replace(/^\d+\.\s*/, '').replace(/\s*&\s*/g, ' et ');
  const sections = lignes.filter((l) => /^## /.test(l)).map((l) => propre(l.slice(3)))
    .filter((t) => !/^(barème|bareme|correction|corrigé|annexe)/i.test(t));
  const missions = lignes.filter((l) => /^### /.test(l)).map((l) => propre(l.slice(4)));
  if (missions.length) {
    return [sections.find((t) => /contexte|contextualisation/i.test(t)) ?? null, ...missions,
      sections.find((t) => /bilan|synthèse/i.test(t)) ?? null].filter(Boolean);
  }
  return sections.map((t) => (/travail demandé|activité/i.test(t) && nQuestions ? `${t} : ${nQuestions} questions` : t));
}

// Contenu détaillé de la séance, pour le cahier de textes et l'inspection : modalités, objectifs, déroulé,
// compétences et connaissances du programme (libellés officiels), évaluation.
// Le champ « pronote: » peut fournir « objectifs: » et « deroule: » (listes) pour remplacer le texte tiré de la fiche,
// par exemple pour garder un vocabulaire scolaire quand la fiche élève est habillée d'un thème.
function contenuDetaille(meta, textes, config, corps, seance) {
  const champ = (k) => textes.find((t) => t[k])?.[k];
  const puces = (v) => [].concat(v ?? []).map((t) => `- ${brut(t)}`);
  const type = { tp: 'travaux pratiques', td: 'travaux dirigés', cours: 'séance de cours', autonomie: 'travail en autonomie', cadrage: 'cadrage', evaluation: 'évaluation' }[meta.type] ?? meta.type;
  const classe = dossierClasse(meta, config);
  const grille = [].concat(meta.grille ?? []);
  const evaluation = grille.length
    ? ['Évaluation par compétences (niveaux : non acquis, en cours, acquis, maîtrisé) :', ...grille.map((c) => `- ${brut(c.competence)}${c.bo ? ` (${c.bo})` : ''}`)]
    : [estNote(meta) && meta.type !== 'cours' ? 'Activité notée.'
      : meta.type === 'autonomie' ? 'Activité non notée : retour du professeur sur le travail déposé.'
        : 'Activité non notée : évaluation formative, observation et questionnement oral pendant la séance.'];
  const brutDeroule = [].concat(champ('deroule') ?? derouleAuto(meta, corps, seance));
  const deroule = config.minutageDetaille === true ? brutDeroule : brutDeroule.map(sansMinutage);
  return [
    '=== Contenu détaillé (cahier de textes) ===',
    `Modalités${meta.duree ? ` (${meta.duree})` : ''} : ${champ('modalites') ? brut(champ('modalites')) : `${type}.`}`,
    ...(meta.prerequis ? ['', 'Prérequis :', ...puces(meta.prerequis)] : []),
    ...((champ('objectifs') ?? meta.objectifs) ? ['', 'Objectifs :', ...puces(champ('objectifs') ?? meta.objectifs)] : []),
    ...(deroule.length ? ['', 'Déroulé :', ...puces(deroule)] : []),
    ...(meta.competences ? ['', 'Compétences et connaissances du programme :',
      ...[].concat(meta.competences).map((c) => `- ${c}${libelleBo(c, classe) ? ` : ${libelleBo(c, classe)}` : ''}`)] : []),
    '', ...evaluation,
  ].join('\r\n');
}

// « Travail à faire » d'un travail en autonomie, tiré de la fiche : documents à joindre, consignes, rendu, aide
function travailAFaire(meta, nom) {
  const puces = (v) => [].concat(v ?? []).map((t) => `- ${t}`);
  const documents = [
    `ELEVE_${nom}.pdf (la fiche)`,
    meta.document_reponse ? `REPONSES_${nom}.docx (le document réponse, à ouvrir avec Word ou LibreOffice)` : null,
    ...[].concat(meta.fichiers ?? []).map((f) => path.basename(f)),
  ].filter(Boolean);
  return [
    '=== Travail à faire (à coller dans Pronote) ===',
    meta.titre,
    meta.accroche ?? null,
    '', '📄 Documents joints :', ...puces(documents),
    '', '✏️ Consignes :', ...puces(meta.consignes),
    '', '📤 À rendre :', ...puces(meta.rendu),
    meta.aide ? '' : null, meta.aide ? '💬 Besoin d\'aide ?' : null, ...puces(meta.aide),
  ].filter((l) => l != null).join('\r\n');
}

// Lit, valide et affiche le diagnostic d'un fichier.
export function analyser(fichier, config) {
  const rel = path.relative(RACINE, fichier);
  const doc = lireDocument(fichier);
  let res;
  let seance = null;
  let progression = null;
  let resume = '';

  if (doc.meta.type === 'progression') {
    progression = validerProgression(doc);
    res = { erreurs: progression.erreurs, avertissements: progression.avertissements };
    const seqs = progression.pistes.flatMap((p) => p.sequences);
    resume = ` (${seqs.length} séquences : ${seqs.filter((s) => s.etat === 'fait').length} réalisées, ${seqs.filter((s) => s.etat === 'en-cours').length} en cours)`;
  } else {
    res = valider(doc, config);
    // Évaluation par compétences (champ « grille: »)
    validerGrille(doc.meta, doc.corps).forEach((msg) => res.erreurs.push({ ligne: null, msg }));
    if (!doc.meta.pronote && !['contexte', 'sequence'].includes(doc.meta.type)) res.avertissements.push({ ligne: null, msg: 'Champ « pronote: » absent (titre + description de séance) : texte Pronote construit automatiquement' });
    for (const t of [].concat(doc.meta.pronote ?? [])) {
      if (!t?.titre || !t?.description) res.erreurs.push({ ligne: null, msg: 'Champ « pronote: » : il faut un « titre » et une « description » (1 à 2 lignes)' });
    }
    if (doc.meta.sequence && !dossierSequence(doc.meta, path.basename(fichier, '.md'), config)) {
      const connues = [...indexSequences(config).keys()].filter((k) => k.startsWith(`${dossierClasse(doc.meta, config)}|`)).map((k) => k.split('|')[1]);
      res.erreurs.push({ ligne: null, msg: `sequence « ${doc.meta.sequence} » inconnue dans les progressions de ${dossierClasse(doc.meta, config)} (connues : ${connues.join(', ') || 'aucune'})` });
    }
    const sujets = doc.meta.variantes ?? [null];
    for (const v of sujets) {
      const corps = v ? appliquerSujet(doc.corps, v, sujets) : doc.corps;
      verifierFormules(corps).forEach((e) => res.erreurs.push({ ligne: null, msg: `${v ? `Sujet ${v} — ` : ''}Formule LaTeX « ${e.formule} » : ${e.msg}` }));
    }
    if (doc.meta.type === 'cours') {
      const s = validerSeance(doc, config);
      res.erreurs.push(...s.erreurs);
      res.avertissements.push(...s.avertissements);
      seance = s;
      const pct = s.seance.total ? Math.round((100 * s.tActivite) / s.seance.total) : 0;
      resume = ` (${s.seance.total} min, ${s.seance.etapes.filter((e) => e.type === 'activite').length} activités = ${pct} %, ${s.seance.nbDiapos} diapos)`;
    } else if (estNote(doc.meta)) {
      resume = ` (${res.questions} questions, ${String(res.total).replace('.', ',')} pts${doc.meta.variantes ? `, sujets ${doc.meta.variantes.join(' / ')}` : ''})`;
    }
  }

  const etat = res.erreurs.length ? '✗' : res.avertissements.length ? '!' : '✓';
  console.log(`${etat} ${rel}${resume}`);
  const ligne = (d) => (d.ligne ? `${rel}:${d.ligne} ` : '');
  const tri = (a, b) => (a.ligne ?? 0) - (b.ligne ?? 0);
  res.erreurs.sort(tri).forEach((d) => console.log(`    ERREUR  ${ligne(d)}${d.msg}`));
  res.avertissements.sort(tri).forEach((d) => console.log(`    avert.  ${ligne(d)}${d.msg}`));
  // Tableau de la grille de compétences inséré à la place de « <!-- grille --> » (après validation)
  if (doc.meta.grille) {
    // Séance de cours : le barème (bloc « prof Barème ») a déjà été extrait du corps (fiche prof et déroulé)
    const inserer = (b) => insererGrille(doc.meta, b, doc.corps);
    if (seance?.seance) {
      seance.seance.bareme = seance.seance.bareme.map(inserer);
      seance.seance.avant.prof = seance.seance.avant.prof.map(inserer);
      for (const e of seance.seance.etapes) if (e.prof) e.prof = e.prof.map(inserer);
    }
    doc.corps = insererGrille(doc.meta, doc.corps);
  }
  return { doc, seance, progression, ok: res.erreurs.length === 0 };
}
