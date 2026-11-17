#!/usr/bin/env node
// Agents par domaine pour organisme de formation — compatible DeepSeek, OpenAI, xAI (Grok)
// ou toute API au format « chat completions ». Node 18+, aucune dépendance.
//
//   node agents.mjs list
//   node agents.mjs ask qualite "Que montrer pour l'indicateur 2 ?" [--fichier piece.txt]
//   node agents.mjs doc convention-formation "Client X, 2 stagiaires, 14 h, 12-13/01/2027, 1 400 €"
//   node agents.mjs veille            (télécharge les sources, résume ce qui a changé)
//   node agents.mjs serve             (tableau de bord + agents sur http://localhost:8787)

import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ICI = path.dirname(fileURLToPath(import.meta.url));
const RACINE = path.join(ICI, '..');
const DATA = path.join(ICI, 'data');

// ---------- Configuration ----------
function lireEnv() {
  const f = path.join(ICI, '.env');
  if (!fs.existsSync(f)) return;
  for (const l of fs.readFileSync(f, 'utf8').split('\n')) {
    const m = l.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && !(m[1] in process.env)) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
lireEnv();

const FOURNISSEURS = {
  deepseek: { url: 'https://api.deepseek.com', cle: 'DEEPSEEK_API_KEY', modele: 'deepseek-flash' },
  openai: { url: 'https://api.openai.com/v1', cle: 'OPENAI_API_KEY', modele: null },
  xai: { url: 'https://api.x.ai/v1', cle: 'XAI_API_KEY', modele: null },
  mistral: { url: 'https://api.mistral.ai/v1', cle: 'MISTRAL_API_KEY', modele: null },
  openrouter: { url: 'https://openrouter.ai/api/v1', cle: 'OPENROUTER_API_KEY', modele: null },
  autre: { url: null, cle: 'LLM_API_KEY', modele: null },
};

function config() {
  const nom = (process.env.LLM_PROVIDER || 'deepseek').toLowerCase();
  const f = FOURNISSEURS[nom];
  if (!f) throw new Error(`LLM_PROVIDER inconnu : ${nom}. Valeurs : ${Object.keys(FOURNISSEURS).join(', ')}`);
  const url = (process.env.LLM_BASE_URL || f.url || '').replace(/\/+$/, '');
  const cle = process.env[f.cle] || process.env.LLM_API_KEY || '';
  const modele = process.env.LLM_MODEL || f.modele;
  if (!url) throw new Error('LLM_BASE_URL manquant (fournisseur « autre »).');
  if (!modele) throw new Error(`LLM_MODEL manquant : indiquez le nom du modèle pour ${nom} dans .env.`);
  return { nom, url, cle, cleVar: f.cle, modele };
}

// ---------- Agents ----------
function lireAgentFichier(f) {
  const t = fs.readFileSync(f, 'utf8');
  const m = t.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  const meta = {};
  if (m) for (const l of m[1].split('\n')) { const i = l.indexOf(':'); if (i > 0) meta[l.slice(0, i).trim()] = l.slice(i + 1).trim(); }
  return { ...meta, prompt: (m ? m[2] : t).trim() };
}

const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function lireCentre(surcharge) {
  if (surcharge && typeof surcharge === 'object') return surcharge;
  const f = path.join(ICI, 'centre.json');
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
}

function agents(centre = lireCentre()) {
  const dir = path.join(RACINE, 'agents');
  const liste = [];
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
    const a = lireAgentFichier(path.join(dir, f));
    if (a.id !== 'metier') { liste.push(a); continue; }
    for (const d of centre.domaines || []) {
      if (!d.nom) continue;
      const sources = (d.sources || []).join(', ') || 'aucune source déclarée — demande-les au centre';
      const rem = (s) => s.replaceAll('{{domaine}}', d.nom).replaceAll('{{sources}}', sources);
      liste.push({ ...a, id: 'metier-' + slug(d.nom), nom: rem(a.nom), domaine: rem(a.domaine), prompt: rem(a.prompt) });
    }
  }
  return liste;
}

