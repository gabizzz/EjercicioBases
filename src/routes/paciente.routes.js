// rutas de los pacientes

const { Router } = require('express') // ✅
const router = Router()

const pacientesController = require('../controllers/paciente.controller')
const validate = require('../middlewares/validate')
const pacienteScheme = require('../middlewares/schemes/paciente.scheme')

router.get('/', pacientesController.listar)

router.get('/:idpaciente',pacientesController.listarinfo)

router.post('/',validate(pacienteScheme.crearPaciente),  pacientesController.crear)

module.exports = router