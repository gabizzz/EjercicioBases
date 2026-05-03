const express = require('express')

const globalConstants = require('./const/globalConstants')

const routerConfig = require('./routes/index.routes')


const configuracioApi=(app)=>{
    app.use(express.json())
    app.use(express.urlencoded({extended:true}))

    return;
}

const configuracionRouter=(app)=>{
    app.use('/api/', routerConfig.rutas_init())
}

const init = () =>{
    const app = express()
    configuracioApi(app)

    configuracionRouter(app)

    app.listen(globalConstants.PORT)
    console.log("la aplicacion corre en el puerto " + globalConstants.PORT)
}


init();