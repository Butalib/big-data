# Books Library

A clean, responsive book-management app built with **Node.js**, **Express**, **MongoDB**, **Mongoose**, and **EJS**. Add books to your collection, update their details, and remove entries when you need to.

## Features

- Browse the library in alphabetical title order.
- Add books with a title, author, publication year, and price.
- Edit or delete existing books.
- Store book records in MongoDB.
- Render lightweight, responsive pages with EJS templates.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Server | Node.js, Express |
| Database | MongoDB, Mongoose |
| Views | EJS |
| Form methods | Method Override |

## Getting Started

### Prerequisites

- Node.js and npm
- MongoDB running locally, or a MongoDB connection URI

### Installation

1. Open a terminal in the project directory.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Make sure MongoDB is running. By default, the app connects to:

   ```text
   mongodb://127.0.0.1:27017/booksDB
   ```

4. Start the server:

   ```bash
   npm start
   ```

5. Visit [http://localhost:3000](http://localhost:3000) in your browser.

### Configuration

The app uses the local MongoDB URI above unless `MONGODB_URI` is set. You can also change the server port with `PORT`.

PowerShell example:

```powershell
$env:MONGODB_URI = "mongodb://127.0.0.1:27017/booksDB"
$env:PORT = "3000"
npm start
```

## How to Use

1. Select **Add a book** to enter a title, author, year, and price.
2. Select **Edit** beside a book to update its details.
3. Select **Delete** to remove a book from the library.

Titles and authors are required. Publication year and price are optional.

## Application Routes

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/` | Display all books |
| `GET` | `/add` | Display the add-book form |
| `POST` | `/add` | Save a new book |
| `GET` | `/edit/:id` | Display the edit form |
| `PUT` | `/edit/:id` | Update a book |
| `DELETE` | `/delete/:id` | Delete a book |

## Project Structure

```text
.
├── controllers/
│   └── bookController.js
├── models/
│   └── Book.js
├── public/
│   └── style.css
├── routes/
│   └── bookRoutes.js
├── views/
│   ├── add.ejs
│   ├── edit.ejs
│   └── index.ejs
├── app.js
├── package.json
└── package-lock.json
```

The project follows the **MVC pattern**: the model defines book data, the views render the interface, and the controller handles library operations.
