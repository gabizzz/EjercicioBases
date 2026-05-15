//archivo para escribir esquemas de pacientes

const Joi = require('joi')//importamos joi para validar los datos de entrada

let crearPaciente = Joi.object({
    nombre: Joi.string().required(),
    apellido: Joi.string().required(),
    edad: Joi.number().optional(),
    obra_social: Joi.string().optional(),
    email: Joi.string().optional(),
    medicoId: Joi.number().optional()
})

let consultaPaciente = Joi.object({
    apellido: Joi.string().required()
})

module.exports = {
    crearPaciente
}