const models = require('../database/models')

module.exports = {
    listar: async (req, res) => {
        try {
            res.json({
                message: "Listado de tratamientos"
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    },

     crear: async (req, res, next) => {
            try {
                const tratamiento = await models.tratamiento.create(req.body)
                const relacion = await models.paciente_tratamiento_medico.create({
                    tratamientoId:tratamiento.id,
                    pacienteId:req.body.pacienteId
                })
    
                res.json({
                    success: true,
                    message: "Tratamiento creado",
                    data: tratamiento
                })
    
            } catch (error) {
                return next(error)
            }
        },
   

    listarinfo: async (req, res) => {
        try {
            const { idTratamiento } = req.params

            res.json({
                message: "tratamientos encontrado",
                id: idTratamiento
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    }
}