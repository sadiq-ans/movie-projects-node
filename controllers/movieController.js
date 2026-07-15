const Movie = require("../models/Movie");

// Show All Movies
const getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find().sort({ createdAt: -1 });

    res.render("index", { movies });
  } catch (error) {
    console.log(error);
    res.send("Error loading movies.");
  }
};

// Show Add Movie Page
const showAddMovie = (req, res) => {
  res.render("addMovie");
};

// Save New Movie
const addMovie = async (req, res) => {
  try {
    await Movie.create({
      title: req.body.title,
      genre: req.body.genre,
      year: req.body.year,
      rating: req.body.rating,
      poster: req.file ? req.file.filename : "",
    });

    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.send("Error adding movie.");
  }
};

// Show Edit Page
const showEditMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    res.render("editMovie", { movie });
  } catch (error) {
    console.log(error);
    res.send("Movie not found.");
  }
};

// Update Movie
const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    movie.title = req.body.title;
    movie.genre = req.body.genre;
    movie.year = req.body.year;
    movie.rating = req.body.rating;

    // Update poster only if a new image is uploaded
    if (req.file) {
      movie.poster = req.file.filename;
    }

    await movie.save();

    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.send("Error updating movie.");
  }
};

// Delete Movie
const deleteMovie = async (req, res) => {
  try {
    await Movie.findByIdAndDelete(req.params.id);

    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.send("Error deleting movie.");
  }
};

module.exports = {
  getAllMovies,
  showAddMovie,
  addMovie,
  showEditMovie,
  updateMovie,
  deleteMovie,
};