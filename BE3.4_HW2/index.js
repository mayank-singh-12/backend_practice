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

  {
    id: 3,
    title: "The Shawshank Redemption",
    director: "Frank Darabont",
    year: 1994,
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

app.post("/movies/:id", (req, res) => {
  const movieId = parseInt(req.params.id);
  const updatedMovieData = req.body;
  const movieToUpdate = movies.find((movie) => movie.id === movieId);
  if (!movieToUpdate) {
    res.status(401).json({ error: "Movie not found." });
  } else {
    if (
      !updatedMovieData.title ||
      !updatedMovieData.director ||
      !updatedMovieData.year
    ) {
      res.status(401).json({ error: "Title, Director and Year required." });
    } else {
      Object.assign(movieToUpdate, updatedMovieData);
      res.status(200).json({
        message: "Movie updated successfully.",
        movie: updatedMovieData,
      });
    }
  }
});

app.get("/movies", (req, res) => {
  res.send(movies);
});

// Items

const items = [
  { id: 1, itemName: "Spoon", color: "Silver", quantity: 8 },

  { id: 2, itemName: "Fork", color: "Silver", quantity: 8 },

  { id: 3, itemName: "Plate", color: "Off-White", quantity: 6 },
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

app.post("/items/:id", (req, res) => {
  const itemId = parseInt(req.params.id);
  const updatedItemData = req.body;
  const itemToUpdate = items.find((item) => item.id === itemId);
  if (!itemToUpdate) {
    res.status(401).json({ error: "Item not found." });
  } else {
    if (
      !updatedItemData.itemName ||
      !updatedItemData.color ||
      !updatedItemData.quantity
    ) {
      res
        .status(400)
        .json({ error: "ItemName, color and quantity are required." });
    } else {
      Object.assign(itemToUpdate, updatedItemData);
      res
        .status(200)
        .json({ message: "Item updated successfully.", item: updatedItemData });
    }
  }
});

app.get("/items", (req, res) => {
  res.send(items);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
