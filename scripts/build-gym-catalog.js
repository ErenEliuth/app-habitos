/**
 * Genera `data/gymCatalog.ts` a partir del catálogo de openGym (https://github.com/DuarteSantos8/openGym)
 * y las animaciones de Exercises_Dataset (https://github.com/azilRababe/Exercises_Dataset).
 *
 *   node scripts/build-gym-catalog.js [--local]
 *
 * Descarga (o reutiliza con --local) las fuentes:
 *   - openGym frontend/src/lib/exercises-data.js   → 5.632 ejercicios (id, nombre, músculo, equipo, machineKind)
 *   - openGym frontend/src/exercise-names/es.js    → nombres en español
 *   - openGym frontend/src/lib/machine-kinds.js    → tipos de máquina del selector "¿qué tiene tu gimnasio?"
 *   - Exercises_Dataset gifs_data.json             → animaciones GIF por nombre de ejercicio
 *
 * Los GIF se emparejan por nombre (exacto, sin ruido y difuso) y solo se
 * guardan las URLs: las imágenes no se copian a la app.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const RAW = 'https://raw.githubusercontent.com/DuarteSantos8/openGym/main/frontend/src';
const CACHE = path.join(require('os').tmpdir(), 'opengym');
const OUT = path.join(__dirname, '..', 'data', 'gymCatalog.ts');
const LOCAL = process.argv.includes('--local');

const SOURCES = {
  exercises: `${RAW}/lib/exercises-data.js`,
  names: `${RAW}/exercise-names/es.js`,
  kinds: `${RAW}/lib/machine-kinds.js`,
  gifs: 'https://raw.githubusercontent.com/azilRababe/Exercises_Dataset/main/gifs_data.json',
};

function get(url) {
  return new Promise((resolve, reject) => {
    https
      .get(url, (res) => {
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          res.resume();
          return get(res.headers.location).then(resolve, reject);
        }
        if (res.statusCode !== 200) {
          res.resume();
          return reject(new Error(`HTTP ${res.statusCode} en ${url}`));
        }
        let b = '';
        res.setEncoding('utf8');
        res.on('data', (c) => (b += c));
        res.on('end', () => resolve(b));
      })
      .on('error', reject);
  });
}

async function source(name) {
  const ext = name === 'gifs' ? '.json' : '.js';
  const file = path.join(CACHE, name + ext);
  if (LOCAL && fs.existsSync(file)) return fs.readFileSync(file, 'utf8');
  const txt = await get(SOURCES[name]);
  fs.mkdirSync(CACHE, { recursive: true });
  fs.writeFileSync(file, txt, 'utf8');
  return txt;
}

// Extrae el literal de string que sigue a JSON.parse( respetando escapes de JavaScript.
function parseJsonCall(txt) {
  const i = txt.indexOf('JSON.parse(');
  const q = txt.indexOf("'", i);
  let out = '';
  for (let p = q + 1; p < txt.length; p++) {
    const c = txt[p];
    if (c === '\\') {
      const n = txt[p + 1];
      if (n === 'u') {
        out += String.fromCharCode(parseInt(txt.slice(p + 2, p + 6), 16));
        p += 5;
      } else if (n === 'n') out += '\n';
      else if (n === 't') out += '\t';
      else if (n === 'r') out += '\r';
      else out += n;
      p++;
      continue;
    }
    if (c === "'") break;
    out += c;
  }
  return JSON.parse(out);
}

// Etiquetas de máquina en español (id de openGym → texto de la app)
const MACHINE_ES = {
  'leg-press': 'Prensa de piernas',
  'hack-squat': 'Sentadilla hack',
  'squat-machine': 'Máquina de sentadilla',
  'belt-squat': 'Sentadilla con cinturón',
  'leg-extension': 'Extensión de cuádriceps',
  'leg-curl': 'Curl de pierna',
  'calf-raise': 'Máquina de gemelos',
  'hip-thrust': 'Máquina de hip thrust',
  'hip-abduction': 'Abducción / aducción de cadera',
  'glute-machine': 'Patada de glúteo',
  'chest-press': 'Press de pecho',
  'pec-deck': 'Mariposa (pec deck)',
  'shoulder-press': 'Press de hombros',
  'lateral-raise': 'Elevación lateral',
  'triceps-machine': 'Extensión de tríceps / fondos',
  'lat-pulldown': 'Jalón al pecho',
  'seated-row': 'Remo sentado',
  't-bar-row': 'Remo en T',
  'biceps-curl': 'Curl de bíceps',
  'back-extension': 'Hiperextensión de espalda',
  smith: 'Máquina Smith',
  'assisted-pullup': 'Dominadas asistidas',
  'ab-machine': 'Máquina de abdominales',
  'push-sled': 'Carro de empuje',
  cardio: 'Cardio (cinta, bici, remo)',
  pilates: 'Reformer de Pilates',
  other: 'Otras máquinas',
};

// Día de entrenamiento al que pertenece cada máquina
const MACHINE_DAY = {
  'leg-press': 'piernas', 'hack-squat': 'piernas', 'squat-machine': 'piernas', 'belt-squat': 'piernas',
  'leg-extension': 'piernas', 'leg-curl': 'piernas', 'calf-raise': 'piernas', 'hip-thrust': 'piernas',
  'hip-abduction': 'piernas', 'glute-machine': 'piernas',
  'chest-press': 'pecho', 'pec-deck': 'pecho',
  'shoulder-press': 'hombros', 'lateral-raise': 'hombros',
  'triceps-machine': 'brazos', 'biceps-curl': 'brazos',
  'lat-pulldown': 'espalda', 'seated-row': 'espalda', 't-bar-row': 'espalda',
  'back-extension': 'espalda', 'assisted-pullup': 'espalda',
  'ab-machine': 'core',
  'push-sled': 'cardio', cardio: 'cardio',
  smith: 'fullbody', pilates: 'fullbody', other: 'fullbody',
};

const GROUP_ES = { legs: 'Piernas', push: 'Empuje', pull: 'Tirón', racks: 'Smith y asistidos', more: 'Otros' };

const DAYS = [
  { id: 'piernas', name: 'Piernas', icon: 'directions-walk', muscles: ['quads', 'glutes', 'hamstrings', 'calves', 'adductors', 'abductors'] },
  { id: 'pecho', name: 'Pecho', icon: 'fitness-center', muscles: ['pectorals'] },
  { id: 'espalda', name: 'Espalda', icon: 'accessibility', muscles: ['lats', 'upper back', 'traps', 'rhomboids', 'spine'] },
  { id: 'hombros', name: 'Hombros', icon: 'sports-gymnastics', muscles: ['front delts', 'side delts', 'rear delts'] },
  { id: 'brazos', name: 'Brazos', icon: 'fitness-center', muscles: ['biceps', 'triceps', 'forearms'] },
  { id: 'core', name: 'Core', icon: 'self-improvement', muscles: ['abs', 'obliques', 'hip flexors'] },
  { id: 'cardio', name: 'Cardio', icon: 'directions-run', muscles: ['cardiovascular system'] },
  { id: 'fullbody', name: 'Cuerpo completo', icon: 'fitness-center', muscles: [] },
];

const MUSCLE_ES = {
  quads: 'Cuádriceps', glutes: 'Glúteos', hamstrings: 'Isquiotibiales', calves: 'Gemelos',
  adductors: 'Aductores', abductors: 'Abductores', pectorals: 'Pectoral',
  'front delts': 'Deltoides frontal', 'side delts': 'Deltoides lateral', 'rear delts': 'Deltoides posterior',
  lats: 'Dorsales', 'upper back': 'Espalda alta', traps: 'Trapecios', rhomboids: 'Romboides',
  spine: 'Columna', abs: 'Abdomen', obliques: 'Oblicuos', 'hip flexors': 'Flexores de cadera',
  biceps: 'Bíceps', triceps: 'Tríceps', forearms: 'Antebrazos',
  'cardiovascular system': 'Sistema cardiovascular', core: 'Core',
  'levator scapulae': 'Elevador de la escápula', 'serratus anterior': 'Serrato', shins: 'Tibiales',
};

// Ejercicios que nunca queremos en una rutina automática
const SKIP = /yoga|stretch|mobility|pose$|\bstretching\b|stretches/i;
// Compuestos: van primero en la rutilla
const COMPOUND = /press|squat|prensa|sentadilla|row|remo|pulldown|jal[oó]n|deadlift|peso muerto|dip|fondos|pull-?up|dominada|lunge|zancada|hip thrust|encogimiento|shrug|raise lateral|elevaci[oó]n lateral/i;

function dayOfMuscles(muscles) {
  for (const d of DAYS) {
    if (d.id === 'fullbody') continue;
    if (muscles.some((m) => d.muscles.includes(m))) return d.id;
  }
  return 'fullbody';
}

// ---------- Emparejamiento con las animaciones de Exercises_Dataset ----------
const STOP = new Set(['with', 'and', 'the', 'on', 'of', 'at', 'for', 'a', 'an', 'using', 'in', 'to', 'by', 'from', 'is', 'as']);
const NOISE = new Set([
  'lever', 'plate', 'loaded', 'machine', 'machines', 'seated', 'standing', 'sitting', 'cable', 'smith',
  'weight', 'weights', 'barbell', 'dumbbell', 'band', 'bands', 'kettlebell', 'body', 'assisted',
  'alternate', 'alternating', 'version', 'free', 'floor', 'exercise',
]);

function tokens(s) {
  return String(s)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .split(' ')
    .filter((w) => w && !STOP.has(w));
}
const keyOf = (s) => tokens(s).join(' ');
const noiseKeyOf = (s) => tokens(s).filter((w) => !NOISE.has(w)).join(' ');

function jaccard(a, b) {
  const B = new Set(b);
  let inter = 0;
  for (const x of a) if (B.has(x)) inter++;
  return inter / (a.size + B.size - inter);
}

// Construye un buscador de GIF para un nombre de ejercicio en inglés.
function buildGifFinder(gifs) {
  const exact = new Map();
  const noNoise = new Map();
  for (const g of gifs) {
    const k = keyOf(g.title);
    const kn = noiseKeyOf(g.title);
    if (k && !exact.has(k)) exact.set(k, g.gif_url);
    if (kn && !noNoise.has(kn)) noNoise.set(kn, g.gif_url);
  }
  const entries = gifs.map((g) => ({ toks: new Set(tokens(g.title).filter((w) => !NOISE.has(w))), url: g.gif_url }));

  return function find(nameEn) {
    const k = keyOf(nameEn);
    if (exact.has(k)) return exact.get(k);
    const kn = noiseKeyOf(nameEn);
    if (kn && noNoise.has(kn)) return noNoise.get(kn);
    const et = tokens(nameEn).filter((w) => !NOISE.has(w));
    if (et.length < 2) return null;
    const set = new Set(et);
    let best = null;
    let bestScore = 0;
    for (const e of entries) {
      if (e.toks.size < 2) continue;
      const j = jaccard(set, e.toks);
      if (j > bestScore) {
        bestScore = j;
        best = e;
      }
    }
    return bestScore >= 0.6 ? best.url : null;
  };
}

async function main() {
  const [exTxt, namesTxt, kindsTxt, gifsTxt] = await Promise.all([
    source('exercises'), source('names'), source('kinds'), source('gifs'),
  ]);

  const EXDB = parseJsonCall(exTxt);
  const NAMES = parseJsonCall(namesTxt);
  const GIFS = JSON.parse(gifsTxt);
  const findGif = buildGifFinder(GIFS);

  // Máquinas: del array MACHINE_KINDS del archivo original
  const kindIds = [...kindsTxt.matchAll(/\{ id: '([a-z0-9-]+)', group: '([a-z]+)'/g)].map((m) => ({
    id: m[1], group: m[2],
  }));

  const machines = kindIds
    .filter((k) => MACHINE_ES[k.id])
    .map((k) => ({
      id: k.id,
      name: MACHINE_ES[k.id],
      day: MACHINE_DAY[k.id] || 'fullbody',
      group: GROUP_ES[k.group] || k.group,
      icon: (DAYS.find((d) => d.id === (MACHINE_DAY[k.id] || 'fullbody')) || DAYS[7]).icon,
    }));

  const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  const exercises = [];
  for (const e of EXDB) {
    const mk = e.mk;
    if (!mk || mk === 'none') continue; // solo ejercicios con máquina propia
    if (!MACHINE_ES[mk]) continue;
    if (SKIP.test(e.n)) continue;

    const muscles = [e.tg, e.mg, ...(e.sm || [])].filter(Boolean);
    const day = MACHINE_DAY[mk] ? MACHINE_DAY[mk] : dayOfMuscles(muscles);
    const name = NAMES[e.id] || capitalize(e.n);

    exercises.push({
      id: e.id,
      name,
      machine: mk,
      target: MUSCLE_ES[e.tg] || e.tg,
      day,
      compound: COMPOUND.test(name) || COMPOUND.test(e.n),
      gif: findGif(e.n),
    });
  }

  // Fallback de peso corporal: si un día no tiene ninguna máquina, se cubre con cuerpo libre
  const free = [];
  const wanted = { piernas: 4, pecho: 4, espalda: 4, hombros: 3, brazos: 3, core: 4, cardio: 3 };
  for (const e of EXDB) {
    if (e.eq !== 'body weight' || e.mk) continue;
    if (SKIP.test(e.n) || (e.cat && /yoga|stretch|mobility|plyometric/i.test(e.cat))) continue;
    const day = dayOfMuscles([e.tg, e.mg].filter(Boolean));
    if (!wanted[day]) continue;
    const n = free.filter((f) => f.day === day).length;
    if (n >= wanted[day]) continue;
    free.push({
      id: e.id,
      name: NAMES[e.id] || capitalize(e.n),
      machine: null,
      target: MUSCLE_ES[e.tg] || e.tg,
      day,
      compound: COMPOUND.test(e.n),
      gif: findGif(e.n),
    });
  }

  const all = [...exercises, ...free];
  const withGif = all.filter((e) => e.gif).length;
  const lines = [
    '// GENERADO por scripts/build-gym-catalog.js — no editar a mano.',
    '// Catálogo basado en openGym (https://github.com/DuarteSantos8/openGym), AGPL-3.0,',
    '// solo con datos de texto (sin sus imágenes, licenciadas aparte).',
    '// Los GIF proceden de Exercises_Dataset (https://github.com/azilRababe/Exercises_Dataset),',
    '// MIT: solo se guardan las URLs de los animaciones, no los archivos.',
    '',
    "export type GymDay = 'piernas' | 'pecho' | 'espalda' | 'hombros' | 'brazos' | 'core' | 'cardio' | 'fullbody';",
    '',
    'export type GymMachine = {',
    '  id: string;',
    '  name: string;',
    '  day: GymDay;',
    '  group: string;',
    '  icon: string;',
    '};',
    '',
    'export type GymExercise = {',
    '  id: string;',
    '  name: string;',
    '  machine: string | null; // id de GymMachine, o null = peso corporal (fallback)',
    '  target: string;',
    '  day: GymDay;',
    '  compound: boolean;',
    '  gif?: string | null; // animación (Exercises_Dataset) si se encontró coincidencia',
    '};',
    '',
    'export const GYM_DAYS = ' + JSON.stringify(DAYS.map(({ id, name, icon }) => ({ id, name, icon })), null, 2) + ' as const;',
    '',
    'export const GYM_MACHINES: GymMachine[] = ' + JSON.stringify(machines, null, 2) + ';',
    '',
    'export const GYM_EXERCISES: GymExercise[] = ' + JSON.stringify(all, null, 2) + ';',
    '',
  ];

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, lines.join('\n'), 'utf8');

  console.log(`Máquinas: ${machines.length}`);
  console.log(`Ejercicios de máquina: ${exercises.length}`);
  console.log(`Fallback cuerpo libre: ${free.length}`);
  console.log(`Con animación GIF: ${withGif}/${all.length}`);
  console.log(`Total: ${all.length} → ${OUT}`);
  const size = fs.statSync(OUT).size;
  console.log(`Tamaño: ${(size / 1024).toFixed(1)} KB`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
