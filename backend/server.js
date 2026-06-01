const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./middleware/auth");
const moviesRoutes = require("./routes/movies");
const reportsRoutes = require("./routes/reports");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://localhost:27017/movieDB"
)
.then(() => console.log("MongoDB connected"));

app.use("/auth", authRoutes);
app.use("/movies", moviesRoutes);
app.use("/reports", reportsRoutes);

app.listen(5000, () => {
    console.log("Server started");
});