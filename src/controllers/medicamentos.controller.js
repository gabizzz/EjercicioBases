module.exports = {
    listar: async (req, res) => {
        try {
            res.json({
                message: "Listado de Medicamentos"
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    },

    crear: async (req, res) => {
        try {
            const data = req.body

            res.json({
                message: "Medicamento creado",
                data
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    },

    listarinfo: async (req, res) => {
        try {
            const { idMedicamento } = req.params

            res.json({
                message: "Medicamento encontrado",
                id: idMedicamento,
                detalle: "Paracetamol"
            })
        } catch (error) {
            res.status(500).json({ error: "Error interno" })
        }
    }
}