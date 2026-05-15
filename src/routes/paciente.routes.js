// rutas de los pacientes

const { Router } = require('express') // ✅
const router = Router()

const pacientesController = require('../controllers/paciente.controller')
const validate = require('../middlewares/validate')
const pacienteScheme = require('../middlewares/schemes/paciente.scheme')

var multer = require('multer')
const globalConstants = require('../const/globalConstants')
const pacienteController = require('../controllers/paciente.controller')

var upload = multer({
    dest: 'uploads/archivos-pacientes', //Destino donde se encuentran los archivos
    limits:{
        fileSize:globalConstants.MAX_FILE_SIZE //limitar tamaño de archivo
    }
})

router.post('/subirArchivo',upload.single('jpg'),pacienteController.subirArchivo)
router.post('/descargarArchivo',pacienteController.descargarArchivo)

router.get('/',validate(pacienteScheme.consultaPaciente), pacientesController.listar)

router.get('/:idPaciente',pacientesController.listarinfo)

router.post('/', validate(pacienteScheme.crearPaciente), pacientesController.crear)

module.exports = router