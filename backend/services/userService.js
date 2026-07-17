/* Este archivo .js contendrá la logica del negocio, como validar datos o cifrar contraseñas */

const bcrypt = require("bcrypt");
const UserModel = require("../models/userModel");

const registerUser = async (user, callback) => {
    try {
       
        const hashedPassword = await bcrypt.hash(user.password, 10);

        
        user.password = hashedPassword;

        
        UserModel.createUser(user, callback);

    } catch (error) {
        callback(error, null);
    }
};

const loginUser = (user, callback) => {

    UserModel.findByUsername(user.username, async (error, result) => {

        if (error) {
            return callback(error, null);
        }

        if (result.length === 0) {
            return callback(new Error("Usuario no encontrado"), null);
        }

        const passwordMatch = await bcrypt.compare(
            user.password,
            result[0].password
        );

        if (!passwordMatch) {
            return callback(new Error("Contraseña incorrecta"), null);
        }

        callback(null, result[0]);

    });

};

const getAllUsers = (callback) => {
    UserModel.getAllUsers(callback);
};

const getUserById = (id, callback) => {
    UserModel.getUserById(id, callback);
};

const updateUser = async (username, user, callback) => {

    try {

        const hashedPassword = await bcrypt.hash(user.password, 10);

        user.password = hashedPassword;

        UserModel.updateUser(username, user, callback);

    } catch (error) {
        callback(error, null);
    }

};

const deleteUser = (username, callback) => {

    UserModel.deleteUser(username, callback);

};

module.exports = {
    registerUser,
    loginUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
};