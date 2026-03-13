'use strict'
var mongoose = require('mongoose');
var app = require('./app');
var port = 3800;

mongoose.connect('mongodb://localhost:27017/miBaseDeDatos')
.then(() =>{
    console.log("la conexion a MongoDB es correcta");
    app.listen(port, () => {
        console.log("el servidor esta corriendo en el puerto 3800");
    })
})
.catch(err => console.log(err));