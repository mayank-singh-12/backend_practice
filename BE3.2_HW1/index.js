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

  { id: 3, title: "1984", author: "George Orwell", year: 1949 },
];

app.get("/", (req, res) => {
  res.send("Hello, from Express Server.");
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


// Todos

const todos = [{ id: 1, title: "Water the plants", day: "Saturday" }];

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

app.get("/todos", (req, res) => {
  res.send(todos);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
