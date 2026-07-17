/* Esté archivo .js recibirá las peticiones del clinet y llamará a los servicios correspondientes */

const { response } = require("express");
const UserService = require("../services/userService");

const register = (req, res) => {

    UserService.registerUser(req.body, (error, result) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al registrar usuario"
            });
        }

        res.status(201).json({
            mensaje: "Usuario registrado correctamente"
        });

    });

};

const login = (req, res) => {

    UserService.loginUser(req.body, (error, user) => {

        if (error) {
            return res.status(401).json({
                mensaje: error.message
            });
        }

        res.status(200).json({
            mensaje: "Inicio de sesión exitoso",
            usuario: {
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                username: user.username,
                email: user.email
            }
        });

    });

};


const getAllUsers = (req, res) => {

    UserService.getAllUsers((error, users) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar usuarios"
            });
        }

        res.status(200).json(users);

    });

};


const getUserById = (req, res) => {

    UserService.getUserById(req.params.id, (error, user) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al consultar usuario"
            });
        }

        if (user.length === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        res.status(200).json(user[0]);

    });

};


const updateUser = (req, res) => {

    UserService.updateUser(req.params.username, req.body, (error) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al actualizar usuario"
            });
        }

        res.status(200).json({
            mensaje: "Usuario actualizado correctamente"
        });

    });

};


const deleteUser = (req, res) => {

    UserService.deleteUser(req.params.username, (error, result) => {

        if (error) {
            return res.status(500).json({
                mensaje: "Error al eliminar usuario"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Usuario no encontrado"
            });
        }

        res.status(200).json({
            mensaje: "Usuario eliminado correctamente"
        });

    });

};

module.exports = {
    register,
    login,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser 
};