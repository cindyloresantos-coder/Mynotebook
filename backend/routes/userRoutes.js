/* Esté archivo definira las rutas de la API */

const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.post("/register", userController.register);

router.post("/login", userController.login); 

router.get("/", userController.getAllUsers);

router.get("/:id", userController.getUserById);

router.put("/update/:username", userController.updateUser);

router.delete("/delete/:username", userController.deleteUser);

module.exports = router;