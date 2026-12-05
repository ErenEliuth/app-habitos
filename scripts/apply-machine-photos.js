/**
 * Copia los candidatos elegidos a su sitio final, actualiza los metadatos
 * y regenera `data/machinePhotos.ts`.
 *
 *   node scripts/apply-machine-photos.js
 *
 * Los ganadores se indican en WINNERS (id → archivo en _candidates/).
 * Un id con valor `null` se queda SIN foto (se usará el icono).
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const CAND = path.join(ROOT, 'assets', 'machines', '_candidates');
const MACH = path.join(ROOT, 'assets', 'machines');
const META = path.join(ROOT, 'data', 'machinePhotos.meta.json');
const TS = path.join(ROOT, 'data', 'machinePhotos.ts');

// Candidatos elegidos tras la revisión visual de la hoja de contactos.
// Candidatos elegidos tras la revisión visual de la hoja de contactos.
// id → archivo en _candidates/ (o null = sin foto, se usa el icono)
const WINNERS = {
  cardio: 'cardio-3..jpg', // fila de cintas de correr en un gimnasio
  smith: 'smith-4..jpg', // sentadilla en máquina Smith
  'triceps-machine': 'triceps-machine-4..jpg', // estación de polea de tríceps
  'ab-machine': 'ab-machine-2..jpg', // máquina de abdominales en uso
  'biceps-curl': 'biceps-curl-2..jpg', // máquina de curl de bíceps
  't-bar-row': 't-bar-row-2..jpg', // dibujo técnico del remo en T
  'back-extension': null, // sin foto útil → icono
  'belt-squat': null,
  'push-sled': null,
  'hip-thrust': null,
  'glute-machine': null,
  'lateral-raise': null,
  'assisted-pullup': null,
};

const cands = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'machineCandidates.json'), 'utf8'));
const meta = fs.existsSync(META) ? JSON.parse(fs.readFileSync(META, 'utf8')) : {};

// elimina las fotos finales de los ids que ahora no tienen foto
for (const [id, winner] of Object.entries(WINNERS)) {
  if (winner === null && meta[id]) {
    const f = path.join(MACH, meta[id].file);
    if (fs.existsSync(f)) fs.unlinkSync(f);
    delete meta[id];
    console.log(`- ${id}: sin foto`);
    continue;
  }
  if (!winner) continue;

  const c = cands.find((x) => x.id === id && x.file === winner);
  if (!c) {
    console.log(`! ${id}: candidato "${winner}" no encontrado`);
    continue;
  }
  const src = path.join(CAND, c.file);
  if (!fs.existsSync(src)) {
    console.log(`! ${id}: falta el archivo ${c.file}`);
    continue;
  }
  // extensión final = extensión del candidato
  const finalFile = `${id}${path.extname(c.file)}`;
  fs.copyFileSync(src, path.join(MACH, finalFile));
  meta[id] = {
    id,
    file: finalFile,
    title: c.title,
    author: c.author,
    license: c.license,
    licenseUrl: c.licenseUrl,
    source: c.source,
    bytes: fs.statSync(path.join(MACH, finalFile)).size,
  };
  console.log(`+ ${id} ← ${c.file} (${c.title})`);
}

fs.writeFileSync(META, JSON.stringify(meta, null, 2), 'utf8');

// regenera machinePhotos.ts
const entries = Object.values(meta).sort((a, b) => a.id.localeCompare(b.id));
const imports = entries.map((a, i) => `import p${i} from '../assets/machines/${a.file}';`);
const map = entries.map((a, i) => `  '${a.id}': p${i},`).join('\n');
const ts = [
  '// GENERADO por scripts/fetch-machine-photos.js + apply-machine-photos.js — no editar a mano.',
  '// Fotos de Wikimedia Commons: ver assets/machines/ATTRIBUTION.md (autor y licencia).',
  '',
  ...imports,
  '',
  'export const MACHINE_PHOTOS: Record<string, string> = {',
  map,
  '};',
  '',
].join('\n');
fs.writeFileSync(TS, ts, 'utf8');

// regenera ATTRIBUTION.md
const attr = [
  '# Créditos de fotografías',
  '',
  'Fotos descargadas de Wikimedia Commons (`scripts/fetch-machine-photos.js`,',
  '`scripts/find-machine-photos.js`, `scripts/apply-machine-photos.js`).',
  'Cada foto conserva la licencia de su autor original.',
  '',
  '| Máquina | Archivo | Autor | Licencia | Fuente |',
  '|---|---|---|---|---|',
  ...entries.map(
    (a) =>
      `| ${a.id} | ${a.file} | ${String(a.author).replace(/\|/g, '/')} | [${a.license}](${a.licenseUrl || a.source}) | [commons](${a.source}) |`
  ),
  '',
].join('\n');
fs.writeFileSync(path.join(MACH, 'ATTRIBUTION.md'), attr, 'utf8');

const total = entries.reduce((s, a) => s + a.bytes, 0);
console.log(`\nTotal: ${entries.length} fotos · ${(total / 1024).toFixed(0)} KB`);
