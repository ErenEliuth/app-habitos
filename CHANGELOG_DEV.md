# Bitácora de Desarrollo - App Hábitos (Sanctuary)

Este archivo contiene el registro de cambios, errores encontrados y sus soluciones para evitar repetirlos en el futuro.

## 📅 5 de Diciembre, 2026

### 0. Error: pantalla negra + "recarga" al marcar un hábito
- **Problema**: cada vez que se pulsaba el check de una tarea, la pantalla entera se ponía negra con el indicador de carga y volvía a cargar.
- **Causa**: en `hooks/useHabits.ts`, `load()` dependía de `profile?.xp`. Marcar un hábito sube el XP → cambia `profile` → React reejecutaba `load()` → `setLoading(true)` → la pantalla se reemplazaba por el `ActivityIndicator`.
- **Solución**:
    1. `load()` ahora solo depende de `user`; el perfil se lee desde una referencia (`profileRef`).
    2. `setLoading(true)` solo ocurre en la **primera** carga (`loadedRef`); las posteriores son `load({ silent: true })`.
    3. El check ahora se confirma en **una sola petición** (antes eran dos: insert + select), así el chulito aparece al instante.
- **Regla**: nunca poner estado de "carga global" en el mismo hook que se refresca por un cambio de XP/perfil.

---
### 1. Vista única: Agenda + Tareas en la misma pantalla
- **Petición**: "tenemos un apartado de agenda y otro de tarea, la idea es que sea uno solo y que se muestre todo en 1".
- **Solución**: `app/(tabs)/index.tsx` ahora renderiza **una sola lista** dentro del mismo `ScrollView`:
    - Sección **Agenda** → elementos con `start_time` (hora inicio + hora fin calculada).
    - Sección **Tareas** → elementos sin hora (checkbox, racha, meta numérica con barra y botón `+`).
    - Ambas secciones comparten la misma barra de progreso `hechos/total` y el mismo selector de semana.

### 2. Error: "Al crear una actividad no se refleja en el menú"
- **Causa 1 (la principal)**: `addHabit`, `updateHabit`, `deleteHabit` y `addLogAmount` **tragaban el error de Supabase** (`const { data } = ...` sin leer `error`). Si la inserción fallaba (faltaban columnas), la app no cerraba el modal ni mostraba nada: parecía que "no se guardaba".
- **Solución**: ahora todos leen `error`, hacen `setError(...)` y devuelven `null`/`false`. El editor muestra el mensaje en un recuadro rojo dentro del propio modal y la pantalla principal lo repite como banner. Tras guardar con éxito se muestra el aviso ««título» añadido a tu día ✓».
- **Causa 2**: `profiles` existía antes de los scripts, así que `CREATE TABLE IF NOT EXISTS` la saltó y **faltaban 7 columnas** (`xp`, `quit_start`, `quit_habit`, `price_per_pack`, `cigs_per_pack`, `onboarded`, `created_at`). Eso rompía XP, onboarding y el modo "Dejar".
    - **Solución**: nuevo script idempotente `supabase/schema_fix.sql` (añade columnas + RLS + trigger de perfil + backfill de usuarios existentes). **Hay que ejecutarlo en el editor SQL de Supabase.**
- **Prevención**: `isScheduled()` ahora tolera `frequency` nulo/undefined (evita que un registro viejo rompa toda la pantalla).

### 3. Metas de TIEMPO en "Dejar" (sin dinero)
- **Petición**: el apartado "Dejar" no era solo adicciones con dinero (fumar), también metas de tiempo como masturbación / redes / videojuegos, y en esas **solo debe contarse el tiempo, no el dinero**.
- **Cambios**:
    - `types/index.ts` → `Profile` gana `quit_kind` (`'consumo' | 'tiempo'`), `quit_freq` (veces/día) y `quit_minutes` (minutos/vez).
    - `app/(tabs)/quit.tsx` → el modal de configuración tiene selector **Tipo de meta**: en *Consumo* se pide precio y unidades; en *Tiempo* se piden veces al día y minutos por vez (sin campos de dinero, y `price_per_pack`/`cigs_per_pack` se guardan en 0).
    - Estadísticas: en *Tiempo* se muestran **Tiempo ganado**, **Ocasiones evitadas** y **Días libres**; en *Consumo* sigue el ahorro y lo no consumido.
    - Hitos: nueva lista `HEALTH_TIME` (enfoque, autocontrol, sistema de recompensa) en lugar de los hitos pulmonares de fumar.
    - Cabecera: muestra «Dejar: <meta>» + subtítulo según el tipo.
    - `supabase/schema.sql` y `supabase/schema_fix.sql` incluyen las 3 columnas nuevas (idempotentes).
