'use strict'
var express = require('express');
var usuariocontroller = require('../controles/usuario');
var api = express.Router();

api.get('/pruebas', usuariocontroller.pruebas);
api.post('/usuario', usuariocontroller.saveusuario)
api.get('/usuarios', usuariocontroller.getusuarios)

module.exports = api