// Fichiers de connaissance cités dans l'en-tête de l'agent (limités pour rester raisonnable)
function connaissances(agent, max = 60000) {
  const noms = (agent.connaissances || '').split(',').map((s) => s.trim()).filter(Boolean);
  let out = '';
  for (const n of noms) {
    const plage = n.match(/^(.*critere-)(\d)\.yaml à critere-(\d)\.yaml$/);
    const fichiers = plage ? Array.from({ length: plage[3] - plage[2] + 1 }, (_, i) => `${plage[1]}${+plage[2] + i}.yaml`) : [n];
    for (const rel of fichiers) {
      const p = path.resolve(RACINE, 'knowledge', rel);
      if (!p.startsWith(RACINE) || !fs.existsSync(p)) continue;
      const t = fs.readFileSync(p, 'utf8');
      if (out.length + t.length > max) continue;
      out += `\n\n===== ${rel} =====\n${t}`;
    }
  }
  return out;
}

function systeme(agent, centre, etat) {
  const jour = new Date().toISOString().slice(0, 10);
  return [
    agent.prompt,
    `\n## Contexte\nDate du jour : ${jour}.\nFiche du centre (données déclarées par l'utilisateur, à ne pas compléter de toi-même) :\n${JSON.stringify(centre || {}, null, 1)}`,
    etat ? `État déclaré des indicateurs applicables : ${etat}` : '',
    `\n## Base de connaissances (résumés internes : la source officielle en vigueur fait foi)${connaissances(agent)}`,
  ].join('\n');
}

// ---------- Appel du modèle ----------
async function appeler(messages, { json = false } = {}) {
  const c = config();
  if (!c.cle) throw new Error(`Clé API absente : renseignez ${c.cleVar} dans le fichier .env.`);
  const corps = { model: c.modele, messages, stream: false, temperature: 0.2 };
  if (json) corps.response_format = { type: 'json_object' };
  const r = await fetch(c.url + '/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + c.cle },
    body: JSON.stringify(corps),
    signal: AbortSignal.timeout(180000),
  });
  const texte = await r.text();
  if (!r.ok) throw new Error(`Le fournisseur ${c.nom} a répondu ${r.status} : ${texte.slice(0, 300)}`);
  const d = JSON.parse(texte);
  const rep = d.choices?.[0]?.message?.content;
  if (!rep) throw new Error('Réponse vide du modèle.');
  return rep;
}

async function demander(idAgent, question, { centre, etat, piece } = {}) {
  const c = lireCentre(centre);
  const a = agents(c).find((x) => x.id === idAgent);
  if (!a) throw new Error(`Agent inconnu : ${idAgent}. Faites « node agents.mjs list ».`);
  const contenu = piece ? `${question}\n\n----- Pièce fournie -----\n${piece.slice(0, 80000)}` : question;
  return appeler([{ role: 'system', content: systeme(a, c, etat) }, { role: 'user', content: contenu }]);
}

// ---------- Documents assistés ----------
function modeles() {
  const dir = path.join(RACINE, 'templates');
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => f.slice(0, -3)).sort();
}

async function rediger(modele, infos, centreSurcharge) {
  if (!/^[a-z0-9-]+$/.test(modele) || !modeles().includes(modele)) throw new Error(`Modèle inconnu : ${modele}. Faites « node agents.mjs modeles ».`);
  const centre = lireCentre(centreSurcharge);
  const a = agents(centre).find((x) => x.id === 'administratif');
  const trame = fs.readFileSync(path.join(RACINE, 'templates', modele + '.md'), 'utf8');
  const consigne = `Rédige le document « ${modele} » en suivant le MODÈLE ci-dessous, à partir des INFORMATIONS fournies et de la fiche du centre.
Règles : n'utilise que les informations données ; toute donnée absente reste [À COMPLÉTER] ; n'invente ni numéro, ni accord de financement, ni date, ni nom ; ne préremplis aucune signature ; un document créé aujourd'hui est daté d'aujourd'hui.
Pour un questionnaire, adapte les questions au contenu réel de la formation décrite.
Rends le document complet en Markdown, puis, après une ligne « --- », la liste « À compléter ou à vérifier avant envoi ».

MODÈLE :
${trame}

INFORMATIONS :
${String(infos || '(aucune information fournie)').slice(0, 20000)}`;
  return appeler([{ role: 'system', content: systeme(a, centre) }, { role: 'user', content: consigne }]);
}

