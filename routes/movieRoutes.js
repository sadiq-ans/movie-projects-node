const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  getAllMovies,
  showAddMovie,
  addMovie,
  showEditMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

// Show All Movies
router.get("/", getAllMovies);

// Show Add Movie Form
router.get("/add", showAddMovie);

// Save New Movie
router.post("/add", upload.single("poster"), addMovie);

// Show Edit Form
router.get("/edit/:id", showEditMovie);

// Update Movie
router.post("/edit/:id", upload.single("poster"), updateMovie);

// Delete Movie
router.get("/delete/:id", deleteMovie);

module.exports = router;