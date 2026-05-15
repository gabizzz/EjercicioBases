const models = require("../database/models/index")
const errors = require("../const/errors")
const bcrypt = require('bcryptjs') //importo la depend para encrypt contraseña
const signJWT = require("../middlewares/signJWT")

module.exports={
    login: async (req,res,next)=>{
        try{
            //verifico si existe el paciente con ese mail (enviado por body)
            const paci = await models.paciente.findOne({
            where:{
                  email:req.body.email
            }
            })

            var contraseniaCoincide=false

            if (paci){ //el email existe
                contraseniaCoincide=bcrypt.compareSync(req.body.password, paci.password) //compara contraseña que viene del body con la del paciente en base
            }

            if(!paci || !contraseniaCoincide){
                return next(errors.CredencialesInvalidas)
            }
//devuelvo token para que circule por la api mas mensaje de que se logueo correctamente
            res.json({
                success:true,
                data:{
                    token:signJWT(paci),
                    id:paci.id
                }
            })

        }catch(err){
            return next(err)
        }
    }
}