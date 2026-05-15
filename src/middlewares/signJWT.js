const jwt = require('jsonwebtoken') //para crear el token
const globalconstants = require('../const/globalConstants')

module.exports = function (paciente) { // recibe el paciente por parametro
    if (paciente) {    
        // Se crea el token con los datos del paciente
        const token = jwt.sign({
            id: paciente.id
        },
            globalconstants.JWT_SECRET, // clave secreta para encriptar el token
            {
                expiresIn: '3000m' // expira en 3 horas
            }            
        )
        return token // devuelvo el token
    }
    else 
        {
            return null // si no hay usuario, devuelvo null
        }
    }
