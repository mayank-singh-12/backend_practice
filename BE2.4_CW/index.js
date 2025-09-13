const { initializeDatabase } = require("./db/db.connect");
const Movie = require("./models/movie.models");
initializeDatabase();

const newMovie = {
  title: "War",
  releaseYear: 2020,
  genre: ["Thriller", "Action"],
  director: "ABC",
  actors: ["Hrithik Roshan", "Tiger"],
  language: "Hindi",
  country: "India",
  rating: 9.6,
  plot: "A young man and his teacher got in fight.",
  awards: "Multiple Filmfare Awards",
  posterUrl: "https://example.com/new-poster1.jpg",
  trailerUrl: "https://example.com/new-trailer1.mp4",
};

async function createMovie(newMovie) {
  try {
    const movie = new Movie(newMovie);
    const seedMovie = await movie.save();
    console.log("New Movie Data:", seedMovie);
  } catch (error) {
    throw error;
  }
}

// createMovie(newMovie);

// Find a movie with particular title
async function readMovieByTitle(movieTitle) {
  try {
    const movie = await Movie.findOne({ title: movieTitle });
    console.log(movie);
  } catch (error) {
    throw error;
  }
}

// readMovieByTitle("Bahubali: The Beginning");

async function readAllMovies() {
  try {
    const movies = await Movie.find();
    console.log(movies);
  } catch (error) {
    throw error;
  }
}
// readAllMovies();

async function readMoviesbyDirectorName(directorName) {
  try {
    const movies = await Movie.find({ director: directorName });
    console.log(movies);
  } catch (error) {
    throw error;
  }
}
// readMoviesbyDirectorName("S. S. Rajamouli");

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

//deleting data from database

async function deleteMovie(movieId) {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(movieId);
    console.log("This movie was deleted: ", deletedMovie);
  } catch (error) {
    console.log(error);
  }
}

// deleteMovie("681733e2f58b532fdfe8f96d");

async function deleteMovieData(movieName) {
  try {
    const deletedMovie = await Movie.findOneAndDelete({ title: movieName });
    console.log("This movie was deleted: ", deletedMovie);
  } catch (error) {
    console.log(error);
  }
}

deleteMovieData("3 Idiots");
