// Progressions annuelles (type: progression).
//
// Une progression = des « pistes » (créneaux horaires d'une classe) sur lesquelles des séquences
// s'enchaînent semaine après semaine. Les dates sont calculées à partir du calendrier scolaire :
// seules comptent les semaines où au moins un créneau de la piste tombe un jour de classe.
// Ce qui est réalisé (debut / fin réels, etat) fige le passé ; le reste se recale automatiquement.
import fs from 'node:fs';
import path from 'node:path';
import * as yaml from 'js-yaml';
import { md, esc } from './markdown.mjs';
import { page, RACINE } from './render.mjs';
import { lireDocument } from './document.mjs';

const JOURS = { lundi: 1, mardi: 2, mercredi: 3, jeudi: 4, vendredi: 5 };
const ETATS = { fait: 'Réalisée', 'en-cours': 'En cours', prevu: 'Prévue' };
const JOUR_MS = 864e5;

// ---------- Dates (UTC, sans heure) ----------
export const date = (v) => (v instanceof Date ? new Date(Date.UTC(v.getUTCFullYear(), v.getUTCMonth(), v.getUTCDate())) : new Date(`${String(v).slice(0, 10)}T00:00:00Z`));
const iso = (d) => d.toISOString().slice(0, 10);
const plus = (d, n) => new Date(d.getTime() + n * JOUR_MS);
const lundi = (d) => plus(d, -((d.getUTCDay() + 6) % 7));
const fr = (d, opts = { day: 'numeric', month: 'short' }) => d.toLocaleDateString('fr-FR', { ...opts, timeZone: 'UTC' });
const frLong = (d) => fr(d, { day: 'numeric', month: 'long', year: 'numeric' });
const inline = (t) => md.renderInline(String(t ?? ''), { cible: 'prof' });
const lireYaml = (rel) => yaml.load(fs.readFileSync(path.join(RACINE, rel), 'utf8'));
const fmtH = (h) => String(Math.round(h * 10) / 10).replace('.', ',');

// ---------- Calendrier ----------
export function calendrier(fichier, finCours) {
  const c = lireYaml(fichier);
  const rentree = date(c.rentree);
  const finAnnee = date(c.fin_annee);
  const fin = date(finCours ?? c.fin_annee); // dernier jour de cours de la classe
  const vacances = (c.vacances ?? []).map((v) => ({ ...v, du: date(v.du), au: date(v.au) }));
  const feries = (c.feries ?? []).map((f) => ({ ...f, date: date(f.date) }));
  const evenements = (c.evenements ?? []).map((e) => ({ ...e, du: date(e.du ?? e.date), au: date(e.au ?? e.date) }));
  const enVacances = (d) => vacances.find((v) => d >= v.du && d <= v.au);
  const ferie = (d) => feries.find((f) => +f.date === +d);
  const ecole = (d) => d >= rentree && d <= fin && d.getUTCDay() >= 1 && d.getUTCDay() <= 5 && !enVacances(d) && !ferie(d);

  const semaines = [];
  // La frise couvre toute l'année scolaire ; après « fin_cours », les semaines n'ont plus de cours.
  for (let l = lundi(rentree); l <= finAnnee; l = plus(l, 7)) {
    const jours = [1, 2, 3, 4, 5].filter((j) => ecole(plus(l, j - 1)));
    const vac = [0, 1, 2, 3, 4].map((k) => enVacances(plus(l, k))).find(Boolean);
    const fer = [0, 1, 2, 3, 4].map((k) => ferie(plus(l, k))).filter(Boolean);
    semaines.push({ lundi: l, jours, vacances: !jours.length && vac ? vac.nom : null, feries: fer, apres: l > fin });
  }
  return { ...c, rentree, fin, vacances, feries, evenements, semaines };
}

// Heures d'une piste pendant une semaine donnée.
// annulees : dates (ISO) des séances annulées pour cette piste (grève, sortie, bac blanc…).
function capacite(piste, sem, annulees = new Set()) {
  let h = 0;
  for (const c of piste.creneaux ?? []) {
    const j = c.jour ? JOURS[String(c.jour).toLowerCase()] : null;
    const jourCours = j ? plus(sem.lundi, j - 1) : sem.lundi;
    if (c.du && jourCours < date(c.du)) continue;
    if (c.au && jourCours > date(c.au)) continue;
    if (j ? annulees.has(iso(jourCours)) : [0, 1, 2, 3, 4].some((k) => annulees.has(iso(plus(sem.lundi, k))))) continue;
    const ouvert = j ? sem.jours.includes(j) : sem.jours.length >= 3;
    if (ouvert) h += Number(c.heures) * (c.frequence ?? 1);
  }
  return h;
}

