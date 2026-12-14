// Évaluation par compétences (champ « grille: » du front matter) :
//   grille:
//     - competence: "Utiliser une liste"        # intitulé court (colonne du tableau)
//       bo: PY.1                                # code officiel, présent dans « competences: »
//       questions: [3]                          # questions qui l'évaluent (chaque question : une seule compétence)
//       acquis: "crée une liste, ajoute, compte" # ce qu'on observe au niveau « acquis »
//       maitrise: "..."                         # facultatif
// Points d'une compétence = somme des points de ses questions.
// Note = somme, pour chaque compétence, de niveau / 3 x points (niveaux 0 à 3), arrondie au demi-point.
// Sorties : tableau de la grille à la place de la ligne « <!-- grille --> » du corps,
// et prof/GRILLE_<nom>.xlsx : une ligne par élève, un niveau par compétence, note calculée.
import fs from 'node:fs';
import path from 'node:path';
import JSZip from 'jszip';
import { reperer, parseArgsQuestion } from './document.mjs';

export const NIVEAUX = ['Non acquis', 'En cours', 'Acquis', 'Maîtrisé'];
export const REPERE = /^<!--\s*grille\s*-->[ \t]*$/m;
const NB_ELEVES = 36;

const fmt = (x) => String(Math.round(x * 100) / 100).replace('.', ',');

// Points de chaque question du corps : Map numéro -> points
function pointsQuestions(corps) {
  const pts = new Map();
  for (const b of reperer(corps).blocs.filter((x) => x.nom === 'question')) {
    const a = parseArgsQuestion(b.args);
    if (a?.numero != null) pts.set(a.numero, a.points ?? 0);
  }
  return pts;
}

// Compétences de la grille avec leurs points
export function competencesGrille(meta, corps) {
  const pts = pointsQuestions(corps);
  return [].concat(meta.grille ?? []).map((c) => ({
    ...c,
    questions: [].concat(c.questions ?? []).map(Number),
    points: [].concat(c.questions ?? []).reduce((s, q) => s + (pts.get(Number(q)) ?? 0), 0),
  }));
}

export function validerGrille(meta, corps) {
  const erreurs = [];
  if (!meta.grille) return erreurs;
  if (!Array.isArray(meta.grille) || !meta.grille.length) return ['Champ « grille: » : liste de compétences attendue'];
  const pts = pointsQuestions(corps);
  const vues = new Map();
  for (const c of meta.grille) {
    if (!c?.competence) erreurs.push('Grille : chaque compétence a besoin d\'un intitulé « competence: »');
    if (!c?.acquis) erreurs.push(`Grille, « ${c?.competence} » : décrire le niveau « acquis: » (ce qu'on observe)`);
    if (c?.bo && !(meta.competences ?? []).map(String).includes(String(c.bo))) erreurs.push(`Grille, « ${c.competence} » : bo « ${c.bo} » absent de « competences: »`);
    const qs = [].concat(c?.questions ?? []);
    if (!qs.length) erreurs.push(`Grille, « ${c?.competence} » : aucune question`);
    for (const q of qs.map(Number)) {
      if (!pts.has(q)) erreurs.push(`Grille, « ${c.competence} » : question ${q} introuvable`);
      if (vues.has(q)) erreurs.push(`Grille : question ${q} rattachée à deux compétences (« ${vues.get(q)} » et « ${c.competence} »)`);
      vues.set(q, c.competence);
    }
  }
  for (const q of pts.keys()) if (!vues.has(q)) erreurs.push(`Grille : la question ${q} n'évalue aucune compétence (la rattacher, ou la sortir des questions notées)`);
  if (!REPERE.test(corps)) erreurs.push('Grille : ajouter la ligne « <!-- grille --> » dans la section Barème (le tableau y est inséré)');
  return erreurs;
}

