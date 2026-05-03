module.exports = (scheme) => {
    return (req,res, next) => {
        let result = scheme.validate(req.body) //valida los datos que entran al esquema por el body

        if(result.error){ //si llego error
            next(result.error) //envia el error al controlador
        }else{ //si no hay error
            next() //continua con la ejecucion del controlador
        }        
    }
}