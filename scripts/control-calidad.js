'use strict';
// Control de calidad ligado a riesgos concretos. Falla (código 1) si:
//  R1. Hay secretos escritos en el repositorio.
//  R2. Se ocultan pruebas (.skip, .todo, .only) para "pasar" el pipeline.
//  R3. Una regla de negocio exportada no aparece nombrada en ninguna prueba.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const RAIZ = path.join(__dirname, '..');
const IGNORAR = new Set(['node_modules', '.git', 'dist', 'data', 'img']);
const errores = [];

function archivos(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    if (IGNORAR.has(e.name)) return [];
    const p = path.join(dir, e.name);
    return e.isDirectory() ? archivos(p) : [p];
  });
}

// Solo se revisa lo que puede llegar al repositorio: archivos ya versionados y archivos
// nuevos que .gitignore no excluye. Así un .env local (ignorado, como indica el README)
// no hace fallar el control, pero un .env que se intente subir sí.
function archivosDelRepositorio() {
  try {
    const salida = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { cwd: RAIZ, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    return salida.split('\0').filter(Boolean)
      .filter((f) => !f.split('/').some((parte) => IGNORAR.has(parte)))
      .map((f) => path.join(RAIZ, f))
      .filter((f) => fs.existsSync(f));
  } catch {
    // Sin git (p. ej. código copiado sin historial): se recorre la carpeta y se omite el .env local.
    return archivos(RAIZ).filter((f) => path.basename(f) !== '.env');
  }
}
const candidatos = archivosDelRepositorio();
const todos = candidatos.filter((f) => /\.(js|json|yml|yaml|md|html|env.*)$/.test(f) || /\.env/.test(f));
const rel = (f) => path.relative(RAIZ, f);

// R1
const PATRONES = [/(ADMIN_PASSWORD|TOKEN_SECRET)\s*[=:]\s*['"]?[A-Za-z0-9_\-]{8,}/, /-----BEGIN (RSA |EC )?PRIVATE KEY-----/, /ghp_[A-Za-z0-9]{30,}/];
for (const f of todos) {
  if (/\.env\.example$|control-calidad\.js$|\.test\.js$|ci\.yml$|README|docs[\\/]/.test(f)) continue;
  const t = fs.readFileSync(f, 'utf8');
  if (PATRONES.some((p) => p.test(t))) errores.push(`R1 posible secreto en ${rel(f)}`);
}
if (candidatos.some((f) => path.basename(f) === '.env')) errores.push('R1 hay un archivo .env que se subiría al repositorio; debe estar en .gitignore y no subirse.');

// R2
const pruebas = archivos(path.join(RAIZ, 'tests')).filter((f) => f.endsWith('.test.js'));
for (const f of pruebas) {
  const t = fs.readFileSync(f, 'utf8');
  if (/\b(test|it|describe)\.(skip|todo|only)\b|\{\s*skip\s*:/.test(t)) errores.push(`R2 prueba deshabilitada en ${rel(f)}`);
}
if (pruebas.length === 0) errores.push('R2 no hay pruebas en tests/');

// R3
const reglas = Object.keys(require('../server/reglas')).filter((k) => /^validar/.test(k));
const textoPruebas = pruebas.map((f) => fs.readFileSync(f, 'utf8')).join('\n');
for (const r of reglas) if (!textoPruebas.includes(r)) errores.push(`R3 la regla ${r} no tiene pruebas`);

if (errores.length) { console.error('CONTROL DE CALIDAD FALLÓ:\n- ' + errores.join('\n- ')); process.exit(1); }
console.log(`Control de calidad OK (${todos.length} archivos revisados, ${pruebas.length} archivos de prueba, ${reglas.length} reglas cubiertas).`);