// ---------- Veille ----------
const texteDe = (html) => html.replace(/<(script|style|nav|footer|header)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();

function sourcesVeille(centre) {
  const base = JSON.parse(fs.readFileSync(path.join(ICI, 'sources-veille.json'), 'utf8')).sources;
  const metiers = (centre.domaines || []).flatMap((d) => (d.sources || []).filter((u) => /^https?:\/\//.test(u))
    .map((u) => ({ type: 24, domaine: d.nom, nom: new URL(u).hostname, url: u })));
  return [...base, ...metiers];
}

async function veille(centreSurcharge) {
  const centre = lireCentre(centreSurcharge);
  fs.mkdirSync(DATA, { recursive: true });
  const fEtat = path.join(DATA, 'veille-etat.json'), fSortie = path.join(DATA, 'veille.json');
  const etat = fs.existsSync(fEtat) ? JSON.parse(fs.readFileSync(fEtat, 'utf8')) : {};
  const journal = fs.existsSync(fSortie) ? JSON.parse(fs.readFileSync(fSortie, 'utf8')) : [];
  const agent = agents(centre).find((a) => a.id === 'veille');
  const jour = new Date().toISOString().slice(0, 10);
  const nouveaux = [], rapport = [];

  for (const s of sourcesVeille(centre)) {
    try {
      const r = await fetch(s.url, { headers: { 'User-Agent': 'veille-of/1.0 (organisme de formation)' }, signal: AbortSignal.timeout(30000), redirect: 'follow' });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const texte = texteDe(await r.text());
      if (texte.length < 200) throw new Error('page vide ou illisible');
      const empreinte = crypto.createHash('sha256').update(texte).digest('hex');
      if (etat[s.url]?.empreinte === empreinte) { rapport.push(`= ${s.nom} : inchangé`); continue; }
      const premiere = !etat[s.url];
      const consigne = `Source : ${s.nom} (${s.url}), consultée le ${jour}. Type de veille : indicateur ${s.type}${s.domaine ? ', domaine « ' + s.domaine + ' »' : ''}.
${premiere ? 'Premier passage sur cette source.' : 'La page a changé depuis le dernier passage.'}
À partir du TEXTE ci-dessous UNIQUEMENT, relève au plus 5 informations récentes utiles à un organisme de formation. N'ajoute rien qui ne figure pas dans le texte. Si rien n'est utile, renvoie une liste vide.
Réponds en JSON : {"elements":[{"titre":"","date_texte":"","nature":"obligation légale | exigence Qualiopi | règle financeur | bonne pratique","resume":"","impact":"","action_proposee":""}]}

TEXTE :
${texte.slice(0, 14000)}`;
      const rep = await appeler([{ role: 'system', content: systeme(agent, centre) }, { role: 'user', content: consigne }], { json: true });
      let els = [];
      try { els = JSON.parse(rep.replace(/^```(?:json)?|```$/g, '').trim()).elements || []; } catch { rapport.push(`! ${s.nom} : réponse du modèle illisible, ignorée`); continue; }
      for (const e of els) {
        nouveaux.push({ date: jour, type: s.type, domaine: s.domaine || '', source: s.nom, lien: s.url,
          resume: [e.titre, e.resume].filter(Boolean).join(' — ') + (e.date_texte ? ` (texte du ${e.date_texte})` : ''),
          impact: [e.nature ? `[${e.nature}]` : '', e.impact].filter(Boolean).join(' '), proposition: e.action_proposee || '', action: '', statut: 'à valider' });
      }
      etat[s.url] = { empreinte, vu: jour };
      rapport.push(`+ ${s.nom} : ${els.length} élément(s)`);
    } catch (e) { rapport.push(`! ${s.nom} : ${e.message}`); }
  }
  fs.writeFileSync(fEtat, JSON.stringify(etat, null, 1));
  fs.writeFileSync(fSortie, JSON.stringify([...journal, ...nouveaux], null, 1));
  return { elements: nouveaux, rapport };
}

// ---------- Serveur local ----------
function servir(port = +(process.env.PORT || 8787)) {
  const json = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(obj)); };
  const corps = (req) => new Promise((ok, ko) => { let b = ''; req.on('data', (c) => { b += c; if (b.length > 2e6) { ko(new Error('requête trop lourde')); req.destroy(); } }); req.on('end', () => { try { ok(b ? JSON.parse(b) : {}); } catch (e) { ko(new Error('JSON invalide')); } }); });
  http.createServer(async (req, res) => {
    try {
      const u = new URL(req.url, 'http://x');
      if (req.method === 'GET' && (u.pathname === '/' || u.pathname === '/index.html')) {
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(fs.readFileSync(path.join(RACINE, 'dashboard', 'index.html')));
      }
      if (u.pathname === '/api/agents' && (req.method === 'GET' || req.method === 'POST')) {
        const c = config();
        const b = req.method === 'POST' ? await corps(req) : {};
        return json(res, 200, { fournisseur: c.nom, modele: c.modele, agents: agents(lireCentre(b.centre)).map(({ id, nom, domaine }) => ({ id, nom, domaine })) });
      }
      if (req.method === 'POST' && u.pathname === '/api/ask') {
        const b = await corps(req);
        if (!b.agent || !b.question) return json(res, 400, { erreur: 'agent et question requis' });
        return json(res, 200, { reponse: await demander(b.agent, String(b.question), { centre: b.centre, etat: b.etat }) });
      }
      if (req.method === 'POST' && u.pathname === '/api/document') {
        const b = await corps(req);
        if (!b.modele) return json(res, 400, { erreur: 'modele requis' });
        return json(res, 200, { document: await rediger(String(b.modele), b.infos, b.centre) });
      }
      if (req.method === 'POST' && u.pathname === '/api/veille/run') { const b = await corps(req); return json(res, 200, await veille(b.centre)); }
      json(res, 404, { erreur: 'introuvable' });
    } catch (e) { json(res, 500, { erreur: e.message }); }
  }).listen(port, '127.0.0.1', () => console.log(`Tableau de bord et agents : http://localhost:${port}  (Ctrl+C pour arrêter)`));
}

