/**
 * Descarga varios CANDIDATOS por máquina desde Wikimedia Commons para
 * elegirlos visualmente. Genera `machine-photos.html` con la hoja de contactos.
 *
 *   node scripts/find-machine-photos.js
 *
 * Los candidatos van a assets/machines/_candidates/<id>-<n>.jpg
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const CAND_DIR = path.join(ROOT, 'assets', 'machines', '_candidates');
const UA = 'SanctuaryApp/1.0 (app de habitos; contacto: ereneliuth)';

// Máquinas a resolver (las malas y las que faltan) → consultas de búsqueda
const QUERIES = {
  cardio: ['treadmill gym', 'cardio machines gym'],
  'back-extension': ['hyperextension bench gym', 'back extension bench gym'],
  'push-sled': ['push sled gym', 'prowler push gym'],
  't-bar-row': ['t bar row machine gym', 't bar row'],
  smith: ['smith machine gym'],
  'belt-squat': ['belt squat', 'belt squat machine'],
  'hip-thrust': ['hip thrust machine gym', 'hip thrust machine'],
  'glute-machine': ['glute machine gym', 'kickback machine gym'],
  'lateral-raise': ['lateral raise machine gym', 'shoulder lateral raise machine'],
  'triceps-machine': ['triceps machine gym', 'triceps press machine'],
  'assisted-pullup': ['assisted pullup machine gym', 'assisted chin up machine'],
  'ab-machine': ['ab machine gym', 'abdominal machine gym'],
  'biceps-curl': ['biceps curl machine gym', 'arm curl machine gym'],
};

const BAD_TITLE =
  /logo|icon|diagram|chart|poster|cover|screenshot|seal|flag|vase|sculpt|museum|ancient|ruin|pottery|coin|drawing|sketch|engraving|painting|statue|psf|antique|vintage|skeleton/i;
const OK_EXT = /\.(jpe?g|png|webp)$/i;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function get(url, asBuffer, attempt = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': UA, Accept: '*/*' } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          return get(res.headers.location, asBuffer, attempt).then(resolve, reject);
        }
        if (res.statusCode === 429 && attempt < 6) {
          res.resume();
          return setTimeout(() => get(url, asBuffer, attempt + 1).then(resolve, reject), 5000 * (attempt + 1));
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode}`));
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const buf = Buffer.concat(chunks);
          resolve(asBuffer ? buf : buf.toString('utf8'));
        });
      })
      .on('error', (e) => (attempt < 3 ? setTimeout(() => get(url, asBuffer, attempt + 1).then(resolve, reject), 2000) : reject(e)));
  });
}

function stripHtml(s) {
  return String(s || '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function search(term, limit = 8) {
  const url =
    'https://commons.wikimedia.org/w/api.php?format=json&formatversion=2' +
    '&action=query&generator=search&gsrnamespace=6&gsrlimit=' + limit +
    '&gsrsearch=' + encodeURIComponent(term) +
    '&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=400';
  const j = JSON.parse(await get(url, false));
  const pages = (j.query && j.query.pages) || [];
  return pages
    .filter((p) => p.imageinfo && p.imageinfo[0])
    .map((p) => ({ title: p.title, info: p.imageinfo[0] }))
    .filter(({ title, info }) => {
      const name = title.replace(/^File:/, '');
      if (!OK_EXT.test(name)) return false;
      if (BAD_TITLE.test(name)) return false;
      if (!info.thumburl) return false;
      if ((info.size || 0) < 30000) return false;
      const lic = stripHtml(((info.extmetadata || {}).LicenseShortName || {}).value || '');
      if (/non-free|fair use|copyrighted/i.test(lic)) return false;
      return true;
    });
}

async function main() {
  fs.mkdirSync(CAND_DIR, { recursive: true });

  // limpia candidatos anteriores
  for (const f of fs.readdirSync(CAND_DIR)) fs.unlinkSync(path.join(CAND_DIR, f));

  const found = []; // { id, file, title, license, source, author }

  for (const [id, queries] of Object.entries(QUERIES)) {
    let n = 0;
    for (const q of queries) {
      if (n >= 4) break;
      await sleep(1500);
      let cands = [];
      try {
        cands = await search(q);
      } catch (e) {
        console.log(`! ${id} (${q}): ${e.message}`);
        continue;
      }
      for (const c of cands) {
        if (n >= 4) break;
        try {
          const buf = await get(c.info.thumburl, true);
          if (buf.length < 5000) continue;
          const ext = (c.info.thumburl.match(/\.(jpe?g|png|webp)$/i) || [, '.jpg'])[1].toLowerCase().replace('jpeg', 'jpg');
          const file = `${id}-${n + 1}.${ext}`;
          fs.writeFileSync(path.join(CAND_DIR, file), buf);
          const m = c.info.extmetadata || {};
          found.push({
            id,
            file,
            title: c.title.replace(/^File:/, ''),
            author: stripHtml((m.Artist || {}).value || '') || 'Desconocido',
            license: stripHtml((m.LicenseShortName || {}).value || '') || 'Wikimedia Commons',
            licenseUrl: stripHtml((m.LicenseUrl || {}).value || ''),
            source: `https://commons.wikimedia.org/wiki/${encodeURIComponent(c.title.replace(/ /g, '_'))}`,
          });
          n++;
        } catch (e) {
          /* siguiente */
        }
      }
    }
    console.log(`${id}: ${n} candidato(s)`);
  }

  // hoja de contactos
  const groups = {};
  found.forEach((f) => (groups[f.id] = groups[f.id] || []).push(f));
  const body = Object.entries(groups)
    .map(
      ([id, list]) =>
        `<h4>${id}</h4><div class="row">` +
        list
          .map(
            (f) =>
              `<figure><img src="app-habitos/assets/machines/_candidates/${f.file}"><figcaption>${f.file}<br><small>${f.title}</small></figcaption></figure>`
          )
          .join('') +
        `</div>`
    )
    .join('\n');

  const html = `<!doctype html>
<meta charset="utf-8">
<style>
body{background:#111;color:#eee;font-family:sans-serif;margin:12px}
.row{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:6px}
figure{margin:0;background:#1e1e1e;border-radius:8px;padding:6px;text-align:center}
img{width:100%;height:150px;object-fit:contain;background:#000}
figcaption{font-size:11px;word-break:break-word}
small{color:#999}
h4{margin:14px 0 6px;color:#a78bfa}
</style>
<h3>Candidatos Wikimedia</h3>
${body}`;

  const out = path.join(ROOT, '..', 'machine-photos.html');
  fs.writeFileSync(out, html);
  fs.writeFileSync(path.join(ROOT, 'data', 'machineCandidates.json'), JSON.stringify(found, null, 2));
  console.log(`\n${found.length} candidatos → ${out}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
