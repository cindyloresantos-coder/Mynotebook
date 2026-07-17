const NotebookModel = require("../models/notebookModel");

const createNotebook = (notebook, callback) => {

    NotebookModel.createNotebook(notebook, callback);

};

const getAllNotebooks = (callback) => {
    NotebookModel.getAllNotebooks(callback);
};

const getNotebookById = (id, callback) => {
    NotebookModel.getNotebookById(id, callback);
};

const updateNotebook = (id, notebook, callback) => {
    NotebookModel.updateNotebook(id, notebook, callback);
};

const deleteNotebook = (id, callback) => {

    NotebookModel.deleteNotebook(id, callback);
};

module.exports = {
    createNotebook,
    getAllNotebooks,
    getNotebookById,
    updateNotebook,
    deleteNotebook
};




