//archivo para escribir esquemas de medicos

const Joi = require('joi')//importamos joi para validar los datos de entrada

let crearMedico = Joi.object({
    nombre: Joi.string().required(),
    apellido: Joi.string().required(),
    edad: Joi.number().optional(),
    especialidad: Joi.string().required(),
    email: Joi.string().optional(),
    pacienteId: Joi.number().optional()
})

module.exports = {
    crearMedico
}