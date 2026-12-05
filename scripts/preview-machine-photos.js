// Hoja de contactos para revisar visualmente las fotos de máquinas.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const meta = JSON.parse(fs.readFileSync(path.join(root, 'data', 'machinePhotos.meta.json'), 'utf8'));

const rows = Object.values(meta)
  .map((a) => {
    const b64 = fs.readFileSync(path.join(root, 'assets', 'machines', a.file)).toString('base64');
    const mime = a.file.endsWith('.png') ? 'image/png' : 'image/jpeg';
    return `<figure><img src="data:${mime};base64,${b64}"><figcaption><b>${a.id}</b><br><small>${a.title}</small><br><small>${a.license}</small></figcaption></figure>`;
  })
  .join('\n');

const miss = ['belt-squat', 'hip-thrust', 'glute-machine', 'lateral-raise', 'triceps-machine', 'assisted-pullup', 'ab-machine']
  .map((id) => `<figure class="miss"><div>?</div><figcaption><b>${id}</b><br><small>SIN FOTO</small></figcaption></figure>`)
  .join('\n');

const html = `<!doctype html>
<meta charset="utf-8">
<style>
body{background:#111;color:#eee;font-family:sans-serif;margin:12px}
main{display:grid;grid-template-columns:repeat(5,1fr);gap:10px}
figure{margin:0;background:#1e1e1e;border-radius:8px;padding:6px;text-align:center}
img{width:100%;height:150px;object-fit:contain;background:#000}
figcaption{font-size:11px;word-break:break-word}
small{color:#999}
.miss{opacity:.5}
.miss div{height:150px;display:flex;align-items:center;justify-content:center;font-size:40px;color:#666}
</style>
<h3>Revisión de fotos de máquinas</h3>
<main>${rows}${miss}</main>`;

const out = path.join(root, '..', 'machine-photos.html'); // raíz del workspace (fuera del repo)
fs.writeFileSync(out, html);
console.log('ok', Object.keys(meta).length, '→', out);
