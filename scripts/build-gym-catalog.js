/**
 * Genera `data/gymCatalog.ts` a partir del catálogo de openGym (https://github.com/DuarteSantos8/openGym).
 *
 *   node scripts/build-gym-catalog.js
 *
 * Descarga (o reutiliza con --local) tres fuentes:
 *   - frontend/src/lib/exercises-data.js   → 5.632 ejercicios (id, nombre, músculo, equipo, machineKind)
 *   - frontend/src/exercise-names/es.js    → nombres en español
 *   - frontend/src/lib/machine-kinds.js    → tipos de máquina del selector "¿qué tiene tu gimnasio?"
 *
 * No copia imágenes ni animaciones: esas están licenciadas solo para openGym.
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
  const file = path.join(CACHE, name + '.js');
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

async function main() {
  const [exTxt, namesTxt, kindsTxt] = await Promise.all([
    source('exercises'), source('names'), source('kinds'),
  ]);

  const EXDB = parseJsonCall(exTxt);
  const NAMES = parseJsonCall(namesTxt);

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
    });
  }

  const all = [...exercises, ...free];
  const lines = [
    '// GENERADO por scripts/build-gym-catalog.js — no editar a mano.',
    '// Catálogo de ejercicios basado en openGym (https://github.com/DuarteSantos8/openGym), AGPL-3.0.',
    '// Solo se incluyen datos de texto (nombres y músculos): sin imágenes ni animaciones,',
    '// que están licenciadas exclusivamente para openGym.',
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
  console.log(`Total: ${all.length} → ${OUT}`);
  const size = fs.statSync(OUT).size;
  console.log(`Tamaño: ${(size / 1024).toFixed(1)} KB`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
