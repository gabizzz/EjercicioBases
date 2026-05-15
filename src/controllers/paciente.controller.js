
const { where } = require('sequelize')
const models = require('../database/models')
const errors = require('../const/errors')


module.exports = {

        descargarArchivo: async(req,res,next)=>{

        try{
       
             const paciente = await models.paciente.findOne({
                where:{
                    id: req.body.pacienteId
                }
             })
             if (!paciente) return next(errors.PacienteInexistente)

                const ar = await models.archivo_paciente.findOne({
                    where:{
                        pacienteId:req.body.pacienteId,
                        nombre: req.body.nombre
                    }
                })

                if(!ar)return next(errors.ArchivoInexistente) 

                res.download('uploads/archivos-pacientes/'+ar.file, ar.original_name)
            }
            catch(err){
                return next(err)
            }
    },

    subirArchivo: async(req,res,next)=>{

        try{       
             const paciente = await models.paciente.findOne({
                where:{
                    id: req.body.pacienteId
                }
             })
             if (!paciente) return next(errors.PacienteInexistente)

                const ar = await models.archivo_paciente.findOne({
                    where:{
                        pacienteId:req.body.pacienteId,
                        nombre: req.body.nombre
                    }
                })

                if(!ar) {
                    const archivo = await models.archivo_paciente.create({
                        nombre:req.body.nombre, //nombre que ident al archivo por si un paciente tiene varios
                        file:req.file ? req.file.filename : null, //en este campo se guarda el nombre del archivo
                        original_name: req.file ? req.file.originalname : null, //en el campo original_name se guarda el nomb original
                        pacienteId: req.body.pacienteId
                    }) 
                }

                res.json({
                    success:true,
                    data:{
                        message: "El archivo se cargo correctamente"
                    }
                })
            }
            catch(err){
                return next(err)
            }
    },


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
                pacienteId: paciente.id,
                medicoId: req.body.medicoId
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

   listarinfo: async (req, res, next) => {
        try {
            const paciente = await models.paciente.findOne({
                where:{
                    id: req.params.idPaciente
                },
                include:[{
                    model: models.paciente_medico,
                    include:[{
                        model:models.medico
                    }]
                }]
            })        

            if (!paciente) return next(errors.PacienteInexistente)

            res.json({ 
                success: true,
                message: "Paciente encontrado",
                data: paciente
            })

        } catch (err) {
            return next(err)
        }
    }
}