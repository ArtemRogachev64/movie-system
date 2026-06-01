const express = require("express");
const router = express.Router();

const Movie = require("../models/Movie");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/", async (req, res) => {
    try {

        const movies = await Movie.find();

        res.json(movies);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

router.get("/:id", async (req, res) => {
    try {

        const movie = await Movie.findById(req.params.id);

        if (!movie) {
            return res.status(404).json({
                message: "Фильм не найден"
            });
        }

        res.json(movie);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});

router.post(
    "/",
    roleMiddleware(["admin", "editor"]),
    async (req, res) => {

        try {

            const movie = new Movie({
                title: req.body.title,
                genre: req.body.genre,
                year: req.body.year,
                rating: req.body.rating,
                ticketsSold: req.body.ticketsSold
            });

            await movie.save();

            res.status(201).json(movie);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);

router.put(
    "/:id",
    roleMiddleware(["admin", "editor"]),
    async (req, res) => {

        try {

            const movie = await Movie.findByIdAndUpdate(
                req.params.id,
                {
                    title: req.body.title,
                    genre: req.body.genre,
                    year: req.body.year,
                    rating: req.body.rating,
                    ticketsSold: req.body.ticketsSold
                },
                {
                    new: true
                }
            );

            res.json(movie);

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);

router.delete(
    "/:id",
    roleMiddleware(["admin"]),
    async (req, res) => {

        try {

            await Movie.findByIdAndDelete(req.params.id);

            res.json({
                message: "Фильм удален"
            });

        } catch (error) {

            res.status(500).json({
                message: error.message
            });

        }
    }
);

module.exports = router;