// Tableau Markdown de la grille, inséré à la place de « <!-- grille --> »
// « source » : le document entier, d'où viennent les points des questions (par défaut, corps lui-même)
export function insererGrille(meta, corps, source = corps) {
  if (!meta.grille || !REPERE.test(corps)) return corps;
  const cs = competencesGrille(meta, source);
  const total = cs.reduce((s, c) => s + c.points, 0);
  const lignes = [
    '| Compétence évaluée | Questions | Non acquis (0) | En cours (⅓) | Acquis (⅔) | Maîtrisé (tout) | Points |',
    '| :--- | :---: | :--- | :--- | :--- | :--- | :---: |',
    ...cs.map((c) => `| **${c.competence}**${c.bo ? ` (${c.bo})` : ''} | ${c.questions.map((q) => `Q${q}`).join(', ')} | rien, ou faux | partiel, ou avec beaucoup d'aide | ${c.acquis} | ${c.maitrise ?? 'acquis seul, du premier coup, et expliqué'} | ${fmt(c.points)} |`),
    `| **Total** | | | | | | **${fmt(total)}** |`,
    '',
    '*Pour chaque compétence, on note un niveau, pas des points question par question : la note de la compétence est la fraction de ses points indiquée en tête de colonne. La note finale est la somme, arrondie au demi-point. Le tableur `GRILLE_` du dossier prof fait le calcul et donne le tableau des compétences par élève.*',
  ];
  return corps.replace(REPERE, lignes.join('\n'));
}

// ---------- Tableur .xlsx (sans dépendance autre que jszip) ----------

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const col = (i) => { let s = ''; for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + ((n - 1) % 26)) + s; return s; };
const txt = (ref, v, st = 0) => `<c r="${ref}" t="inlineStr"${st ? ` s="${st}"` : ''}><is><t xml:space="preserve">${esc(v)}</t></is></c>`;
const num = (ref, v, st = 0) => `<c r="${ref}"${st ? ` s="${st}"` : ''}><v>${v}</v></c>`;
const frm = (ref, f, st = 0) => `<c r="${ref}"${st ? ` s="${st}"` : ''}><f>${esc(f)}</f></c>`;
const vide = (ref, st) => `<c r="${ref}" s="${st}"/>`;
const ligne = (r, cellules, h) => `<row r="${r}"${h ? ` ht="${h}" customHeight="1"` : ''}>${cellules.join('')}</row>`;

