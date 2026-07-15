const express = require("express");
const path = require("path");

const connectDB = require("./config/db");
const movieRoutes = require("./routes/movieRoutes");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static Folder
app.use(express.static(path.join(__dirname, "public")));

// View Engine
app.set("view engine", "ejs");

// Test Route
// app.get("/", (req, res) => {
//     res.send("Movie Project Running...");
// });
app.use("/", movieRoutes);

// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});