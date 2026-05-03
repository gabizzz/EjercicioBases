const { Router } = require('express')

const pacientesRoutes = require('./paciente.routes')
const medicosRoutes = require('./medicos.routes')
const tratamientosRoutes = require('./tratamientos.routes')
const medicamentosRoutes = require('./medicamentos.routes')



const rutas_init = () => {
    const router = Router()

    router.use('/pacientes', pacientesRoutes)
    router.use('/medicos', medicosRoutes)
    router.use('/tratamientos', tratamientosRoutes)
    router.use('/medicamentos', medicamentosRoutes)


    return router
}

module.exports = { rutas_init }