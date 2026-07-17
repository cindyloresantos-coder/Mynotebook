const express = require("express");
const router = express.Router();

const noteController = require("../controllers/noteController");

router.post("/create", noteController.createNote);

router.get("/", noteController.getAllNotes);

router.get("/:id", noteController.getNoteById);

router.put("/update/:id", noteController.updateNote);

router.delete("/delete/:id", noteController.deleteNote);

module.exports = router;