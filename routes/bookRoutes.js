const express = require("express");
const bookController = require("../controllers/bookController");

const router = express.Router();

router.get("/", bookController.getAllBooks);
router.get("/add", bookController.showAddForm);
router.post("/add", bookController.addBook);
router.get("/edit/:id", bookController.showEditForm);
router.put("/edit/:id", bookController.updateBook);
router.delete("/delete/:id", bookController.deleteBook);

module.exports = router;
