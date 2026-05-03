
const models = require('../database/models')


module.exports = {
    listar: async (req, res) => {
        try {
            const pacientes = await models.paciente.findAll()

            res.json({
                success: true,
                data: {
                    pacientes: pacientes
                },
                message: "Listado de pacientes"
            })

        } catch (error) {
            console.error(error)
            res.status(500).json({ error: "Error interno" })
        }
    },

    crear: async (req, res, next) => {
        try {
            const paciente = await models.paciente.create(req.body)
            const relacion = await models.paciente_medico.create({
                pacienteId:paciente.id,
                medicoId:req.body.medicoId
            })

            res.json({
                success: true,
                message: "Paciente creado",
                data: paciente
            })

        } catch (error) {
            return next(error)
        }
    },

   listarinfo: async (req, res) => {
        try {
            const { idpaciente } = req.params

            const paciente = await models.paciente.findByPk(idpaciente, {
            include: [{
                model: models.paciente_medico,
                include: [{
                    model: models.medico
                }]
            }]
        })

          const pacientes = await models.paciente.findAll({
                        where: {
                            apellido: req.query.apellido
                        }
                    });

            res.json({ 
                success: true,
                message: "Paciente encontrado",
                data: paciente
            })

        } catch (error) {
            console.error(error)
            res.status(500).json({ error: "Error interno" })
        }
    }
}