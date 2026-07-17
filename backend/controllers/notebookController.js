const NotebookService = require("../services/notebookService");

const createNotebook = (req, res) => {

    NotebookService.createNotebook (req.body, (error, result) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al crear cuaderno"
            });
        }

        res.status(201).json({
            mensaje: "Cuaderno creado exitosamente"
        });

    });

};

const getAllNotebooks = (req, res) => {

    NotebookService.getAllNotebooks((error, notebooks) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar los cuadernos"
            });
        }

        res.status(200).json(notebooks);

    });

};

const getNotebookById = (req, res) => {

    NotebookService.getNotebookById(req.params.id, (error, notebook) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar cuaderno"
            });
        }

        if (notebook.length === 0) {
            return res.status(404).json({
                mensaje: "Cuaderno no encontrado"
            });
        }

        res.status(200).json(notebook[0]);

    });

};

const updateNotebook = (req, res) => {
    NotebookService.updateNotebook(req.params.id, req.body, (error) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar cuaderno"
            })
        }

        res.status(200).json({
            mensaje: "Cuaderno actualizado correctamente"
        });
    });
};

const deleteNotebook = (req, res) => {

    NotebookService.deleteNotebook(req.params.id, (error, result) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar cuaderno"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Cuaderno no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Cuaderno eliminado correctamente"
        });

    });

};

module.exports = {
    createNotebook,
    getAllNotebooks,
    getNotebookById,
    updateNotebook,
    deleteNotebook
};