/**
 * Descarga fotos de máquinas de gimnasio desde Wikimedia Commons (licencias libres)
 * y genera `data/machinePhotos.ts` con los imports estáticos.
 *
 *   node scripts/fetch-machine-photos.js [--force]
 *
 * - Por cada máquina busca en Commons el mejor archivo (foto, no SVG/diagrama).
 * - Guarda el thumbnail de 400 px en `assets/machines/<id>.<ext>`.
 * - Escribe los metadatos (autor, licencia, fuente) en
 *   `data/machinePhotos.meta.json` y `assets/machines/ATTRIBUTION.md`.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'assets', 'machines');
const TS_OUT = path.join(ROOT, 'data', 'machinePhotos.ts');
const META_OUT = path.join(ROOT, 'data', 'machinePhotos.meta.json');
const ATTR_OUT = path.join(OUT_DIR, 'ATTRIBUTION.md');
const UA = 'SanctuaryApp/1.0 (app de habitos; contacto: ereneliuth)';

const FORCE = process.argv.includes('--force');

// id de máquina → términos de búsqueda (en orden; se usa el primero que dé resultado válido)
const SEARCH = {
  'leg-press': ['leg press machine', '45 degree leg press'],
  'hack-squat': ['hack squat machine', 'hack squat'],
  'squat-machine': ['squat machine gym', 'pendulum squat machine'],
  'belt-squat': ['belt squat machine', 'belt squat'],
  'leg-extension': ['leg extension machine', 'leg extension'],
  'leg-curl': ['leg curl machine', 'lying leg curl', 'leg curl'],
  'calf-raise': ['seated calf raise machine', 'calf raise machine', 'calf raise'],
  'hip-thrust': ['hip thrust machine', 'hip thrust', 'glute bridge machine'],
  'hip-abduction': ['hip abduction machine', 'hip abductor machine'],
  'glute-machine': ['glute machine gym', 'glute kickback machine', 'hip extension machine'],
  'chest-press': ['chest press machine', 'seated chest press machine'],
  'pec-deck': ['pec deck machine', 'pec deck', 'butterfly machine gym'],
  'shoulder-press': ['shoulder press machine', 'overhead press machine'],
  'lateral-raise': ['lateral raise machine', 'shoulder lateral raise machine'],
  'triceps-machine': ['triceps press machine', 'triceps extension machine', 'triceps machine'],
  'biceps-curl': ['biceps curl machine', 'arm curl machine', 'preacher curl machine'],
  'lat-pulldown': ['lat pulldown machine', 'lat pulldown'],
  'seated-row': ['seated cable row machine', 'seated row machine'],
  't-bar-row': ['t bar row machine', 't-bar row'],
  'back-extension': ['back extension machine', 'hyperextension machine', 'hyperextension bench', 'roman chair exercise'],
  'assisted-pullup': ['assisted pull up machine', 'assisted chin up machine', 'chin assist machine', 'assisted dip machine'],
  'ab-machine': ['ab crunch machine', 'abdominal machine gym', 'crunch machine gym'],
  'push-sled': ['push sled gym', 'prowler sled', 'sled push'],
  cardio: ['treadmill', 'exercise bike gym', 'stationary bike gym'],
  pilates: ['pilates reformer'],
  smith: ['smith machine'],
  other: ['gym equipment machines', 'fitness machines gym'],
};

// Palabras que NO deben aparecer nunca en el título (fotos irrelevantes)
const BAD_TITLE =
  /logo|icon|diagram|chart|poster|cover|screenshot|seal|flag|vase|sculpt|museum|ancient|ruin|pottery|coin|drawing|sketch|engraving|painting|statue/i;
const OK_EXT = /\.(jpe?g|png|webp)$/i;

// Para cada máquina: MUST = todas las palabras que deben estar en el título
// (se comparan con y sin espacios), AVOID = si aparece una, se descarta.
const MUST = {
  'leg-press': ['leg press'],
  'hack-squat': ['hack squat'],
  'squat-machine': ['squat'],
  'belt-squat': ['belt squat'],
  'leg-extension': ['leg extension'],
  'leg-curl': ['leg curl'],
  'calf-raise': ['calf raise'],
  'hip-thrust': ['hip thrust'],
  'hip-abduction': ['abduct'],
  'glute-machine': ['glute', 'kickback'],
  'chest-press': ['chest press'],
  'pec-deck': ['pec deck', 'butterfly'],
  'shoulder-press': ['shoulder press'],
  'lateral-raise': ['lateral raise'],
  'triceps-machine': ['triceps press', 'triceps extension machine', 'triceps machine'],
  'biceps-curl': ['biceps curl', 'preacher curl', 'arm curl'],
  'lat-pulldown': ['lat pulldown', 'pulldown'],
  'seated-row': ['seated row', 'cable row'],
  't-bar-row': ['t bar'],
  'back-extension': ['back extension', 'hyperextension'],
  'assisted-pullup': ['assisted pull', 'chin assist', 'assist'],
  'ab-machine': ['ab crunch', 'crunch machine', 'abdominal machine'],
  'push-sled': ['push sled', 'prowler', 'sled push'],
  cardio: ['treadmill', 'exercise bike', 'stationary bike', 'elliptical'],
  pilates: ['reformer', 'pilates'],
  smith: ['smith'],
  other: ['gym', 'fitness'],
};
// Cualquier must basta (OR). Si no hay ningún candidato con must, no se lleva foto.
const AVOID = {
  'squat-machine': ['ball', 'bosu'],
  'calf-raise': ['dumbbell', 'barbell', 'standing'],
  'chest-press': ['push up', 'push-up'],
  'lateral-raise': ['dumbbell', 'barbell'],
  'biceps-curl': ['dumbbell', 'barbell'],
  'ab-machine': ['medball', 'medicine ball', 'floor', 'mat', 'numbers', 'aerobic'],
  'push-sled': ['skeleton', 'roller'],
  'assisted-pullup': ['medball'],
  cardio: ['walk'],
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function scoreTitle(id, title) {
  const t = title.toLowerCase();
  const tn = t.replace(/[^a-z0-9]/g, ''); // sin espacios ni guiones
  if (BAD_TITLE.test(t)) return -100;
  for (const w of AVOID[id] || []) {
    if (t.includes(w) || tn.includes(w.replace(/[^a-z0-9]/g, ''))) return -50;
  }
  const musts = MUST[id] || [];
  let score = 0;
  for (const w of musts) {
    if (t.includes(w) || tn.includes(w.replace(/[^a-z0-9]/g, ''))) score += 10;
  }
  if (score <= 0) return score; // sin ninguna palabra clave: no sirve
  if (/\bmachine\b|\bmachines\b/.test(t)) score += 3; // prefiere la máquina al suelto
  if (/exercise|workout|doing|using|athlete|girl|man|woman/.test(t)) score += 1;
  return score;
}

function get(url, asBuffer, attempt = 0) {
  return new Promise((resolve, reject) => {
    https
      .get(url, { headers: { 'User-Agent': UA, Accept: '*/*' } }, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          return get(res.headers.location, asBuffer, attempt).then(resolve, reject);
        }
        if (res.statusCode === 429 && attempt < 6) {
          // Rate limit de Wikimedia: espera y reintenta
          res.resume();
          const wait = 5000 * (attempt + 1);
          return setTimeout(() => get(url, asBuffer, attempt + 1).then(resolve, reject), wait);
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode} en ${url}`));
        }
        const chunks = [];
        res.on('data', (c) => chunks.push(c));
        res.on('end', () => {
          const buf = Buffer.concat(chunks);
          resolve(asBuffer ? buf : buf.toString('utf8'));
        });
      })
      .on('error', (e) => {
        if (attempt < 3) return setTimeout(() => get(url, asBuffer, attempt + 1).then(resolve, reject), 2000);
        reject(e);
      });
  });
}

function stripHtml(s) {
  return String(s || '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

async function searchCommons(term) {
  const url =
    'https://commons.wikimedia.org/w/api.php?format=json&formatversion=2' +
    '&action=query&generator=search&gsrnamespace=6&gsrlimit=10' +
    '&gsrsearch=' + encodeURIComponent(term) +
    '&prop=imageinfo&iiprop=url|extmetadata|size&iiurlwidth=400';
  const txt = await get(url, false);
  const j = JSON.parse(txt);
  const pages = (j.query && j.query.pages) || [];
  return pages
    .filter((p) => p.imageinfo && p.imageinfo[0])
    .map((p) => ({ title: p.title, info: p.imageinfo[0] }))
    .filter(({ title, info }) => {
      const name = title.replace(/^File:/, '');
      if (!OK_EXT.test(name)) return false; // sin SVG u otros formatos
      if (!info.thumburl) return false;
      if ((info.size || 0) < 20000) return false; // casi vacío
      const meta = info.extmetadata || {};
      const lic = stripHtml((meta.LicenseShortName || {}).value || '');
      if (/non-free|fair use|copyrighted/i.test(lic)) return false;
      return true;
    });
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  let meta = {};
  if (fs.existsSync(META_OUT) && !FORCE) {
    try {
      meta = JSON.parse(fs.readFileSync(META_OUT, 'utf8'));
    } catch (_) {}
  }

  const entries = []; // { id, file, ext }
  const attribution = [];

  for (const id of Object.keys(SEARCH)) {
    // ¿ya está descargada? (si la foto guardada no sirve, se vuelve a buscar)
    const existing = fs.existsSync(META_OUT) ? meta[id] : null;
    const localFile = existing && path.join(OUT_DIR, existing.file);
    const validCache = existing && localFile && fs.existsSync(localFile) && scoreTitle(id, existing.title) > 0;
    if (!FORCE && validCache) {
      entries.push({ id, file: existing.file });
      attribution.push(existing);
      process.stdout.write(`= ${id} (cacheada)\n`);
      continue;
    }

    let saved = null;
    for (const term of SEARCH[id]) {
      if (saved) break;
      await sleep(1500); // cortesía con la API de Commons
      try {
        const cands = (await searchCommons(term))
          .map((c) => ({ ...c, score: scoreTitle(id, c.title.replace(/^File:/, '')) }))
          .filter((c) => c.score > 0)
          .sort((a, b) => b.score - a.score);
        for (const c of cands) {
          try {
            const buf = await get(c.info.thumburl, true);
            if (buf.length < 3000) continue;
            const ext = (c.info.thumburl.match(/\.(jpe?g|png|webp)$/i) || [, 'jpg'])[1]
              .toLowerCase()
              .replace(/^\.+/, '')
              .replace('jpeg', 'jpg');
            const file = `${id}.${ext}`;
            fs.writeFileSync(path.join(OUT_DIR, file), buf);
            const meta2 = c.info.extmetadata || {};
            saved = {
              id,
              file,
              title: c.title.replace(/^File:/, ''),
              author: stripHtml((meta2.Artist || {}).value || '') || 'Desconocido',
              license: stripHtml((meta2.LicenseShortName || {}).value || '') || 'Wikimedia Commons',
              licenseUrl: stripHtml((meta2.LicenseUrl || {}).value || ''),
              source: `https://commons.wikimedia.org/wiki/${encodeURIComponent(c.title.replace(/ /g, '_'))}`,
              bytes: buf.length,
            };
            process.stdout.write(`+ ${id} → ${saved.title} (${saved.license}, ${saved.bytes} B)\n`);
            break;
          } catch (e) {
            // siguiente candidato
          }
        }
      } catch (e) {
        process.stdout.write(`! ${id} (${term}): ${e.message}\n`);
      }
    }

    if (saved) {
      meta[id] = saved;
      entries.push({ id, file: saved.file });
      attribution.push(saved);
    } else {
      // Si la foto en caché era mala y no hay sustituta, se elimina
      if (existing && fs.existsSync(path.join(OUT_DIR, existing.file))) {
        fs.unlinkSync(path.join(OUT_DIR, existing.file));
        delete meta[id];
        process.stdout.write(`- ${id}: borrada la foto mala "${existing.title}"\n`);
      }
      process.stdout.write(`× ${id}: SIN FOTO (se usará el icono)\n`);
    }
  }

  // --- data/machinePhotos.ts con imports estáticos ---
  const imports = entries.map((e, i) => `import p${i} from '../assets/machines/${e.file}';`);
  const map = entries.map((e, i) => `  '${e.id}': p${i},`).join('\n');
  const ts = [
    '// GENERADO por scripts/fetch-machine-photos.js — no editar a mano.',
    '// Fotos de Wikimedia Commons: ver assets/machines/ATTRIBUTION.md (autor y licencia).',
    '',
    ...imports,
    '',
    'export const MACHINE_PHOTOS: Record<string, string> = {',
    map,
    '};',
    '',
  ].join('\n');
  fs.mkdirSync(path.dirname(TS_OUT), { recursive: true });
  fs.writeFileSync(TS_OUT, ts, 'utf8');
  fs.writeFileSync(META_OUT, JSON.stringify(meta, null, 2), 'utf8');

  // --- atribución ---
  const attr = [
    '# Créditos de fotografías',
    '',
    'Fotos descargadas de Wikimedia Commons mediante `scripts/fetch-machine-photos.js`.',
    'Cada foto conserva la licencia de su autor original.',
    '',
    '| Máquinas | Archivo | Autor | Licencia | Fuente |',
    '|---|---|---|---|---|',
    ...attribution.map(
      (a) =>
        `| ${a.id} | ${a.file} | ${a.author.replace(/\|/g, '/')} | [${a.license}](${a.licenseUrl || a.source}) | [commons](${a.source}) |`
    ),
    '',
  ].join('\n');
  fs.writeFileSync(ATTR_OUT, attr, 'utf8');

  const totalBytes = entries.reduce((s, e) => {
    try {
      return s + fs.statSync(path.join(OUT_DIR, e.file)).size;
    } catch (_) {
      return s;
    }
  }, 0);
  console.log(`\nFotos: ${entries.length}/${Object.keys(SEARCH).length} · ${(totalBytes / 1024).toFixed(0)} KB`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