// Styles : 0 normal, 1 gras, 2 titre, 3 en-tête (gras, fond, bordure, retour à la ligne), 4 cellule bordée,
// 5 niveau (bordé, centré), 6 note (gras, bordé, centré), 7 pourcentage, 8 italique gris, 9 bordé centré
const STYLES = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<numFmts count="1"><numFmt numFmtId="164" formatCode="0.0"/></numFmts>
<fonts count="4">
<font><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="11"/><name val="Calibri"/></font>
<font><b/><sz val="14"/><name val="Calibri"/></font>
<font><i/><sz val="10"/><color rgb="FF555555"/><name val="Calibri"/></font>
</fonts>
<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>
<fill><patternFill patternType="solid"><fgColor rgb="FFEDE9FE"/><bgColor indexed="64"/></patternFill></fill></fills>
<borders count="2"><border><left/><right/><top/><bottom/><diagonal/></border>
<border><left style="thin"><color rgb="FF999999"/></left><right style="thin"><color rgb="FF999999"/></right><top style="thin"><color rgb="FF999999"/></top><bottom style="thin"><color rgb="FF999999"/></bottom><diagonal/></border></borders>
<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>
<cellXfs count="10">
<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>
<xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="2" fillId="0" borderId="0" xfId="0" applyFont="1"/>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1"/>
<xf numFmtId="0" fontId="0" fillId="0" borderId="1" xfId="0" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="164" fontId="1" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="9" fontId="1" fillId="0" borderId="1" xfId="0" applyNumberFormat="1" applyFont="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
<xf numFmtId="0" fontId="3" fillId="0" borderId="0" xfId="0" applyFont="1" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf>
<xf numFmtId="0" fontId="1" fillId="2" borderId="1" xfId="0" applyFont="1" applyFill="1" applyBorder="1" applyAlignment="1"><alignment horizontal="center"/></xf>
</cellXfs>
<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>
<dxfs count="4">
<dxf><fill><patternFill><bgColor rgb="FFFCA5A5"/></patternFill></fill></dxf>
<dxf><fill><patternFill><bgColor rgb="FFFDE68A"/></patternFill></fill></dxf>
<dxf><fill><patternFill><bgColor rgb="FFBBF7D0"/></patternFill></fill></dxf>
<dxf><fill><patternFill><bgColor rgb="FF4ADE80"/></patternFill></fill></dxf>
</dxfs>
</styleSheet>`;

function feuilleGrille(meta, cs) {
  const n = cs.length;
  const cNote = n + 2; // colonnes : A Nom, B Prénom, C.. compétences, puis Note, puis Acquises
  const cAcq = n + 3;
  const L1 = 6; // première ligne élève
  const LN = L1 + NB_ELEVES - 1;
  const premiere = col(2);
  const derniere = col(n + 1);
  const rows = [];
  rows.push(ligne(1, [txt('A1', `Compétences par élève — ${meta.titre}`, 2)], 22));
  rows.push(ligne(2, [txt('A2', `${meta.niveau ?? ''}${meta.sequence ? ` — ${meta.sequence}` : ''} — ${meta.type === 'evaluation' ? 'évaluation' : meta.type?.toUpperCase()} noté sur ${meta.bareme ?? 20}`, 1)]));
  rows.push(ligne(3, [txt('A3', 'Saisir un niveau par compétence : 0 = non acquis, 1 = en cours, 2 = acquis, 3 = maîtrisé. La note se calcule seule : niveau / 3 × points de la compétence, arrondi au demi-point. Case vide = compétence non évaluée (par exemple, pas eu le temps de la faire en classe) : elle est retirée du calcul et la note est ramenée sur le barème. Un élève qui n\'a pas réussi ou pas répondu a 0, pas une case vide.', 8)], 30));
  rows.push(ligne(4, [txt('A4', 'Nom', 3), txt('B4', 'Prénom', 3),
    ...cs.map((c, i) => txt(`${col(i + 2)}4`, `${c.competence} (${c.questions.map((q) => `Q${q}`).join(', ')})`, 3)),
    txt(`${col(cNote)}4`, `Note /${meta.bareme ?? 20}`, 3), txt(`${col(cAcq)}4`, `Compétences acquises (niveau ≥ 2) /${n}`, 3)], 48));
  rows.push(ligne(5, [txt('A5', 'Points', 9), vide('B5', 9), ...cs.map((c, i) => num(`${col(i + 2)}5`, c.points, 9)),
    frm(`${col(cNote)}5`, `SUM(${premiere}5:${derniere}5)`, 9), num(`${col(cAcq)}5`, n, 9)]));
  for (let r = L1; r <= LN; r++) {
    const plage = `${premiere}${r}:${derniere}${r}`;
    rows.push(ligne(r, [vide(`A${r}`, 4), vide(`B${r}`, 4), ...cs.map((_, i) => vide(`${col(i + 2)}${r}`, 5)),
      // Case vide = compétence non évaluée : retirée du total, note ramenée au barème
      frm(`${col(cNote)}${r}`, `IF(COUNT(${plage})=0,"",ROUND(SUMPRODUCT(${plage},${premiere}$5:${derniere}$5)/3/SUMPRODUCT((${plage}<>"")*${premiere}$5:${derniere}$5)*${meta.bareme ?? 20}*2,0)/2)`, 6),
      frm(`${col(cAcq)}${r}`, `IF(COUNT(${plage})=0,"",COUNTIF(${plage},">=2"))`, 5)]));
  }
  const rBilan = LN + 2;
  rows.push(ligne(rBilan, [txt(`A${rBilan}`, 'Part des élèves évalués qui ont acquis la compétence (niveau ≥ 2)', 1),
    ...cs.map((_, i) => { const c = col(i + 2); return frm(`${c}${rBilan}`, `IF(COUNT(${c}${L1}:${c}${LN})=0,"",COUNTIF(${c}${L1}:${c}${LN},">=2")/COUNT(${c}${L1}:${c}${LN}))`, 7); }),
    frm(`${col(cNote)}${rBilan}`, `IF(COUNT(${col(cNote)}${L1}:${col(cNote)}${LN})=0,"",AVERAGE(${col(cNote)}${L1}:${col(cNote)}${LN}))`, 6)]));
  rows.push(ligne(rBilan + 1, [txt(`A${rBilan + 1}`, 'Dernière case de la ligne : moyenne de la classe.', 8)]));

  const largeurs = [`<col min="1" max="1" width="20" customWidth="1"/>`, `<col min="2" max="2" width="16" customWidth="1"/>`,
    `<col min="3" max="${n + 2}" width="18" customWidth="1"/>`, `<col min="${n + 3}" max="${n + 3}" width="16" customWidth="1"/>`];
  const niveaux = `${premiere}${L1}:${derniere}${LN}`;
  const couleurs = [0, 1, 2, 3].map((v, k) => `<cfRule type="cellIs" dxfId="${k}" priority="${k + 1}" operator="equal"><formula>${v}</formula></cfRule>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheetViews><sheetView workbookViewId="0"><pane xSplit="2" ySplit="5" topLeftCell="C6" activePane="bottomRight" state="frozen"/></sheetView></sheetViews>
