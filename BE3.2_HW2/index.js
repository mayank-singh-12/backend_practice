const express = require("express");
require("dotenv").config();
const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Express Server.");
});

const movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", year: 2010 },

  {
    id: 2,
    title: "The Godfather",
    director: "Francis Ford Coppola",
    year: 1972,
  },
];

app.post("/movies", (req, res) => {
  const newMovie = req.body;
  if (!newMovie.title || !newMovie.director || !newMovie.year) {
    res.status(400).json({ error: "Title, Director and Year are required." });
  } else {
    movies.push(newMovie);
    res
      .status(200)
      .json({ message: "new movie added successfully.", movie: newMovie });
  }
});

app.get("/movies", (req, res) => {
  res.send(movies);
});

const items = [
  { id: 1, itemName: "Spoon", color: "Silver", quantity: 8 },
  { id: 2, itemName: "Fork", color: "Silver", quantity: 8 },
];

app.post("/items", (req, res) => {
  const newItem = req.body;

  if (!newItem.itemName || !newItem.color || !newItem.quantity) {
    res
      .status(400)
      .json({ error: "ItemName, color and quantity are required." });
  } else {
    items.push(newItem);
    res
      .status(200)
      .json({ message: "New item added successfully", item: newItem });
  }
});

app.get("/items", (req, res) => {
  res.send(items);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
