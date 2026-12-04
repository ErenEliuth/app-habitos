// Post-proceso del export de Expo para GitHub Pages.
// Expo publica los assets con hash (FontAwesome.<hash>.ttf), pero en runtime
// @expo/vector-icons pide la ruta SIN hash (FontAwesome.ttf). GitHub Pages
// devolvía 404 y useFonts lanzaba un NetworkError que tumaba toda la app.
// Este script duplica cada asset a su nombre sin hash.
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'dist', 'assets');
let copied = 0;

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
      continue;
    }
    const m = entry.name.match(/^(.*)\.([0-9a-f]{32})(\.[A-Za-z0-9]+)$/);
    if (!m) continue;
    const target = path.join(dir, `${m[1]}${m[3]}`);
    if (!fs.existsSync(target)) {
      fs.copyFileSync(full, target);
      copied++;
    }
  }
}

walk(root);

// GitHub Pages: la rama gh-pages tenía un .gitignore con "node_modules/",
// y gh-pages ejecuta `git add .` dentro de esa rama. Eso impedía publicar
// todos los assets de iconos/fuentes (assets/node_modules/**). Se escribe un
// .gitignore sin reglas dentro de dist para sobreescribirlo al copiar.
const gitignore = path.join(__dirname, '..', 'dist', '.gitignore');
fs.writeFileSync(
  gitignore,
  '# Archivos publicados en GitHub Pages.\n# No añadir reglas de exclusion: rompe los assets de iconos y fuentes.\n'
);

console.log(`fix-asset-paths: ${copied} asset(s) duplicados sin hash.`);