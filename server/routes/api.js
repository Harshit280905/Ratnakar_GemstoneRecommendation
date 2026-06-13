const express = require("express");
const router = express.Router();
const { getRecommendations, getAllGemstones, getGemstoneById } = require("../controllers/recommendationController");
const { saveReading, getSavedReadings, deleteReading } = require("../controllers/readingsController");

// Gemstone routes
router.post("/recommend", getRecommendations);
router.get("/gemstones", getAllGemstones);
router.get("/gemstones/:id", getGemstoneById);

// Reading history
router.post("/readings", saveReading);
router.get("/readings", getSavedReadings);
router.delete("/readings/:id", deleteReading);

// Health check
router.get("/health", (req, res) => res.json({ status: "ok", timestamp: new Date().toISOString() }));

module.exports = router;
