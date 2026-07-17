const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./database/connection");

const userRoutes = require("./routes/userRoutes");
const notebookRoutes = require("./routes/notebookRoutes");
const noteRoutes = require("./routes/noteRoutes")

const app = express();

//Middlewares: 
app.use(cors());
app.use(express.json());

//rutas
app.use("/api/users", userRoutes);
app.use("/api/notebooks", notebookRoutes);
app.use("/api/notes", noteRoutes);

//Esta es la ruta de prueba
app.get("/", (req, res) => {
    res.send("¡Bienvenido a la API de MyNotebook!");
});

//Definir el puerto
const PORT = process.env.PORT || 8000;

//Inicio servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});