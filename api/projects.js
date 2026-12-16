/* Painel /projectdythz: lê e salva o meus-projetos.js direto no GitHub.
   O Vercel publica o site de novo sozinho a cada commit (leva ~1 minuto).

   Variáveis de ambiente (Vercel → Settings → Environment Variables):
     ADMIN_PASSWORD  a senha do painel
     GITHUB_TOKEN    token do GitHub com permissão "Contents: Read and write" no repositório
     GITHUB_REPO     opcional, padrão dythz/portfolio
     GITHUB_BRANCH   opcional, padrão main */
const crypto = require('crypto');

const REPO = process.env.GITHUB_REPO || 'dythz/portfolio';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const FILE = 'meus-projetos.js';
const SITE = 'https://dythzfx.vercel.app';

const sha256 = s => crypto.createHash('sha256').update(String(s)).digest();
const passOk = p => {
  const want = process.env.ADMIN_PASSWORD;
  if (!want || typeof p !== 'string' || !p) return false;
  return crypto.timingSafeEqual(sha256(p), sha256(want));
};
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function gh(path, opt = {}) {
  const r = await fetch(`https://api.github.com/repos/${REPO}${path}`, {
    ...opt,
    headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'dythz-panel', ...(opt.body ? { 'Content-Type': 'application/json' } : {}) },
    body: opt.body ? JSON.stringify(opt.body) : undefined
  });
  const t = await r.text(); let j = null; try { j = JSON.parse(t); } catch (e) { }
  if (!r.ok) { const e = new Error((j && j.message) || `GitHub ${r.status}`); e.status = r.status; throw e; }
  return j;
}

/* small reader for the share pages: id, title, artist, type, cover, show, has video */
function projects(txt) {
  const body = String(txt).replace(/\r/g, '');
  const out = [];
  body.split(/^===/m).slice(1).forEach(blk => {
    const lines = blk.split('\n'); const id = lines.shift().trim().toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '');
    const f = {}; let vid = false;
    for (const l of lines) {
      if (/^\s*\[/.test(l)) break;
      const m = /^\s*([^:]+?)\s*:\s*(.*)$/.exec(l); if (!m) continue;
      const k = m[1].trim().toLowerCase(), v = m[2].trim();
      if (/^v[ií]deo\b/.test(k) && v) vid = true;
      f[k] = v;
    }
    if (!id || !f.title || !vid || /^(no|n[aã]o|off|false)$/i.test(f.show || f.mostrar || '')) return;
    out.push({ id, title: f.title, artist: f.artist || f.artista || '', type: (f.type || f.tipo || '').replace(/\s+/g, ' '), cover: f.cover || f.capa || '' });
  });
  return out;
}
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
function sharePage(p) {
  const title = `${p.title} · DYTHZ`;
  const desc = [p.artist, p.type].filter(Boolean).join(' · ') + ' · Watch the full video on the Dythz portfolio';
  const img = /^https?:/.test(p.cover) ? p.cover : `${SITE}/${(p.cover || 'assets/og/dythz-logo.jpg').replace(/^\/+/, '')}`;
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="DYTHZ">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE}/p/${p.id}">
<meta property="og:image" content="${esc(img)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(img)}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=/#${p.id}">
<script>location.replace('/#${p.id}')</script>
</head><body style="background:#f4f5f1"></body></html>
`;
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Use POST' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  b = b || {};
  if (!process.env.ADMIN_PASSWORD || !process.env.GITHUB_TOKEN) return res.status(500).json({ error: 'O painel ainda não foi configurado no Vercel (falta ADMIN_PASSWORD ou GITHUB_TOKEN).' });
  if (!passOk(b.password)) { await sleep(900); return res.status(401).json({ error: 'Senha errada.' }); }
  try {
    if (b.action === 'login' || b.action === 'load') {
      const f = await gh(`/contents/${FILE}?ref=${BRANCH}`);
      return res.json({ ok: true, text: Buffer.from(f.content, 'base64').toString('utf8'), sha: f.sha });
    }
    // one image at a time: stored on GitHub now, attached to the commit when the panel saves
    if (b.action === 'blob') {
      if (typeof b.data !== 'string' || !b.data || b.data.length > 4.4e6 || !/^[A-Za-z0-9+/=\s]+$/.test(b.data.slice(0, 200))) return res.status(400).json({ error: 'Imagem grande demais ou inválida.' });
      const blob = await gh('/git/blobs', { method: 'POST', body: { content: b.data, encoding: 'base64' } });
      return res.json({ ok: true, blobSha: blob.sha });
    }
    if (b.action !== 'save') return res.status(400).json({ error: 'Ação desconhecida.' });

    const text = String(b.text || '');
    if (text.length > 400000 || !/window\.PROJETOS\s*=\s*`/.test(text)) return res.status(400).json({ error: 'Arquivo de projetos inválido.' });
    const ups = Array.isArray(b.uploads) ? b.uploads : [];
    if (ups.length > 60) return res.status(400).json({ error: 'Muitas imagens de uma vez.' });
    for (const u of ups) {
      if (!/^assets\/uploads\/[a-z0-9][a-z0-9-]{0,80}\.(jpg|png|gif|webp)$/.test(u.path || '') || !/^[0-9a-f]{40}$/.test(u.sha || '')) return res.status(400).json({ error: 'Imagem inválida: ' + (u.path || '?') });
    }

    // someone (or another tab) saved since this one loaded: don't overwrite it blindly
    const cur = await gh(`/contents/${FILE}?ref=${BRANCH}`);
    if (b.sha && cur.sha !== b.sha) return res.status(409).json({ error: 'Os projetos mudaram desde que você abriu o painel. Recarregue a página para pegar a versão nova.' });

    const ref = await gh(`/git/ref/heads/${BRANCH}`);
    const head = await gh(`/git/commits/${ref.object.sha}`);
    const tree = [{ path: FILE, mode: '100644', type: 'blob', content: text.replace(/\r\n/g, '\n') }];
    for (const u of ups) tree.push({ path: u.path, mode: '100644', type: 'blob', sha: u.sha });
    for (const p of projects(text)) tree.push({ path: `p/${p.id}/index.html`, mode: '100644', type: 'blob', content: sharePage(p) });
    const t = await gh('/git/trees', { method: 'POST', body: { base_tree: head.tree.sha, tree } });
    const c = await gh('/git/commits', { method: 'POST', body: { message: `Painel: projetos atualizados${b.note ? ' (' + String(b.note).slice(0, 60) + ')' : ''}`, tree: t.sha, parents: [head.sha] } });
    await gh(`/git/refs/heads/${BRANCH}`, { method: 'PATCH', body: { sha: c.sha } });
    const nf = await gh(`/contents/${FILE}?ref=${c.sha}`);
    return res.json({ ok: true, commit: c.sha, sha: nf.sha });
  } catch (e) {
    return res.status(e.status === 401 || e.status === 403 ? 502 : 500).json({ error: e.status === 401 || e.status === 403 ? 'O token do GitHub não tem permissão (confira o GITHUB_TOKEN no Vercel).' : 'Erro ao salvar: ' + e.message });
  }
};
