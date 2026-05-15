const models = require('../database/models')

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

     crear: async (req, res, next) => {
            try {
                const medico = await models.medico.create(req.body)
                const relacion = await models.paciente_medico.create({
                    medicoId:medico.id,
                    pacienteId:req.body.pacienteId
                })
    
                res.json({
                    success: true,
                    message: "Medico creado",
                    data: medico
                })
    
            } catch (error) {
                return next(error)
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