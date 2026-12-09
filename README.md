# Books Library

A simple book management application built with Node.js, Express, MongoDB, Mongoose, EJS, and the MVC pattern.

## Requirements

- Node.js and npm
- MongoDB running locally on `127.0.0.1:27017`

## Setup

1. Install the project dependencies:

   ```bash
   npm install
   ```

2. Start the application:

   ```bash
   npm start
   ```

3. Open [http://localhost:3000](http://localhost:3000).

The app connects to the `booksDB` database. To use a different MongoDB connection string, set the `MONGODB_URI` environment variable before starting the server.

## Features

- List books by title, author, publication year, and price.
- Add, edit, and delete books.
- Store book records in MongoDB.

## Project structure

```text
models/Book.js
controllers/bookController.js
routes/bookRoutes.js
views/index.ejs
views/add.ejs
views/edit.ejs
public/style.css
app.js
```
"# big-data" 
