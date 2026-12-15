/* Reads meus-projetos.js (plain text) into project objects. Shared by the site and editar.html.
   SP: the projects in content.js, which lend each project its stand-in poster. */
window.parseProjetos = (txt, SP) => {
  const KEY = { title: 'title', 'título': 'title', titulo: 'title', artist: 'artist', artista: 'artist', year: 'year', ano: 'year',
    type: 'services', tipo: 'services', services: 'services', video: 'video', 'vídeo': 'video', 'no vfx': 'before', 'sem vfx': 'before', before: 'before',
    cover: 'thumb', capa: 'thumb', thumb: 'thumb', post: 'post', show: 'show', mostrar: 'show' };
  const SEC = { 'the brief': 'brief', brief: 'brief', briefing: 'brief', 'what i did': 'did', 'o que eu fiz': 'did', 'the result': 'result', result: 'result', resultado: 'result' };
  const slug = t => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = [];
  String(txt).replace(/\r/g, '').split(/^===/m).slice(1).forEach(blk => {
    const lines = blk.split('\n'), p = { id: slug(lines.shift()), story: {} };
    let sec = '', vids = {};
    lines.forEach(l => {
      const h = /^\s*\[([^\]]+)\]\s*$/.exec(l);
      if (h) { sec = SEC[h[1].trim().toLowerCase()] || ''; if (sec) p.story[sec] = ''; return; }
      if (sec) { p.story[sec] += l + '\n'; return; }
      const m = /^\s*([^:]+?)\s*:\s*(.*)$/.exec(l); if (!m) return;
      const k = m[1].trim().toLowerCase(), v = m[2].trim();
      const vq = /^v[ií]deo\s+(\S+)$/.exec(k);
      if (vq) { if (v) vids[vq[1].toUpperCase().replace(/P$/, 'p')] = v; return; }
      if (KEY[k]) p[KEY[k]] = v;
    });
    Object.keys(p.story).forEach(k => p.story[k] = p.story[k].trim());
    if (Object.keys(vids).length) p.video = p.video ? Object.assign({ [(p.video && 'Original')]: p.video }, vids) : vids;
    if (!p.id) p.id = slug(p.title);
    if (!p.title || !p.id) return;
    const base = (SP || []).find(b => b && b.id === p.id) || {};
    out.push(Object.assign({ poster: base.poster || { material: 'chrome', scene: 'night' } }, base, p));
  });
  return out;
};
