// rutas de los medicamentos

const { Router } = require('express') // ✅
const router = Router()

const medicamentosController = require('../controllers/medicamentos.controller')


router.get('/', medicamentosController.listar)

router.get('/:idMedicamento',medicamentosController.listarinfo)

router.post('/',medicamentosController.crear)


module.exports = router