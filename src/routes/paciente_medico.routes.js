// rutas de los medicos

const { Router } = require('express') // ✅
const router = Router()

const medicosController = require('../controllers/paciente_medicos.controller')
const validate = require('../middlewares/validate')
const medicoScheme = require('../middlewares/schemes/paciente_medico.scheme')

router.get('/', paciente_medicosController.listar)

router.post('/', paciente_medicosController.crear)


module.exports = router