<cols>${largeurs.join('')}</cols>
<sheetData>${rows.join('')}</sheetData>
<mergeCells count="2"><mergeCell ref="A3:${col(cAcq)}3"/><mergeCell ref="A${rBilan + 1}:${col(cAcq)}${rBilan + 1}"/></mergeCells>
<conditionalFormatting sqref="${niveaux}">${couleurs}</conditionalFormatting>
<dataValidations count="1"><dataValidation type="whole" allowBlank="1" showErrorMessage="1" errorTitle="Niveau" error="Niveau de 0 à 3 : 0 non acquis, 1 en cours, 2 acquis, 3 maîtrisé" sqref="${niveaux}"><formula1>0</formula1><formula2>3</formula2></dataValidation></dataValidations>
<pageMargins left="0.4" right="0.4" top="0.5" bottom="0.5" header="0.3" footer="0.3"/>
<pageSetup orientation="landscape" paperSize="9" fitToHeight="0"/>
</worksheet>`;
}

function feuilleCriteres(cs) {
  const rows = [ligne(1, [txt('A1', 'Ce que l\'on observe pour chaque niveau', 2)], 22),
    ligne(3, ['Compétence', 'Code BO', 'Questions', 'Points', 'Acquis (2)', 'Maîtrisé (3)'].map((t, i) => txt(`${col(i)}3`, t, 3)), 20)];
  cs.forEach((c, k) => {
    const r = 4 + k;
    rows.push(ligne(r, [txt(`A${r}`, c.competence, 4), txt(`B${r}`, c.bo ?? '', 5), txt(`C${r}`, c.questions.map((q) => `Q${q}`).join(', '), 5),
      num(`D${r}`, c.points, 5), txt(`E${r}`, c.acquis ?? '', 4), txt(`F${r}`, c.maitrise ?? 'acquis seul, du premier coup, et expliqué', 4)]));
  });
  const r = 5 + cs.length;
  rows.push(ligne(r, [txt(`A${r}`, 'Non acquis (0) : rien, ou faux. En cours (1) : partiel, ou avec beaucoup d\'aide.', 8)]));
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">
<cols><col min="1" max="1" width="34" customWidth="1"/><col min="2" max="4" width="11" customWidth="1"/><col min="5" max="6" width="50" customWidth="1"/></cols>
<sheetData>${rows.join('')}</sheetData>
</worksheet>`;
}

export async function genererGrilleXlsx(meta, corps, cible) {
  const cs = competencesGrille(meta, corps);
  const zip = new JSZip();
  zip.file('[Content_Types].xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
<Default Extension="xml" ContentType="application/xml"/>
<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>
<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/worksheets/sheet2.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>
<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>
</Types>`);
  zip.file('_rels/.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>
</Relationships>`);
  zip.file('xl/workbook.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">
<sheets><sheet name="Grille" sheetId="1" r:id="rId1"/><sheet name="Critères" sheetId="2" r:id="rId2"/></sheets>
<calcPr calcId="191029" fullCalcOnLoad="1"/>
</workbook>`);
  zip.file('xl/_rels/workbook.xml.rels', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/>
<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet2.xml"/>
<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>
</Relationships>`);
  zip.file('xl/styles.xml', STYLES);
  zip.file('xl/worksheets/sheet1.xml', feuilleGrille(meta, cs));
  zip.file('xl/worksheets/sheet2.xml', feuilleCriteres(cs));
  fs.mkdirSync(path.dirname(cible), { recursive: true });
  fs.writeFileSync(cible, await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' }));
}
