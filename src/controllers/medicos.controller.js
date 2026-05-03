const models = require('../database/models')
const medico = require('../database/models/medico')

module.exports = {

    listar: async (req, res) => {
        try {
            const medicos = await models.medico.findAll({
                    include: [{
                        model: models.paciente_medico,
                        include:[{
                            model: models.paciente
                        }]
                    }]
        })

            res.json({
                success: true,
                data: medicos,
                message: "Listado de medicos"
            })

        } catch (error) {
            console.error(error)
            res.status(500).json({ error: "Error interno" })
        }
    },

    crear: async (req, res) => {
        try {
            const { nombre, apellido, email, edad, especialidad } = req.body

            // ✅ Validación básica
            if (!nombre || !apellido) {
                return res.status(400).json({
                    error: "Nombre y apellido son obligatorios"
                })
            }

            const nuevoMedico = await models.medico.create({
                nombre,
                apellido,
                email,
                edad,
                especialidad
            })

            res.status(201).json({
                success: true,
                message: "Medico creado",
                data: nuevoMedico
            })

        } catch (error) {
            console.error(error)
            res.status(500).json({ error: "Error interno" })
        }
    },

    listarinfo: async (req, res) => {
        try {
                    const { idMedico } = req.params       
                    
                    console.log("ID buscado:", idMedico);
                    console.log("params:", req.params);

                    const medicos = await models.medico.findByPk(idMedico,{
                    include: [{
                        model: models.paciente_medico,
                        include:[{
                            model: models.paciente
                        }]
                    }]
                    })                 

            res.json({
                success: true,
                data: medicos,
                message: "Listado de medicos"
            })
        
                } catch (error) {
                    console.error(error)
                    res.status(500).json({ error: "Error interno" })
                }
    }

}