// Un créneau de la piste est-il en vigueur cette semaine (indépendamment des jours fériés) ?
function actif(piste, sem) {
  return (piste.creneaux ?? []).some((c) => {
    const vendredi = plus(sem.lundi, 4);
    return !(c.du && vendredi < date(c.du)) && !(c.au && sem.lundi > date(c.au));
  });
}

// ---------- Chargement ----------
export function charger(doc) {
  const m = doc.meta;
  if (m.regroupe) return chargerGroupe(doc);
  const erreurs = [];
  const avert = [];
  const cal = calendrier(m.calendrier ?? 'referentiels/calendrier_2026-2027.yaml', m.fin_cours);
  const programme = m.programme ? lireYaml(m.programme) : { groupes: [], competences: [] };
  const catalogue = m.catalogue ? lireYaml(m.catalogue) : { sequences: [] };
  const parId = new Map((catalogue.sequences ?? []).map((s) => [s.id, s]));
  const items = new Map(programme.groupes.flatMap((g) => g.items.map((i) => [String(i.id), { ...i, groupe: g }])));
  const competences = new Map((programme.competences ?? []).map((c) => [c.id, c]));
  // Séquences de rechange du catalogue : mêmes contrôles que les séquences prévues
  for (const s of (catalogue.sequences ?? []).filter((x) => x.rechange)) {
    for (const r of s.programme ?? []) if (!items.has(String(r))) erreurs.push({ ligne: null, msg: `Rechange ${s.id} : élément de programme « ${r} » inconnu dans ${m.programme}` });
    for (const r of s.competences ?? []) if (competences.size && !competences.has(r)) erreurs.push({ ligne: null, msg: `Rechange ${s.id} : compétence « ${r} » inconnue dans ${m.programme}` });
  }

  // Pistes propres à la classe + pistes partagées décrites dans le catalogue (ex. heure commune D2+D3)
  const pistes = (m.pistes ?? []).map((p) => {
    if (!p.partagee) return { ...p, sequences: [] };
    const commune = catalogue.pistes_partagees?.[p.id];
    if (!commune) { erreurs.push({ ligne: null, msg: `Piste partagée « ${p.id} » absente du catalogue` }); return { ...p, sequences: [] }; }
    return { ...commune, ...p, sequences: [], planning: commune.sequences ?? [] };
  });
  const parPiste = new Map(pistes.map((p) => [p.id, p]));

  const ajouter = (entree, piste) => {
    const base = entree.ref ? parId.get(entree.ref) : {};
    if (entree.ref && !base) { erreurs.push({ ligne: null, msg: `Séquence « ${entree.ref} » absente du catalogue` }); return; }
    const s = { ...base, ...entree, id: entree.id ?? entree.ref ?? base.id };
    s.etat = s.etat ?? 'prevu';
    if (!ETATS[s.etat]) erreurs.push({ ligne: null, msg: `${s.id} : état « ${s.etat} » inconnu (fait, en-cours, prevu)` });
    for (const r of s.programme ?? []) if (!items.has(String(r))) erreurs.push({ ligne: null, msg: `${s.id} : élément de programme « ${r} » inconnu dans ${m.programme}` });
    for (const r of s.competences ?? []) if (competences.size && !competences.has(r)) erreurs.push({ ligne: null, msg: `${s.id} : compétence « ${r} » inconnue dans ${m.programme}` });
    piste.sequences.push(s);
  };
  for (const p of pistes) for (const e of p.planning ?? []) ajouter(e, p);
  for (const e of m.sequences ?? []) {
    const p = parPiste.get(e.piste ?? pistes[0]?.id);
    if (!p) { erreurs.push({ ligne: null, msg: `${e.ref ?? e.id} : piste « ${e.piste} » inconnue` }); continue; }
    ajouter(e, p);
  }

  const aujourdhui = date(m.date_etat ?? new Date());
  for (const p of pistes) {
    const annulees = new Set((m.annulations ?? []).filter((a) => !a.piste || a.piste === p.id).map((a) => iso(date(a.date))));
    placer(p, cal, aujourdhui, avert, annulees);
  }
  return { m, cal, programme, items, competences, pistes, aujourdhui, erreurs, avertissements: avert, catalogue, hors: m.hors_perimetre ?? [] };
}

