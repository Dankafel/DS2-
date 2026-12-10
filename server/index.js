'use strict';
const { cargar } = require('./config');
const { crearLogger } = require('./logger');
const { abrirBase, sembrar, crearRepositorio } = require('./db');
const { crearApp } = require('./app');

const config = cargar();
const log = crearLogger(config.logNivel);
const db = abrirBase(config.dbArchivo);
const n = sembrar(db);
if (n) log.info('catalogo_inicial', { productos: n });
if (!config.adminClave || !config.secretoToken) {
  log.warn('panel_inactivo', { motivo: 'Define ADMIN_PASSWORD y TOKEN_SECRET para activar el panel de administración.' });
}
const servidor = crearApp({ repo: crearRepositorio(db), config, log });
servidor.listen(config.puerto, () => log.info('servidor_iniciado', { puerto: config.puerto, version: config.version }));

for (const s of ['SIGINT', 'SIGTERM']) {
  process.on(s, () => { log.info('servidor_detenido', { senal: s }); servidor.close(() => { db.close(); process.exit(0); }); });
}
