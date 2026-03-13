'use strict'
var mongoose = require('mongoose');
var Schema = mongoose.schema;
var usuarioSchema = Schema({
    nombre : String,
    edad: Number,
    profesion: String
});

module.exports = mongoose.model('usuario', usuarioSchema)