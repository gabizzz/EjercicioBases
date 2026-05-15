//archivo para escribir esquemas de medicos

const Joi = require('joi')//importamos joi para validar los datos de entrada

let login = Joi.object({
    email: Joi.string().required(),
    password: Joi.string().required()
})

module.exports = {
    login
}