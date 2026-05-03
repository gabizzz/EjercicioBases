// rutas de los usuarios

const { Router } = require('express') // ✅
const router = Router()

const tratamientoController = require('../controllers/tratamiento.controller')

router.get('/', tratamientoController.listar)

router.get('/:idTratamiento',tratamientoController.listarinfo)

router.post('/',tratamientoController.crear)


module.exports = router