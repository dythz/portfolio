/* Reads meus-projetos.js (plain text) into project objects. Shared by the site and editar.html.
   SP: the projects in content.js, which lend each project its stand-in poster. */
window.parseProjetos = (txt, SP) => {
  const KEY = { title: 'title', 'título': 'title', titulo: 'title', artist: 'artist', artista: 'artist', year: 'year', ano: 'year',
    type: 'services', tipo: 'services', services: 'services', video: 'video', 'vídeo': 'video', 'no vfx': 'before', 'sem vfx': 'before', before: 'before',
    cover: 'thumb', capa: 'thumb', thumb: 'thumb', post: 'post', mux: 'mux', show: 'show', mostrar: 'show' };
  const SEC = { 'about the project': 'text', 'sobre o projeto': 'text', 'texto do projeto': 'text', story: 'text', 'the brief': 'brief', brief: 'brief', briefing: 'brief', 'what i did': 'did', 'o que eu fiz': 'did', 'the result': 'result', result: 'result', resultado: 'result' };
  const BLK = { 'no vfx / with vfx': 'compare', 'no vfx/with vfx': 'compare', compare: 'compare', 'comparação': 'compare', comparacao: 'compare', 'antes e depois': 'compare', 'before / after': 'compare', 'before/after': 'compare',
    image: 'image', imagem: 'image', foto: 'image', gif: 'image', 'image or gif': 'image', 'imagem ou gif': 'image', video: 'video', 'vídeo': 'video',
    frames: 'frames', quadros: 'frames', 'image + text': 'imgtext', 'imagem + texto': 'imgtext', 'image and text': 'imgtext', 'imagem com texto': 'imgtext' };
  const BK = { 'no vfx': 'before', 'sem vfx': 'before', before: 'before', antes: 'before', 'with vfx': 'after', 'com vfx': 'after', after: 'after', depois: 'after',
    file: 'src', arquivo: 'src', src: 'src', image: 'src', imagem: 'src', link: 'src', video: 'src', 'vídeo': 'src', caption: 'caption', legenda: 'caption',
    size: 'size', tamanho: 'size', cols: 'cols', columns: 'cols', colunas: 'cols', side: 'side', lado: 'side', align: 'align', alinhamento: 'align',
    title: 'title', 'título': 'title', titulo: 'title', arrow: 'arrow', seta: 'arrow', 'flecha': 'arrow' };
  const NORM = { size: { full: 'full', grande: 'full', inteira: 'full', medium: 'medium', 'média': 'medium', media: 'medium', small: 'small', pequena: 'small' },
    side: { left: 'left', esquerda: 'left', right: 'right', direita: 'right', center: 'center', centro: 'center', meio: 'center', auto: '', 'automático': '', automatico: '' },
    align: { left: 'left', esquerda: 'left', center: 'center', centro: 'center', right: 'right', direita: 'right' } };
  const putKey = (b, k, v) => {
    if (k === 'src' && b.type === 'frames') { if (v) (b.files = b.files || []).push(v); return; }
    if (k === 'arrow') { // arrow: 34, 58, what I did here   (x and y in % of the picture)
      const a = /^\s*(\d+(?:[.,]\d+)?)\s*%?\s*[,;\s]\s*(\d+(?:[.,]\d+)?)\s*%?\s*[,;]?\s*(.*)$/.exec(v);
      if (a) (b.arrows = b.arrows || []).push({ x: Math.min(100, Math.max(0, +a[1].replace(',', '.'))), y: Math.min(100, Math.max(0, +a[2].replace(',', '.'))), t: a[3].trim() });
      return;
    }
    if (NORM[k]) v = NORM[k][v.toLowerCase()] || '';
    if (k === 'cols') v = Math.min(4, Math.max(2, parseInt(v, 10) || 3));
    b[k] = v;
  };
  const slug = t => (t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = [];
  String(txt).replace(/\r/g, '').split(/^===/m).slice(1).forEach(blk => {
    const lines = blk.split('\n'), p = { id: slug(lines.shift()), story: {} };
    let sec = '', vids = {}, xb = null; p.blocks = [];
    lines.forEach(l => {
      const h = /^\s*\[([^\]]+)\]\s*$/.exec(l);
      if (h) {
        const name = h[1].trim(), low = name.toLowerCase(); xb = null; sec = '';
        if (SEC[low]) { sec = SEC[low]; p.story[sec] = ''; return; }
        const tx = /^(text|texto)\s*(?::\s*(.*))?$/i.exec(name);
        if (tx) { xb = { type: 'text', title: (tx[2] || '').trim(), body: '' }; p.blocks.push(xb); return; }
        const ty = BLK[low.replace(/\s+/g, ' ')];
        if (ty) { xb = { type: ty }; if (ty === 'imgtext') xb.body = ''; if (ty === 'frames') xb.files = []; p.blocks.push(xb); }
        return;
      }
      if (xb) {
        const m = /^\s*([^:]+?)\s*:\s*(.*)$/.exec(l), k = m && BK[m[1].trim().toLowerCase()];
        if (xb.type === 'text' || xb.type === 'imgtext') {
          const ok = xb.type === 'text' ? k === 'align' : ['src', 'side', 'title'].includes(k);
          if (ok && !xb.body.trim()) { putKey(xb, k, m[2].trim()); return; }
          xb.body += l + '\n'; return;
        }
        if (k) putKey(xb, k, m[2].trim());
        return;
      }
      if (sec) { p.story[sec] += l + '\n'; return; }
      const m = /^\s*([^:]+?)\s*:\s*(.*)$/.exec(l); if (!m) return;
      const k = m[1].trim().toLowerCase(), v = m[2].trim();
      const vq = /^v[ií]deo\s+(\S+)$/.exec(k);
      if (vq) { if (v) vids[vq[1].toUpperCase().replace(/P$/, 'p')] = v; return; }
      if (KEY[k]) p[KEY[k]] = v;
    });
    Object.keys(p.story).forEach(k => p.story[k] = p.story[k].trim());
    p.blocks.forEach(b => { if (typeof b.body === 'string') b.body = b.body.trim(); });
    p.blocks = p.blocks.filter(b => b.type === 'compare' || (b.type === 'text' ? b.title || b.body : b.type === 'frames' ? b.files.length : b.type === 'imgtext' ? b.src || b.body : b.src));
    if (Object.keys(vids).length) p.video = p.video ? Object.assign({ [(p.video && 'Original')]: p.video }, vids) : vids;
    if (!p.id) p.id = slug(p.title);
    if (!p.title || !p.id) return;
    const base = (SP || []).find(b => b && b.id === p.id) || {};
    out.push(Object.assign({ poster: base.poster || { material: 'chrome', scene: 'night' } }, base, p));
  });
  return out;
};