- **Resiliencia**: `updateProfile()` en `utils/auth.tsx` reintenta sin las columnas nuevas si `schema_fix.sql` no está ejecutado, para no perder el resto del guardado.

### 4. Integración de openGym en Smart Gym
- **Petición**: el apartado Gym debe usar el catálogo real de [openGym](https://github.com/DuarteSantos8/openGym) (AGPL-3.0): catálogo de ejercicios, rutinas por día, selección tipo Tinder de las máquinas del gimnasio y rutina generada con esas máquinas.
- **Catálogo nuevo** `data/gymCatalog.ts` (generado, ~85 KB):
    - `scripts/build-gym-catalog.js` descarga de openGym `exercises-data.js` (5.632 ejercicios), `exercise-names/es.js` (nombres en español) y `machine-kinds.js` (tipos de máquina) y genera:
    - `GYM_MACHINES`: **27 máquinas** (prensa, hack, mariposa, jalón, remo, smith…) con su **día** (piernas, pecho, espalda, hombros, brazos, core, cardio, fullbody).
    - `GYM_EXERCISES`: **447 ejercicios** (422 de máquina + 25 de peso corporal de relleno) con nombre en español, músculo objetivo, día y si es compuesto.
    - `GYM_DAYS`: los 8 días de entrenamiento.
    - **No se copian imágenes ni animaciones**: están licenciadas solo para openGym (no AGPL). Solo datos de texto, con atribución en la cabecera del archivo.
    - Regenerar: `node scripts/build-gym-catalog.js --local` (usa la caché de `%TEMP%\opengym`).
- **Pantalla `app/(tabs)/gym.tsx` rehecha**:
    1. **Fase setup (Tinder)**: recorre las 27 máquinas con ✗/✓, botón «Terminar (n elegidas)» y barra de progreso. Al acabar se **reemplaza** el contenido de `gym_machines` (delete + insert) guardando el **id** de la máquina (antes se guardaba el nombre).
    2. **Fase rutina**: chips horizontales con los **8 días** (Piernas, Pecho, Espalda, Hombros, Brazos, Core, Cardio, Cuerpo completo). Al cambiar de día se regenera la rutina en local: ejercicios de las **máquinas elegidas** de ese día, ordenados compuestos primero, hasta 5 (4 en cardio), rellenos con peso corporal si faltan; en «Cuerpo completo» se toman de todas las máquinas (máx. 2 por máquina).
    3. **Peso sugerido**: consulta `gym_progress` del usuario (último registro por ejercicio); si fue «Fácil» sube +5 kg.
    4. Registro de progreso igual que antes (Fácil / Normal / Me costó) con el check al instante.
    5. Si no hay máquinas para el día → aviso + botón «Elegir máquinas»; botón «Cambiar mis máquinas» para repetir el setup.
- **Errores durante la integración**:
    - TS2353 `aliases` no existe en `GymMachine` → el generador metía un campo `aliases` que no estaba en el tipo; eliminado del script y regenerado.
    - PowerShell mostraba acentos rotos al leer los `.js` de openGym → era solo la consola (UTF-8 vs ANSI); los ficheros están bien. Usar `grep`/`read` para verificar acentos, no `Get-Content`.
- **Pendiente (recordatorio)**: ejecutar en Supabase SQL Editor las 3 columnas de metas de tiempo si aún no se hizo:
    ```sql
    alter table public.profiles add column if not exists quit_kind text not null default 'consumo';
    alter table public.profiles add column if not exists quit_freq integer not null default 1;
    alter table public.profiles add column if not exists quit_minutes integer not null default 10;
    ```

### 5. Smart Gym: plan por partes del cuerpo + fotos de máquinas + animaciones
- **Petición**: el Gym debe mostrar un **plan de rutinas por parte del cuerpo** (Piernas, Pecho, Espalda, Brazos, Hombros, Core, Cardio, Cuerpo completo — estilo lista de tarjetas), generado **con las máquinas que la persona eligió**, con **fotos de las máquinas** al elegirlas y **animaciones** de cada ejercicio. Fuentes propuestas por el usuario:
    - `Mohamed1Youssef/Gym-Machines-Classifier` → **no contiene imágenes** (solo un modelo `.pth` y vídeos de YouTube); se usó como inspiración.
    - `azilRababe/Exercises_Dataset` (MIT) → `gifs_data.json` con **~1.600 GIF** de ejercicios (URLs a fitnessprogramer.com).
- **Fotos de máquinas (Wikimedia Commons, licencias libres)**:
    - `scripts/fetch-machine-photos.js` → busca en Commons con términos por máquina, filtro estricto (TODAS las palabras clave en el título + lista de descarte) para no llevarse irrelevantes (una vasija romana para «belt squat», un trineo de 1900…), pausa 1,5 s y reintentos ante **HTTP 429**.
    - `scripts/find-machine-photos.js` → descarga 4 candidatos por máquina para elegirlos **visualmente** (hoja de contactos `machine-photos.html`).
    - `scripts/apply-machine-photos.js` → copia los ganadores, regenera `data/machinePhotos.ts` y `assets/machines/ATTRIBUTION.md`.
    - **20 de 27 máquinas con foto** (1,28 MB en `assets/machines/`); las 7 restantes (belt-squat, hip-thrust, glute-machine, lateral-raise, assisted-pullup, push-sled, back-extension) usan **icono** al no haber foto válida.
    - Atribución completa (autor, licencia, fuente) en `assets/machines/ATTRIBUTION.md`.
- **Animaciones (Exercises_Dataset)**:
    - `scripts/build-gym-catalog.js` descarga `gifs_data.json` y empareja por nombre del ejercicio en inglés: **exacto → sin ruido (lever/machine/seated/…) → difuso (Jaccard ≥ 0,6)**. Resultado: **234 de 447 ejercicios con GIF**; solo se guarda la URL (los GIF se cargan bajo demanda desde fitnessprogramer.com, no se empaquetan).
    - Campo `gif?: string | null` en `GymExercise`.
- **Pantalla `app/(tabs)/gym.tsx` rehecha con 3 fases**:
    1. **setup (Tinder)**: 27 máquinas con **foto real** (o icono) + ✗/✓ y «Terminar (n elegidas)»; guarda ids en `gym_machines` (delete + insert).
    2. **plan**: lista de tarjetas estilo «Plan / Tu rutina semanal» → cada tarjeta con icono del grupo, **«N ejercicios · M máquinas»**, miniatura de una máquina del día y chevron; cabecera con botón **Editar** (vuelve al escaneo).
    3. **routine**: al tocar una tarjeta se genera la rutina de ese día (compuestos primero, 4-5 ejercicios, relleno de peso corporal), con **botón «Ver animación»** que expande el GIF, peso sugerido desde `gym_progress`, registro Fácil/Normal/Difícil con check al instante, botón **«Generar otra rutina»** (rotación del orden) y «Cambiar mis máquinas».
- **Errores corregidos durante el desarrollo**:
    - TS2322 `gif: null` vs `gif?: string` → tipo cambiado a `string | null`.
    - TS2307 al importar `.jpg` → nuevo `types/assets.d.ts` con `declare module '*.jpg'` etc.
    - Archivos `calf-raise..jpg` (doble punto) → renombrados; el script usaba `'.jpg'` como extensión por defecto (con punto) — corregido a `'jpg'`.
    - Wikimedia **HTTP 429** al buscar muchas seguidas → pausa de 1,5 s + reintentos con espera progresiva.
- **Regenerar todo**: `node scripts/fetch-machine-photos.js` → `find-machine-photos.js` → `apply-machine-photos.js` → `build-gym-catalog.js --local`.

---

## 📅 15 de Abril, 2026

### 1. Error: Pantalla en Blanco en GitHub Pages (Error 404 / _expo)
- **Problema**: Al desplegar la web, se veía una pantalla blanca. La consola mostraba errores 404 al intentar cargar scripts dentro de la carpeta `_expo/`.
- **Causa**: GitHub Pages usa Jekyll por defecto, el cual ignora carpetas que empiezan con guion bajo (`_`). Como Expo guarda el bundle en `_expo`, el servidor no entregaba los archivos.
- **Solución**:
    1. Se creó el archivo `public/.nojekyll` para desactivar Jekyll en GitHub.
    2. Se modificó el script de `deploy` en `package.json` para incluir archivos ocultos (dotfiles).
    - **Script final**: `"deploy": "gh-pages -d dist -t"`.

---

### 2. Implementación de Autenticación con Supabase
- **Cambios**:
    - Se creó `utils/auth.tsx` con un `AuthProvider` para gestionar el estado global del usuario.
    - Se protegió el acceso a las pestañas (`(tabs)`) mediante una redirección automática a la pantalla de login si no hay sesión activa.
    - Se creó la carpeta `app/(auth)/` con el archivo `login.tsx`.

---

### 3. Mejora de UX en el Registro de Usuario
- **Problema**: El flujo de "Crear Cuenta" era confuso porque había dos botones de acción principal y no se daba feedback claro sobre la confirmación por email.
- **Solución**:
    - Se implementó un **toggle (interruptor)** de modo (Login / Registro).
    - Se simplificó la UI a un solo botón de acción dinámico.
    - Se añadió una comprobación de `data.session` en el registro. Si Supabase requiere confirmar email, se muestra un aviso explícito al usuario; de lo contrario, entra automáticamente.

---

### 4. Nuevos campos en el Registro (Metadata)
- **Cambios**:
    - Se agregó el campo **Nombre de Usuario** al formulario cuando el modo es `Registrarse`.
    - Esta información se guarda en el objeto `user_metadata` de Supabase al crear la cuenta.
    - Se eliminó el campo "Tipo de Usuario" por requerimiento del usuario.

---

### 5. Error 404 en Sub-rutas (SPA)
- **Problema**: Al recargar la página en una ruta como `/login`, GitHub Pages devolvía un error 404.
- **Causa**: Las aplicaciones de una sola página (SPA) no tienen archivos físicos para cada ruta. GitHub Pages no sabe que debe redirigir todo a `index.html`.
- **Solución**:
    - Se modificó el script `predeploy` para que copie automáticamente el `index.html` a un nuevo archivo `404.html` en la carpeta `dist`.
    - GitHub Pages usa el archivo `404.html` como respaldo, permitiendo que el router de React tome el control de la URL.

### 6. Feedback Visual en Autenticación
- **Problema**: El despliegue en web a veces silenciaba los errores o advertencias (Alert.alert podía fallar o ser ignorado). El usuario no sabía si el registro fue exitoso.
- **Solución**:
    - Se reemplazaron los `Alert.alert` por un componente de **Mensaje Visual** integrado en la UI (MessageBox).
    - Se agregaron `console.log` internos para rastrear el éxito o error de la operación desde la consola del navegador.
    - Se añadió un estado de "éxito" que confirma el registro y redirige o limpia el formulario automáticamente.

### 7. Error "Failed to fetch" en Supabase
- **Problema**: Al intentar registrarse, la aplicación devolvía un error de red "Failed to fetch".
- **Causa**: Las variables de entorno (`process.env`) a veces no se inyectan correctamente en el bundle estático de la web durante el comando `expo export`. Esto dejaba la URL de Supabase como indefinida o con el valor de ejemplo.
- **Solución**: Se integraron temporalmente las credenciales de Supabase de forma directa en `utils/supabase.ts` para asegurar que el cliente de base de datos siempre tenga la dirección correcta al ejecutarse en el navegador.

---

### 💡 Notas Técnicas Importantes
- **Caché del Navegador**: Tras un `npm run deploy`, los cambios pueden tardar de 1 a 5 minutos en reflejarse. Siempre usar `Ctrl + F5` para recargar.
- **Confirmación de Email**: Por defecto en Supabase, los nuevos usuarios DEBEN confirmar su correo para poder iniciar sesión. Se debe revisar la bandeja de entrada tras registrarse.

---

### 🚀 Reglas de Flujo de Trabajo (Workflow)
Para asegurar que la aplicación esté siempre actualizada y funcional en producción:
1. **Sincronización Git**: Cada cambio funcional debe ser guardado (`git add .`), confirmado (`git commit`) y subido (`git push`) al repositorio de GitHub inmediatamente.
2. **Despliegue Continuo**: Inmediatamente después del push, se debe ejecutar `npm run deploy` para actualizar la versión web en GitHub Pages.
3. **Validación de Bitácora**: Si el cambio soluciona un error nuevo, debe quedar registrado en este archivo para evitar regresiones.

---

## 📅 4 de Diciembre, 2026 — v1.1.0 "Sanctuary Plus"

### ⚠️ PASO REQUERIDO: Ejecutar `supabase/schema.sql`
Se añadieron tablas nuevas y **Row Level Security (RLS)**. Sin ejecutar el SQL la app fallará.
1. Abrir el editor SQL de Supabase.
2. Pegar y ejecutar el contenido de `supabase/schema.sql`.
3. Esto crea: `profiles`, `anxiety_logs`, `achievements`, columnas nuevas en `habits`/`habit_logs`, RLS por usuario y el trigger que crea el perfil al registrarse.

### Seguridad
- **Aislamiento por usuario**: todas las tablas tienen RLS; cada usuario solo ve/edita lo suyo. Se eliminó el `tempUserId` quemado de Gym (ahora usa `useAuth`).
- Credenciales de Supabase movidas a variables de entorno (`EXPO_PUBLIC_*`) con respaldo.

### Arquitectura nueva
- `types/index.ts` — tipos `Habit`, `HabitLog`, `Profile`, etc.
- `utils/theme.tsx` — tema claro/oscuro/auto + 5 acentos, persistido.
- `utils/date.ts`, `utils/gamification.ts`, `utils/achievements.ts` — fechas, rachas, XP/niveles, logros.
- `hooks/useHabits.ts` — carga, toggle, CRUD, metas y XP centralizados.
- `components/ui.tsx` — `MessageBanner`, `Heatmap`, `ProgressRing`, `EmptyState`, `PrimaryButton`.
- `components/BreathingExercise.tsx` — respiración 4-4-6.

### Features añadidas
- **Hábitos**: CRUD completo, iconos, colores, frecuencia diaria/días, metas numéricas con progreso, encadenamiento (habit stacking), rachas actuales.
- **Dejar**: temporizador real, ahorro acumulado, unidades no consumidas, hitos de salud, diario de ansiedad con intensidad, ejercicio de respiración.
- **Progreso**: nivel + XP, % cumplimiento 30 días, heatmap 12 semanas, ranking de rachas, catálogo de logros.
- **Ajustes**: modo claro/oscuro/auto, color de acento, exportar datos (JSON), cerrar sesión.
- **Onboarding** de 3 pasos la primera vez.
- **Login**: recuperación de contraseña y feedback visual unificado.

### Pendiente (requiere servicios externos)
- Social (amigos/retos), widget de inicio, compartir imagen, notificaciones push y asistente IA: necesitan backend/keys adicionales (expo-notifications, push service, API de IA). La base de datos ya está lista para extender.

---

## 📅 4 de Diciembre, 2026 — v1.2.0 "Agenda y Rutinas"

### ⚠️ PASO REQUERIDO: Ejecutar `supabase/schema_v2.sql`
Añade columnas nuevas a `habits`. Sin esto, **crear/editar elementos fallará**:
1. Editor SQL de Supabase → pegar `supabase/schema_v2.sql` → ejecutar.
2. Columnas nuevas: `item_type`, `start_time`, `duration_min`, `category`.

### Nueva pantalla de inicio (Agenda + Tareas)
- **Vista Agenda**: los elementos con hora aparecen ordenados por hora con tarjetas de color (tipo calendario), con hora de inicio/fin y duración.
- **Vista Tareas**: checklist de todos los elementos del día con casilla, racha 🔥, metas con barra de progreso y botón `+`.
- **Selector de semana** (D L M J V S V) para navegar días; permite marcar días pasados.
- Cabecera con fecha larga y progreso `n/m completados`.

### Tipos de elemento
- **Hábito**: tarea marcable, con meta opcional (ej. 2 L de agua).
- **Rutina / Evento**: trabajo, estudio, reuniones… con **hora**, **duración** y **categoría** (Trabajo, Estudio, Salud, Deporte, Personal, Descanso).
- El editor (al mantener pulsado un elemento) permite cambiar tipo, hora, duración, categoría, icono, color y frecuencia.

### Corrección del despliegue (importante)
- **Problema**: los iconos/fuentes (`assets/node_modules/**`) daban 404 en GitHub Pages y la app podía romper en producción.
- **Causas**:
    1. La rama `gh-pages` tenía un `.gitignore` con `node_modules/` y `gh-pages` ejecuta `git add .` dentro de esa rama → git se negaba a subir esos archivos.
    2. En Windows, las rutas `assets/node_modules/...` superaban los 260 caracteres (`Filename too long`) → `git add` fallaba.
- **Solución**: se reemplazó `gh-pages` por `scripts/deploy.ps1` (worktree temporal + `git add -A -f`), se activó `core.longpaths` global y `fix-asset-paths.js` duplica cada asset también **sin hash** (runtime de `@expo/vector-icons` pide rutas sin hash).
- El arranque (`app/_layout.tsx`) ya no revienta si falla una fuente: solo avisa por consola.

### Commits relacionados
- `e0dd877` fix: Project URL y anon key de Supabase correctos.
