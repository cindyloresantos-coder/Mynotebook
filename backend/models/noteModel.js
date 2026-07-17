const connection = require("../database/connection");

const createNote = (note, callback) => {

    const sql = `
        INSERT INTO note
        ( title, content, page_number, show_in_index, notebook_id)
        VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(sql, [
        note.title,
        note.content,
        note.page_number,
        note.show_in_index,
        note.notebook_id
    ], callback);

};

const getAllNotes = (callback) => {

    const sql = `SELECT * FROM note`;

    connection.query(sql, callback);

};

const getNoteById = (id, callback) => {

    const sql = `SELECT * FROM note WHERE id = ?`;

    connection.query(sql, [id], callback);
 
};

const updateNote = (id, note, callback) => {

    const sql = `
        UPDATE note
        SET title = ?, content = ?, page_number = ?, show_in_index = ?
        WHERE id = ?
    `;

    connection.query(sql, [
        note.title,
        note.content,
        note.page_number,
        note.show_in_index,
        id
    ], callback);

};

const deleteNote = (id, callback) => {

    const sql = `
        DELETE FROM note
        WHERE id = ?
    `;

    connection.query(sql, [id], callback);

};

module.exports = {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote
};