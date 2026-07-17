const NoteService = require("../services/noteService");

const createNote = (req, res) => {

    NoteService.createNote (req.body, (error, result) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al crear nota"
            });
        }

        res.status(201).json({
            mensaje: "Nota creado exitosamente"
        });

    });

};

const getAllNotes = (req, res) => {

    NoteService.getAllNotes((error, note) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar las notas"
            });
        }

        res.status(200).json(note);

    });

};

const getNoteById = (req, res) => {

    NoteService.getNoteById(req.params.id, (error, note) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar la nota"
            });
        }

        if (note.length === 0) {
            return res.status(404).json({
                mensaje: "NOTA no encontrada"
            });
        }

        res.status(200).json(note[0]);

    });

};

const updateNote = (req, res) => {
    NoteService.updateNote(req.params.id, req.body, (error) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar nota"
            })
        }

        res.status(200).json({
            mensaje: "Nota actualizado correctamente"
        });
    });
};

const deleteNote = (req, res) => {

    NoteService.deleteNote(req.params.id, (error, result) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar nota"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "nota no encontrada"
            });
        }

        res.status(200).json({
            mensaje: "nota eliminada correctamente"
        });

    });

};

module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};