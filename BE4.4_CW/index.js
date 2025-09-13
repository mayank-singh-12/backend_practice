const { initializeDatabase } = require("./db/db.connect");
const Movie = require("./models/movie.models");
const express = require("express");
const app = express();

initializeDatabase();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("BE4.3_CW");
});

// const newMovie = {
//   title: "War",
//   releaseYear: 2020,
//   genre: ["Thriller", "Action"],
//   director: "ABC",
//   actors: ["Hrithik Roshan", "Tiger"],
//   language: "Hindi",
//   country: "India",
//   rating: 9.6,
//   plot: "A young man and his teacher got in fight.",
//   awards: "Multiple Filmfare Awards",
//   posterUrl: "https://example.com/new-poster1.jpg",
//   trailerUrl: "https://example.com/new-trailer1.mp4",
// };

async function createMovie(newMovie) {
  try {
    const movie = new Movie(newMovie);
    const seedMovie = await movie.save();
    return seedMovie;
  } catch (error) {
    throw error;
  }
}

app.post("/movies", async (req, res) => {
  try {
    const savedMovie = await createMovie(req.body);
    res
      .status(201)
      .json({ message: "New movie added successfully.", movie: savedMovie });
  } catch {
    res.status(500).json({ error: "Unable to add new movie." });
  }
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
    return updatedMovie;
  } catch (error) {
    console.log("Error in updating movie rating:", updateMovie);
  }
}

app.post("/movies/:movieId", async (req, res) => {
  try {
    const updatedMovie = await updateMovie(req.params.movieId, req.body);
    if (updatedMovie) {
      res.status(200).json({
        message: "Movie updated successfully.",
        updateMovie: updatedMovie,
      });
    } else {
      res.status(400).json({ error: "Unable to update movie." });
    }
  } catch {
    res.status(500).json({ error: "Found error while updating movie." });
  }
});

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

async function deleteMovie(movieId) {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(movieId);
    return deletedMovie;
  } catch (error) {
    console.log("Found Errors while deleting data:", error);
  }
}

app.delete("/movies/:movieId", async (req, res) => {
  try {
    const deletedMovie = await deleteMovie(req.params.movieId);
    if (deletedMovie) {
      res
        .status(200)
        .json({ message: "Movie deleted successfully.", movie: deletedMovie });
    } else {
      res.status(404).json({ error: "Movie not found." });
    }
  } catch {
    res.status(500).json({ error: "Found error while deleting the movie." });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log("Server running on PORT:", PORT);
});
