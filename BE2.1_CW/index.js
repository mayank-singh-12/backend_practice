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
readMoviesbyDirectorName("S. S. Rajamouli");