// Progression groupée (champ « regroupe: [PROGRESSION_A, PROGRESSION_B…] ») : une seule frise
// pour plusieurs classes. Chaque classe est calculée avec ses propres annulations ; une piste
// partagée (heure commune) n'apparaît qu'une fois.
function chargerGroupe(doc) {
  const m = doc.meta;
  const dossier = path.dirname(doc.fichier);
  const erreurs = [];
  const avert = [];
  const sous = [].concat(m.regroupe).map((nom) => {
    const fichier = path.join(dossier, `${nom}.md`);
    if (!fs.existsSync(fichier)) { erreurs.push({ ligne: null, msg: `regroupe : « ${nom} » introuvable dans ${path.relative(RACINE, dossier)}` }); return null; }
    const d = lireDocument(fichier);
    return { nom, m: d.meta, p: charger(d) };
  }).filter(Boolean);
  const pistes = [];
  const partagees = new Map();
  for (const s of sous) {
    const qui = s.m.classe ?? s.nom;
    s.p.erreurs.forEach((e) => erreurs.push({ ...e, msg: `${qui} — ${e.msg}` }));
    s.p.avertissements.forEach((a) => { if (!avert.some((x) => x.msg === a.msg)) avert.push(a); });
    for (const pi of s.p.pistes) {
      const piste = { ...pi, classes: [qui], profondeur: s.m.profondeur ?? 'socle' };
      if (!pi.partagee) pistes.push(piste);
      else if (partagees.has(pi.id)) partagees.get(pi.id).classes.push(qui);
      else partagees.set(pi.id, piste);
    }
  }
  pistes.push(...partagees.values());
  const base = sous[0]?.p ?? charger({ ...doc, meta: { ...m, regroupe: undefined, pistes: [] } });
  const catalogue = m.catalogue ? lireYaml(m.catalogue) : base.catalogue;
  // « Hors périmètre » d'une classe : gardé seulement si aucune autre piste du groupe ne le couvre
  const couverts = new Set(pistes.flatMap((pi) => pi.sequences.flatMap((s) => (s.programme ?? []).map(String))));
  const hors = sous.flatMap((s) => (s.m.hors_perimetre ?? []).map((h) => ({ ...h, items: (h.items ?? []).filter((i) => !couverts.has(String(i))), raison: `${s.m.classe} : ${h.raison}` })))
    .filter((h) => h.items.length);
  return { m, cal: base.cal, programme: base.programme, items: base.items, competences: base.competences, pistes, aujourdhui: base.aujourdhui, erreurs, avertissements: avert, catalogue, hors, sous, groupe: true };
}

// Place les séquences d'une piste sur le calendrier.
function placer(piste, cal, aujourdhui, avert, annulees) {
  const S = cal.semaines;
  const cap = S.map((s) => capacite(piste, s, annulees));
  const indexDe = (d) => S.findIndex((s) => +s.lundi === +lundi(date(d)));
  const prochaine = (k) => { while (k < S.length && !cap[k]) k++; return k; };
  let curseur = prochaine(0);

  for (const s of piste.sequences) {
    let debut = s.debut ? indexDe(s.debut) : prochaine(curseur);
    if (s.debut && debut < 0) avert.push({ ligne: null, msg: `${s.id} : date de début hors calendrier` });
    debut = Math.max(debut, 0);
    let fin;
    if (s.fin) fin = indexDe(s.fin);
    else if (s.semaines === 'fin') {
      // jusqu'au dernier créneau de la piste
      fin = debut;
      for (let k = debut; k < S.length; k++) if (cap[k]) fin = k;
      s.manque = 0;
    } else {
      let n = Number(s.semaines ?? 1);
      fin = debut - 1;
      for (let k = debut; k < S.length && n > 0; k++) { fin = k; if (cap[k]) n--; }
      s.manque = n; // semaines qui ne tiennent plus avant la fin des cours
    }
    s.iDebut = debut;
    s.iFin = Math.min(fin, S.length - 1);
    // Dates réelles : premier et dernier jour de cours des semaines occupées
    s.dateDebut = S[debut] ? plus(S[debut].lundi, (S[debut].jours[0] ?? 1) - 1) : null;
    s.dateFin = S[s.iFin] ? plus(S[s.iFin].lundi, (S[s.iFin].jours.at(-1) ?? 5) - 1) : cal.fin;
    s.semainesEff = cap.slice(debut, s.iFin + 1).filter(Boolean).length;
    s.heures = cap.slice(debut, s.iFin + 1).reduce((a, b) => a + b, 0);
    curseur = prochaine(s.iFin + 1);

    if (s.manque > 0) avert.push({ ligne: null, msg: `${piste.nom ?? piste.id} — ${s.id} : il manque ${s.manque} semaine(s) avant la fin des cours` });
    if (s.etat === 'prevu' && s.dateDebut && s.dateDebut < lundi(aujourdhui)) avert.push({ ligne: null, msg: `${s.id} devait commencer le ${fr(s.dateDebut)} : passer en « en-cours » ou recaler` });
    if (s.etat === 'en-cours' && s.dateFin < aujourdhui && !s.fin) avert.push({ ligne: null, msg: `${s.id} devait se terminer le ${fr(s.dateFin)} : indiquer « fin » ou passer en « fait »` });
  }
  piste.capacites = cap;
  piste.heuresTotal = cap.reduce((a, b) => a + b, 0);
}

