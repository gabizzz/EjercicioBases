// rutas de los medicos

const { Router } = require('express') // ✅
const router = Router()

const medicosController = require('../controllers/medicos.controller')
const validate = require('../middlewares/validate')
const medicoScheme = require('../middlewares/schemes/medico.scheme')

router.get('/', medicosController.listar)

router.get('/:idMedico',medicosController.listarinfo)

router.post('/',validate(medicoScheme.crearMedico), medicosController.crear)


module.exports = router