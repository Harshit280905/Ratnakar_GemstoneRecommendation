const { v4: uuidv4 } = require("uuid");

// In-memory store (replace with DB in production)
let savedReadings = [];

const saveReading = (req, res) => {
  const reading = {
    id: uuidv4(),
    ...req.body,
    savedAt: new Date().toISOString(),
  };
  savedReadings.push(reading);
  res.status(201).json(reading);
};

const getSavedReadings = (req, res) => {
  // Return most recent first
  const sorted = [...savedReadings].sort(
    (a, b) => new Date(b.savedAt) - new Date(a.savedAt)
  );
  res.json(sorted);
};

const deleteReading = (req, res) => {
  const idx = savedReadings.findIndex((r) => r.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Reading not found." });
  savedReadings.splice(idx, 1);
  res.json({ message: "Deleted successfully." });
};

module.exports = { saveReading, getSavedReadings, deleteReading };