export function validerProgression(doc) {
  const p = charger(doc);
  const m = doc.meta;
  for (const champ of ['titre', 'classe', 'niveau', m.regroupe ? 'regroupe' : 'pistes']) if (!m[champ]) p.erreurs.push({ ligne: null, msg: `Front matter : champ « ${champ} » manquant` });
  // Couverture du programme
  const couverts = new Set(p.pistes.flatMap((pi) => pi.sequences.flatMap((s) => (s.programme ?? []).map(String))));
  const hors = new Set(p.hors.flatMap((h) => h.items ?? []).map(String));
  const manquants = [...p.items.keys()].filter((k) => !couverts.has(k) && !hors.has(k));
  if (manquants.length) p.avertissements.push({ ligne: null, msg: `Programme non couvert : ${manquants.join(', ')}` });
  return p;
}

// ---------------------------------------------------------------------------
// Rendu
// ---------------------------------------------------------------------------

function gantt(p) {
  const S = p.cal.semaines;
  const n = S.length;
  const cols = `grid-template-columns: 34mm repeat(${n}, 1fr)`;
  const cellules = [];
  // Mois
  let k = 0;
  while (k < n) {
    const mois = S[k].lundi.getUTCMonth();
    let f = k;
    while (f + 1 < n && S[f + 1].lundi.getUTCMonth() === mois) f++;
    cellules.push(`<div class="g-mois" style="grid-row:1;grid-column:${k + 2}/${f + 3}">${fr(S[k].lundi, { month: 'short' })}</div>`);
    k = f + 1;
  }
  S.forEach((s, i) => {
    const cls = s.vacances ? 'g-sem g-vac' : s.feries.length ? 'g-sem g-ferie' : 'g-sem';
    cellules.push(`<div class="${cls}" style="grid-row:2;grid-column:${i + 2}" title="Semaine du ${fr(s.lundi)}">${s.lundi.getUTCDate()}</div>`);
  });

  // Fonds (vacances) et pistes
  const lignes = p.pistes.length;
  const premApres = S.findIndex((s) => s.apres);
  if (premApres >= 0) cellules.push(`<div class="g-fond-fin" style="grid-row:3/${3 + lignes};grid-column:${premApres + 2}/${n + 2}"><span>Fin des cours</span></div>`);
  S.forEach((s, i) => {
    if (s.vacances) cellules.push(`<div class="g-fond-vac" style="grid-row:3/${3 + lignes};grid-column:${i + 2}"><span>${i === S.findIndex((x) => x.vacances === s.vacances) ? esc(s.vacances) : ''}</span></div>`);
  });
  p.pistes.forEach((pi, r) => {
    const row = 3 + r;
    cellules.push(`<div class="g-piste" style="grid-row:${row};grid-column:1"><strong>${esc(pi.nom ?? pi.id)}</strong><small>${esc(pi.resume ?? '')}</small></div>`);
    pi.capacites.forEach((c, i) => { if (!c && !S[i].vacances && !S[i].apres && actif(pi, S[i])) cellules.push(`<div class="g-vide" style="grid-row:${row};grid-column:${i + 2}"></div>`); });
    for (const s of pi.sequences) {
      if (s.iDebut == null || s.iFin < s.iDebut) continue;
      // Une barre par bloc de semaines de cours : la séquence s'interrompt pendant les vacances
      const blocs = [];
      for (let k = s.iDebut; k <= s.iFin; k++) {
        if (S[k].vacances || S[k].apres) continue;
        const dernier = blocs.at(-1);
        if (dernier && dernier[1] === k - 1) dernier[1] = k; else blocs.push([k, k]);
      }
      // Le titre va sur le plus long morceau ; les autres ne portent que l'identifiant
      const principal = blocs.reduce((m, [a, b], j) => (b - a > blocs[m][1] - blocs[m][0] ? j : m), 0);
      blocs.forEach(([a, b], j) => {
        const coupe = (j > 0 ? ' g-suite' : '') + (j < blocs.length - 1 ? ' g-coupee' : '');
        const etiquette = j === principal ? `<b>${esc(s.id)}</b><span>${esc(s.court ?? s.titre)}</span>` : `<b>${esc(s.id)}</b>`;
        cellules.push(`<div class="g-barre etat-${s.etat}${coupe}" style="grid-row:${row};grid-column:${a + 2}/${b + 3};--c:${s.couleur ?? 'var(--accent)'}" title="${esc(s.titre)}">${etiquette}</div>`);
      });
    }
  });

  // Examens
  const rowEx = 3 + lignes;
  cellules.push(`<div class="g-piste g-piste-ex" style="grid-row:${rowEx};grid-column:1">Examens</div>`);
  for (const e of p.cal.evenements) {
    const a = S.findIndex((s) => +s.lundi === +lundi(e.du));
    const b = S.findIndex((s) => +s.lundi === +lundi(e.au));
    if (a < 0) continue;
    cellules.push(`<div class="g-examen" style="grid-row:${rowEx};grid-column:${a + 2}/${(b < 0 ? n - 1 : b) + 3}" title="${esc(e.nom)}">${esc(e.court ?? e.nom)}</div>`);
  }

  // Aujourd'hui
  const ia = S.findIndex((s) => +s.lundi === +lundi(p.aujourdhui));
  if (ia >= 0) {
    const frac = ((p.aujourdhui.getUTCDay() + 6) % 7) / 7;
    cellules.push(`<div class="g-auj" style="grid-row:1/${rowEx + 1};grid-column:${ia + 2};--x:${frac * 100}%"><span>${fr(p.aujourdhui)}</span></div>`);
  }
  return `<div class="gantt" style="${cols}">${cellules.join('')}</div>
  <div class="g-legende"><span class="l-fait">Réalisée</span><span class="l-en-cours">En cours</span><span class="l-prevu">Prévue</span><span class="l-vac">Vacances</span><span class="l-vide">Pas de cours (férié, pont, séance annulée)</span><span class="l-auj">Aujourd'hui</span></div>`;
}

