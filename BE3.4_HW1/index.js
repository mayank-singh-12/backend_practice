const express = require("express");
require("dotenv").config();
const app = express();

app.use(express.json());

const books = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    year: 1925,
  },

  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", year: 1960 },
];

app.get("/", (req, res) => {
  res.send("Hello, From Express Server.");
});

app.post("/books", (req, res) => {
  const newBook = req.body;

  if (!newBook.title || !newBook.author || !newBook.year) {
    res.status(400).json({ error: "Title, Author and Year are required." });
  } else {
    books.push(newBook);
    res
      .status(200)
      .json({ message: "New book added successfully", books: books });
  }
});

app.post("/books/:id", (req, res) => {
  const bookId = parseInt(req.params.id);
  const updatedBookData = req.body;

  const bookToUpdate = books.find((book) => book.id === bookId);

  if (!bookToUpdate) {
    res.status(401).json({ error: "Book not found." });
  } else {
    if (
      !updatedBookData.title ||
      !updatedBookData.author ||
      !updatedBookData.year
    ) {
      res.status(401).json({ error: "Title, Author and Year are required." });
    } else {
      Object.assign(bookToUpdate, updatedBookData);
      res.status(200).json({
        message: "Book updated successfully.",
        updatedBook: updatedBookData,
      });
    }
  }
});

app.get("/books", (req, res) => {
  res.send(books);
});

// Todos

const todos = [
  { id: 1, title: "Water the plants", day: "Saturday" },

  { id: 2, title: "Go for a walk", day: "Sunday" },
];

app.get("/books", (req, res) => {
  res.send(books);
});

app.post("/todos", (req, res) => {
  const newTodo = req.body;

  if (!newTodo.title || !newTodo.day) {
    res.status(400).json({ error: "Title and Day are required." });
  } else {
    todos.push(newTodo);
    res
      .status(200)
      .json({ message: "New Todo saved successfully", todos: todos });
  }
});

app.post("/todos/:id", (req, res) => {
  const todoId = parseInt(req.params.id);
  const updatedTodo = req.body;
  const todoToUpdate = todos.find((todo) => todo.id === todoId);

  if (!todoToUpdate) {
    res.status(401).json({ error: "Todo not found." });
  } else {
    if (!updatedTodo.title || !updatedTodo.day) {
      res.status(401).json({ error: "Title and day are required." });
    } else {
      Object.assign(todoToUpdate, updatedTodo);
      res
        .status(200)
        .json({ message: "Todos updated successfully.", todo: updatedTodo });
    }
  }
});

app.get("/todos", (req, res) => {
  res.send(todos);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
