'use strict';
// Genera dist/los-pits-<version>-<commit>.tar.gz con lo necesario para ejecutar el producto
// y un BUILD_INFO.json que ata el artefacto al commit que lo produjo.
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const RAIZ = path.join(__dirname, '..');
const version = require(path.join(RAIZ, 'package.json')).version;
const commit = (process.env.GIT_COMMIT || process.env.GITHUB_SHA || 'local').slice(0, 7);
const nombre = `los-pits-${version}-${commit}`;
const salida = path.join(RAIZ, 'dist', nombre);

fs.rmSync(path.join(RAIZ, 'dist'), { recursive: true, force: true });
fs.mkdirSync(salida, { recursive: true });
for (const e of ['server', 'css', 'js', 'img', 'package.json', 'sitemap.xml', 'robots.txt', 'manifest.webmanifest', 'sw.js', 'Dockerfile', '.env.example']) {
  const o = path.join(RAIZ, e);
  if (fs.existsSync(o)) fs.cpSync(o, path.join(salida, e), { recursive: true });
}
for (const f of fs.readdirSync(RAIZ).filter((x) => x.endsWith('.html'))) fs.copyFileSync(path.join(RAIZ, f), path.join(salida, f));
fs.writeFileSync(path.join(salida, 'BUILD_INFO.json'), JSON.stringify({ nombre, version, commit, construido: new Date().toISOString() }, null, 2));
execFileSync('tar', ['-czf', path.join(RAIZ, 'dist', nombre + '.tar.gz'), '-C', path.join(RAIZ, 'dist'), nombre]);
console.log('Artefacto generado: dist/' + nombre + '.tar.gz');
