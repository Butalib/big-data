const Book = require("../models/Book");

async function getAllBooks(request, response) {
  const books = await Book.find().sort({ title: 1 });
  response.render("index", { books });
}

function showAddForm(request, response) {
  response.render("add");
}

async function addBook(request, response) {
  await Book.create(request.body);
  response.redirect("/");
}

async function showEditForm(request, response) {
  const book = await Book.findById(request.params.id);
  if (!book) {
    return response.status(404).send("Book not found.");
  }

  response.render("edit", { book });
}

async function updateBook(request, response) {
  const book = await Book.findByIdAndUpdate(request.params.id, request.body, {
    runValidators: true,
  });
  if (!book) {
    return response.status(404).send("Book not found.");
  }

  response.redirect("/");
}

async function deleteBook(request, response) {
  const book = await Book.findByIdAndDelete(request.params.id);
  if (!book) {
    return response.status(404).send("Book not found.");
  }

  response.redirect("/");
}

module.exports = {
  getAllBooks,
  showAddForm,
  addBook,
  showEditForm,
  updateBook,
  deleteBook,
};