const badge = (e) => `<span class="badge etat-${e}">${ETATS[e]}</span>`;

function carteSequence(p, s, prof, occurrences = null) {
  const prog = (s.programme ?? []).map((r) => { const it = p.items.get(String(r)); return `<li><b>${esc(r)}</b> ${it ? esc(it.contenu) : ''}</li>`; }).join('');
  const comp = (s.competences ?? []).map((c) => `<li><b>${esc(c)}</b> ${esc(p.competences.get(c)?.texte ?? '')}</li>`).join('');
  const act = s.activites ?? {};
  const listes = Array.isArray(act) ? act : [...(act.socle ?? []), ...(prof === 'approfondi' ? (act.approfondissement ?? []).map((a) => `**[approfondissement]** ${a}`) : [])];
  const dates = (x) => `${x.dateDebut ? `${fr(x.dateDebut)} → ${fr(x.dateFin)}` : ''} · ${x.semainesEff} sem. · ${fmtH(x.heures)} h`;
  const etat = occurrences?.length ? (occurrences.some((o) => o.s.etat === 'en-cours') ? 'en-cours' : occurrences.every((o) => o.s.etat === 'fait') ? 'fait' : 'prevu') : s.etat;
  const calendrier = occurrences?.length ? `<table class="seq-classes"><tbody>${occurrences.map((o) => `<tr><td>${esc(o.pi.nom ?? o.pi.id)}</td><td>${badge(o.s.etat)}</td><td>${dates(o.s)}</td></tr>`).join('')}</tbody></table>` : '';
  return `<section class="seq etat-${etat}">
        <header class="seq-tete" style="--c:${s.couleur ?? 'var(--accent)'}">
          <span class="seq-id">${esc(s.id)}</span>
          <span class="seq-titre">${esc(s.titre)}</span>
          ${occurrences ? '' : `${badge(s.etat)}<span class="seq-dates">${dates(s)}</span>`}
        </header>
        ${calendrier}
        <div class="seq-corps">
          <div class="seq-col">
            ${s.theme ? `<p class="seq-theme">${inline(s.theme)}</p>` : ''}
            ${s.problematique ? `<p class="seq-pb">${inline(s.problematique)}</p>` : ''}
            ${prog ? `<h4>Programme (BO)</h4><ul class="seq-bo">${prog}</ul>` : ''}
            ${comp ? `<h4>Compétences</h4><ul class="seq-bo">${comp}</ul>` : ''}
          </div>
          <div class="seq-col">
            ${listes.length ? `<h4>Activités</h4><ul>${listes.map((a) => `<li>${inline(a)}</li>`).join('')}</ul>` : ''}
            ${s.outils ? `<h4>Outils</h4><p>${inline([].concat(s.outils).join(' · '))}</p>` : ''}
            ${s.evaluation ? `<h4>Évaluation</h4><p>${inline(s.evaluation)}</p>` : ''}
            ${s.ressources ? `<h4>Ressources du dossier</h4><p>${inline([].concat(s.ressources).join(' · '))}</p>` : ''}
            ${s.note ? `<p class="seq-note">${inline(s.note)}</p>` : ''}
          </div>
        </div>
      </section>`;
}

