const express = require('express')

const globalConstants = require('./const/globalConstants')

const routerConfig = require('./routes/index.routes')
const errorHandler = require('./middlewares/error')
let createError = require('http-errors') 

const configuracioApi=(app)=>{
    app.use(express.json())
    app.use(express.urlencoded({extended:true}))

    return;
}

const configuracionRouter=(app)=>{
    app.use('/api/', routerConfig.rutas_init())
    app.use('/', routerConfig.rutas_auth()) //siempre que le peguemos a barra va ha ir a nuestras rutas externas sea login o registrarse

app.use(function(req,res,next){
    next(createError(404)) 
})

    app.use(errorHandler)
}

const init = () =>{
    const app = express()
    configuracioApi(app)

    configuracionRouter(app)

    app.listen(globalConstants.PORT)
    console.log("la aplicacion corre en el puerto " + globalConstants.PORT)
}


init();