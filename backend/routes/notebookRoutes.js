const express = require("express");
const router = express.Router();

const notebookController = require("../controllers/notebookController");

router.post("/create", notebookController.createNotebook);

router.get("/", notebookController.getAllNotebooks);

router.get("/:id", notebookController.getNotebookById);

router.put("/update/:id", notebookController.updateNotebook);

router.delete("/delete/:id", notebookController.deleteNotebook);

module.exports = router;