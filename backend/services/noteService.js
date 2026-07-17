const NoteModel = require("../models/noteModel");

const createNote = (note, callback) => {

    NoteModel.createNote(note, callback);

};

const getAllNotes = (callback) => {
    NoteModel.getAllNotes(callback);
};

const getNoteById = (id, callback) => {
    NoteModel.getNoteById(id, callback);
};

const updateNote = (id, note, callback) => {
    NoteModel.updateNote(id, note, callback);
};

const deleteNote = (id, callback) => {

    NoteModel.deleteNote(id, callback);
};

module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};