function ficheSequences(p) {
  if (p.groupe) {
    // Une seule carte par séquence, quelle que soit la classe ; ses dates classe par classe
    const parId = new Map();
    for (const pi of p.pistes) for (const s of pi.sequences) { if (!parId.has(s.id)) parId.set(s.id, []); parId.get(s.id).push({ pi, s }); }
    return [...parId.values()].map((occ) => carteSequence(p, occ[0].s, occ.some((o) => o.pi.profondeur === 'approfondi') ? 'approfondi' : 'socle', occ)).join('');
  }
  const prof = p.m.profondeur ?? 'socle';
  return p.pistes.map((pi) => `
    <h2>${esc(pi.nom ?? pi.id)}${pi.resume ? ` <small>— ${esc(pi.resume)}</small>` : ''}</h2>
    ${pi.sequences.map((s) => carteSequence(p, s, prof)).join('')}`).join('');
}

// Séquences de rechange du catalogue (« rechange: true ») : ce qu'elles apportent, et ce que
// la progression perdrait si elles remplaçaient une séquence prévue, classe par classe.
function rechange(p) {
  const liste = (p.catalogue?.sequences ?? []).filter((s) => s.rechange);
  if (!liste.length) return '';
  const classes = p.sous ?? [{ m: p.m, p }];
  const progDe = (s) => new Set((s?.programme ?? []).map(String));
  const parId = new Map((p.catalogue.sequences ?? []).map((s) => [s.id, s]));
  const codes = (ids) => ids.map((i) => `<b title="${esc(p.items.get(i)?.contenu ?? '')}">${esc(i)}</b>`).join(', ');
  // Pour chaque classe qui a X au programme : éléments de X que R ne couvre pas et qu'aucune autre séquence de la classe ne couvre
  const bilan = (r, x) => {
    const perdus = new Map();
    let concernees = 0;
    for (const c of classes) {
      const seqs = c.p.pistes.flatMap((pi) => pi.sequences);
      if (!seqs.some((s) => s.id === x)) continue;
      concernees++;
      const ailleurs = new Set(seqs.filter((s) => s.id !== x).flatMap((s) => (s.programme ?? []).map(String)));
      for (const i of progDe(parId.get(x))) if (!progDe(r).has(i) && !ailleurs.has(i)) perdus.set(i, [...(perdus.get(i) ?? []), c.m.classe]);
    }
    if (!concernees) return `<li><b>à la place de ${esc(x)}</b> : aucune classe ne l'a encore au programme.</li>`;
    const lignes = [...perdus.entries()].map(([i, qui]) => `${codes([i])}${qui.length < concernees ? ` (${qui.map(esc).join(', ')})` : ''}`);
    return `<li><b>à la place de ${esc(x)}</b> : ${lignes.length ? `ne seraient plus traités ${lignes.join(', ')}` : 'rien du programme ne serait perdu'}.</li>`;
  };
  const nouveaux = (r) => {
    const couverts = new Set(p.pistes.flatMap((pi) => pi.sequences.flatMap((s) => (s.programme ?? []).map(String))));
    return [...progDe(r)].filter((i) => !couverts.has(i));
  };
  const tableau = `<table class="rechange-tab"><thead><tr><th>Séquence</th><th>Problématique</th><th>Durée</th><th>Peut remplacer</th><th>Programme (BO)</th></tr></thead><tbody>${liste.map((r) => `<tr>
    <td style="--c:${r.couleur ?? 'var(--accent)'}"><span class="seq-id">${esc(r.id)}</span> ${esc(r.court ?? r.titre)}</td>
    <td>${inline(r.problematique ?? '')}</td><td>${esc(String(r.semaines ?? '?'))} sem.</td>
    <td>${esc([].concat(r.remplace ?? []).join(', '))}</td><td>${codes((r.programme ?? []).map(String))}</td></tr>`).join('')}</tbody></table>`;
  const cartes = liste.map((r) => {
    const n = nouveaux(r);
    const echange = `<div class="rechange-bilan">
      ${r.pourquoi ? `<p><b>Pourquoi elle :</b> ${inline(r.pourquoi)}</p>` : ''}
      ${n.length ? `<p><b>Éléments du programme qu'aucune séquence prévue ne traite encore :</b> ${codes(n)}.</p>` : ''}
      ${[].concat(r.remplace ?? []).length ? `<p><b>Si on l'échange :</b></p><ul>${[].concat(r.remplace).map((x) => bilan(r, x)).join('')}</ul>` : ''}
    </div>`;
    return carteSequence(p, { ...r, etat: 'prevu' }, 'approfondi', []).replace('</header>', `<span class="seq-dates">${esc(String(r.semaines ?? '?'))} semaines conseillées</span></header>${echange}`);
  }).join('');
  return `<p class="rechange-intro">Séquences prêtes à prendre la place d'une séquence prévue, par exemple si un collègue traite déjà le sujet avec une classe. Toutes s'appuient sur le programme officiel et sur les outils du labo (simulation). Pour échanger : dans la progression de la classe, remplacer <code>{ ref: T3, semaines: 6 }</code> par <code>{ ref: R3, semaines: 5 }</code> (ou demander « /progression les D1 font R3 à la place de T3 ») ; les dates suivantes se recalent seules.</p>
  ${tableau}${cartes}`;
}

function couverture(p) {
  const toutes = p.pistes.flatMap((pi) => pi.sequences);
  const parId = new Map();
  for (const s of toutes) if (!parId.has(s.id)) parId.set(s.id, s);
  const rangEtat = { fait: 3, 'en-cours': 2, prevu: 1 };
  // Dans un document groupé, une séquence prend l'état le plus avancé atteint dans une classe
  for (const s of toutes) if (rangEtat[s.etat] > rangEtat[parId.get(s.id).etat]) parId.set(s.id, { ...parId.get(s.id), etat: s.etat });
  const seqs = [...parId.values()];
  const hors = new Map(p.hors.flatMap((h) => (h.items ?? []).map((i) => [String(i), h.raison])));
  const rang = { fait: 3, 'en-cours': 2, prevu: 1 };
  const lignes = p.programme.groupes.map((g) => {
    const rows = g.items.map((it) => {
      const qui = seqs.filter((s) => (s.programme ?? []).map(String).includes(String(it.id)));
      const meilleur = qui.reduce((a, s) => (rang[s.etat] > (rang[a] ?? 0) ? s.etat : a), null);
      const statut = qui.length ? badge(meilleur) : hors.has(String(it.id)) ? `<span class="badge hors" title="${esc(hors.get(String(it.id)))}">Hors périmètre</span>` : '<span class="badge manque">Non couvert</span>';
      const cases = seqs.map((s) => `<td class="c-case">${qui.includes(s) ? `<span class="pt etat-${s.etat}"></span>` : ''}</td>`).join('');
      const capa = it.capacites ? `<div class="c-capa">${it.capacites.map(esc).join('<br>')}</div>` : '';
      return `<tr><td class="c-item"><b>${esc(it.id)}</b> ${esc(it.contenu)}${capa}</td>${cases}<td class="c-statut">${statut}</td></tr>`;
    }).join('');
    return `<tr class="c-groupe"><td colspan="${seqs.length + 2}">${esc(g.titre)}</td></tr>${rows}`;
  }).join('');
  const raisons = p.hors.map((h) => `<li><b>${esc((h.items ?? []).join(', '))}</b> : ${inline(h.raison)}</li>`).join('');
  return `<table class="couverture">
    <thead><tr><th>Programme officiel — ${esc(p.programme.reference ?? '')}</th>${seqs.map((s) => `<th class="c-case" title="${esc(s.titre)}">${esc(s.id)}</th>`).join('')}<th>Statut</th></tr></thead>
    <tbody>${lignes}</tbody></table>
    ${raisons ? `<div class="c-hors"><b>Hors périmètre de mes créneaux :</b><ul>${raisons}</ul></div>` : ''}`;
}

// « partage: true » : version à transmettre, sans journal interne ni séquences de rechange
export function rendreProgression(doc, p, config) {
  const m = doc.meta;
  const seqs = p.pistes.flatMap((pi) => pi.sequences.map((s) => ({ ...s, piste: pi })));
  const nb = (e) => seqs.filter((s) => s.etat === e).length;
  const hFaites = p.pistes.reduce((t, pi) => t + pi.capacites.reduce((a, c, i) => a + (p.cal.semaines[i].lundi <= lundi(p.aujourdhui) ? c : 0), 0), 0);
  const hTotal = p.pistes.reduce((t, pi) => t + pi.heuresTotal, 0);
  const semRest = p.cal.semaines.filter((s) => s.lundi > p.aujourdhui && s.jours.length).length;

  const creneaux = p.pistes.map((pi) => `<li><b>${esc(pi.nom ?? pi.id)}</b> : ${(pi.creneaux ?? []).map((c) => esc(c.libelle ?? `${c.jour ?? ''} ${fmtH(c.heures)} h`)).join(' ; ')}</li>`).join('');
  const annulDe = (mm) => (mm.annulations ?? []).map((a) => ({ date: a.date, texte: `Séance annulée${a.piste ? ` (${a.piste})` : ''} : ${a.raison ?? 'sans motif précisé'}` }));
  // Document groupé : journaux de toutes les classes, chaque ligne précédée de la classe
  const entrees = p.groupe
    ? p.sous.flatMap((s) => [...(s.m.journal ?? []), ...annulDe(s.m)].map((j) => ({ ...j, texte: `**${s.m.classe}** — ${j.texte}` })))
    : [...(m.journal ?? []), ...annulDe(m)];
  const journal = entrees.slice().sort((a, b) => date(b.date) - date(a.date))
    .map((j) => `<tr><td class="j-date">${fr(date(j.date), { day: 'numeric', month: 'short', year: 'numeric' })}</td><td>${inline(j.texte)}</td></tr>`).join('');
  const corps = doc.corps.trim() ? md.render(doc.corps, { cible: 'prof' }) : '';
  const principes = (p.programme.principes ?? []).map((x) => `<li>${esc(x)}</li>`).join('');

  const html = `
  <header class="doc-entete">
    <div class="doc-entete-texte">
      <div class="doc-bandeau"><span>${esc(config.etablissement)} — ${esc(p.cal.annee)} — zone ${esc(String(p.cal.zone).split(' ')[0])}</span><span>${esc(m.niveau)}</span><span class="doc-type">Progression annuelle</span></div>
      <h1 class="doc-titre">${esc(m.classe)} — ${esc(m.titre)}</h1>
      <dl class="doc-meta">
        ${m.horaire ? `<div><dt>Horaire</dt><dd>${esc(m.horaire)}</dd></div>` : ''}
        <div><dt>Programme</dt><dd>${esc(p.programme.reference ?? '')}</dd></div>
        <div><dt>État au</dt><dd>${frLong(p.aujourdhui)}</dd></div>
      </dl>
    </div>
  </header>
  <main class="doc-corps">
    <div class="kpis">
      ${p.groupe ? `<div><b>${p.sous.length}</b><span>classes</span></div>
      <div><b>${new Set(seqs.map((s) => s.id)).size}</b><span>séquences différentes</span></div>
      ${m.partage ? '' : `<div><b>${(p.catalogue?.sequences ?? []).filter((s) => s.rechange).length}</b><span>séquences de rechange</span></div>`}` : `<div><b>${nb('fait')}</b><span>séquences réalisées</span></div>
      <div><b>${nb('en-cours')}</b><span>en cours</span></div>
      <div><b>${nb('prevu')}</b><span>à venir</span></div>`}
      <div><b>${fmtH(hFaites)} / ${fmtH(hTotal)} h</b><span>heures écoulées / année</span></div>
      <div><b>${semRest}</b><span>semaines de cours restantes</span></div>
    </div>
    ${gantt(p)}
    <div class="orga">
      <div><h3>Créneaux</h3><ul>${creneaux}</ul></div>
      ${corps ? `<div class="orga-texte">${corps}</div>` : ''}
    </div>

    <div class="saut-page"></div>
    <h1 class="partie">Séquences</h1>
    ${ficheSequences(p)}

    <div class="saut-page"></div>
    <h1 class="partie">Couverture du programme officiel</h1>
    ${principes ? `<ul class="principes">${principes}</ul>` : ''}
    ${couverture(p)}

    ${p.groupe && !m.partage && rechange(p) ? `<div class="saut-page"></div><h1 class="partie">Séquences de rechange</h1>${rechange(p)}` : ''}

    ${journal && !m.partage ? `<h1 class="partie">Journal des ajustements</h1><table class="journal"><tbody>${journal}</tbody></table>` : ''}
  </main>`;

  return page({
    titre: `Progression — ${m.classe}`,
    corps: html, meta: m, config, fichierSource: doc.fichier,
    feuilles: ['style.css', 'progression.css'],
    classes: 'document variante-prof type-progression',
  });
}