// ---------- Ligne de commande ----------
const [cmd, ...args] = process.argv.slice(2);
try {
  if (cmd === 'list') {
    const c = config();
    console.log(`Fournisseur : ${c.nom} · modèle : ${c.modele}\n`);
    for (const a of agents()) console.log(`${a.id.padEnd(28)} ${a.nom}\n${' '.repeat(29)}${a.domaine}`);
  } else if (cmd === 'ask') {
    const i = args.indexOf('--fichier');
    const piece = i >= 0 ? fs.readFileSync(args[i + 1], 'utf8') : undefined;
    const reste = i >= 0 ? args.filter((_, k) => k !== i && k !== i + 1) : args;
    if (reste.length < 2) throw new Error('Usage : node agents.mjs ask <agent> "<question>" [--fichier piece.txt]');
    console.log(await demander(reste[0], reste.slice(1).join(' '), { piece }));
  } else if (cmd === 'modeles') {
    console.log(modeles().join('\n'));
  } else if (cmd === 'doc') {
    if (args.length < 2) throw new Error('Usage : node agents.mjs doc <modele> "<informations>"');
    console.log(await rediger(args[0], args.slice(1).join(' ')));
  } else if (cmd === 'veille') {
    const r = await veille();
    console.log(r.rapport.join('\n'));
    console.log(`\n${r.elements.length} nouvelle(s) entrée(s) dans api/data/veille.json — à valider dans le tableau de bord.`);
  } else if (cmd === 'serve') {
    servir();
  } else {
    console.log('Commandes : list | ask <agent> "<question>" [--fichier f] | modeles | doc <modele> "<informations>" | veille | serve');
  }
} catch (e) { console.error('Erreur : ' + e.message); process.exit(1); }
