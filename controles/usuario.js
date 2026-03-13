'use strict'
var usuario = require('../Models/Usuario')

function pruebas (req, res) {
    res.status(200).send({
        mensaje:"esta ruta ed de prueba de mi api REST con mongodb"
    })
}

async function saveusuario(req, res) {
    var user = new usuario();
    var params = req.body;

    user.nombre = params.nombre;
    user.edad = params.edad;
    user.profesion = params.profesion;

    try{
        await user.save();
        res.status(200).send({
            message : " el registro fue guardado correctamente"
        })
    }catch (err){
        console.log(err);
    }


}

async function getusuarios(req, res){
     try{
        usuarios = await usuario.find();
        res.status(200).send({
           usuarios
        })
    }catch (err){
        console.log(err);
    }
}

module.exports={
    pruebas,
    saveusuario,
    getusuarios
}