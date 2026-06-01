const express = require("express");
const router = express.Router();

const Movie = require("../models/Movie");


router.get("/scifi", async (req, res) => {
    const movies = await Movie.find({ genre: "Sci-Fi" });
    res.json(movies);
});

router.get("/after2010", async (req, res) => {
    const movies = await Movie.find({ year: { $gt: 2010 } });
    res.json(movies);
});

router.get("/rating8", async (req, res) => {
    const movies = await Movie.find({ rating: { $gt: 8 } });
    res.json(movies);
});

router.get("/average-rating", async (req, res) => {

    const result = await Movie.aggregate([
        {
            $group: {
                _id: "$genre",
                averageRating: {
                    $avg: "$rating"
                }
            }
        },
        {
            $project: {
                _id: 0,
                genre: "$_id",
                averageRating: 1
            }
        }
    ]);

    res.json(result);
});

router.get("/movies-count", async (req, res) => {

    const result = await Movie.aggregate([
        {
            $group: {
                _id: "$genre",
                totalMovies: {
                    $sum: 1
                }
            }
        },
        {
            $project: {
                _id: 0,
                genre: "$_id",
                totalMovies: 1
            }
        }
    ]);

    res.json(result);
});

router.get("/tickets-sold", async (req, res) => {

    const result = await Movie.aggregate([
        {
            $group: {
                _id: "$genre",
                totalTickets: {
                    $sum: "$ticketsSold"
                }
            }
        },
        {
            $project: {
                _id: 0,
                genre: "$_id",
                totalTickets: 1
            }
        }
    ]);

    res.json(result);
});

module.exports = router;