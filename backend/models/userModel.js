/*este archivo .js se encargará de comunicarse directamente con la BD */

const connection = require("../database/connection");

const createUser = (user, callback) => {

    const sql = `
        INSERT INTO user
        (first_name, last_name, username, email, password)
        VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(sql, [
        user.first_name,
        user.last_name,
        user.username,
        user.email,
        user.password
    ], callback);

};

const findByUsername = (username, callback) => {

    const sql = `
        SELECT * FROM user
        WHERE username = ?
    `;

    connection.query(sql, [username], callback);

};

const getAllUsers = (callback) => {

    const sql =  `SELECT * FROM user `;

    connection.query(sql, callback);

};


const getUserById = (id, callback) => {

    const sql =  `SELECT * FROM user WHERE id = ? `;

    connection.query(sql, [id], callback);

};


const updateUser = (username, user, callback) => {

    const sql = `
        UPDATE user
        SET first_name = ?, last_name = ?, email = ?, password = ?
        WHERE username = ?
    `;

    connection.query(sql, [
        user.first_name,
        user.last_name,
        user.email,
        user.password,
        username
    ], callback);

};


const deleteUser = (username, callback) => {

    const sql = `
        DELETE FROM user
        WHERE username = ?
    `;

    connection.query(sql, [username], callback);

};


module.exports = {
    createUser,
    findByUsername,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};