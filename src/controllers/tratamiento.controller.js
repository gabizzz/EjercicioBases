module.exports = {
    listar: async (req, res) => {
        try {
            res.json({
                message: "Listado de tratamientos"
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    },

    crear: async (req, res) => {
        try {
            const data = req.body

            res.json({
                message: "tratamiento creado",
                data
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    },

    listarinfo: async (req, res) => {
        try {
            const { idTratamiento } = req.params

            res.json({
                message: "tratamientos encontrado",
                id: idTratamiento
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    }
}