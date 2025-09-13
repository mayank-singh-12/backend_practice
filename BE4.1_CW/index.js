const { initializeDatabase } = require("./db/db.connect");
const Movie = require("./models/movie.models");
const express = require("express");
const app = express();

initializeDatabase();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("BE4.1_CW");
});

// Find a movie with particular title
async function readMovieByTitle(movieTitle) {
  try {
    const movie = await Movie.findOne({ title: movieTitle });
    return movie;
  } catch (error) {
    throw error;
  }
}

app.get("/movies/:title", async (req, res) => {
  try {
    const movie = await readMovieByTitle(req.params.title);
    if (movie) {
      res.send(movie);
    } else {
      res.status(400).json({ error: "Movie not found." });
    }
  } catch {
    res.status(500).json({ error: "Faild to fetch movie." });
  }
});

// readMovieByTitle("Bahubali: The Beginning");

async function readAllMovies() {
  try {
    const movies = await Movie.find();
    return movies;
  } catch (error) {
    throw error;
  }
}
// readAllMovies();

app.get("/movies", async (req, res) => {
  try {
    const movies = await readAllMovies();
    if (movies.length != 0) {
      res.json(movies);
    } else {
      res.status(404).json({ error: "Movies not found." });
    }
  } catch {
    res.status(500).json({ error: "Faild to fetch movie." });
  }
});

async function readMoviesbyDirectorName(directorName) {
  try {
    const movies = await Movie.find({ director: directorName });
    return movies;
  } catch (error) {
    throw error;
  }
}
// readMoviesbyDirectorName("S. S. Rajamouli");

app.get("/movies/director/:directorName", async (req, res) => {
  try {
    const movies = await readMoviesbyDirectorName(req.params.directorName);
    if (movies.length != 0) {
      res.json(movies);
    } else {  
      res.status(404).json({ error: "Movie not found." });
    }
  } catch {
    res.status(500).json({ error: "Faild to fetch movie." });
  }
});

// find movie by Id and Update its rating
async function updateMovie(movieId, dataToUpdate) {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(movieId, dataToUpdate, {
      new: true,
    });
    console.log(updatedMovie);
  } catch (error) {
    console.log("Error in updating movie rating:", updateMovie);
  }
}

// updateMovie("68104a0a2d8a632f13c1708d", { rating: 8 });

async function updateMovieData(movieTitle, dataToUpdate) {
  try {
    const updatedMovie = await Movie.findOneAndUpdate(
      { title: movieTitle },
      dataToUpdate,
      { new: true }
    );
    console.log(updatedMovie);
  } catch (error) {
    console.log("Error while updating movie release year:", error);
  }
}
// updateMovieData("Kabhi Khushi Kabhie Gham", { releaseYear: 2002 });

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on PORT:", PORT);
});
