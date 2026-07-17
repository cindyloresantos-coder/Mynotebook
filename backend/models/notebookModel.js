const connection = require("../database/connection");

const createNotebook = (notebook, callback) => {

    const sql = `
        INSERT INTO notebook
        ( subject, cover_image, description, teacher, user_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(sql, [
        notebook.subject,
        notebook.cover_image,
        notebook.description,
        notebook.teacher,
        notebook.user_id
    ], callback);

};

const getAllNotebooks = (callback) => {

    const sql = `SELECT * FROM notebook`;

    connection.query(sql, callback);

};

const getNotebookById = (id, callback) => {

    const sql = `SELECT * FROM notebook WHERE id = ?`;

    connection.query(sql, [id], callback);
 
};

const updateNotebook = (id, notebook, callback) => {

    const sql = `
        UPDATE notebook
        SET subject = ?, cover_image = ?, description = ?, teacher = ?
        WHERE id = ?
    `;

    connection.query(sql, [
        notebook.subject,
        notebook.cover_image,
        notebook.description,
        notebook.teacher,
        id
    ], callback);

};

const deleteNotebook = (id, callback) => {

    const sql = `
        DELETE FROM notebook
        WHERE id = ?
    `;

    connection.query(sql, [id], callback);

};

module.exports = {
    createNotebook,
    getAllNotebooks,
    getNotebookById,
    updateNotebook,
    deleteNotebook
};