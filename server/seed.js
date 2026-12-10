'use strict';
const { cargar } = require('./config');
const { abrirBase, sembrar } = require('./db');
const cfg = cargar();
const db = abrirBase(cfg.dbArchivo);
const n = sembrar(db);
console.log(n ? `Base creada en ${cfg.dbArchivo} con ${n} productos.` : 'La base ya tenía datos; no se modificó.');
