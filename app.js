'use strict'

var express = require('express');
var bodyParser = require('body-parser');
var app = express();
var usuario_routes = require('./Routes/Usuario')

// cargar rutas
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json());

//configurar cors
//rutas
app.use('/api', usuario_routes)    


module.exports = app