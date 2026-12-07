const express = require("express");
const db = require("../db");

const router = express.Router();

// Get semua stasiun
router.get("/", (req, res) => {
  db.query("SELECT * FROM stations", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get stasiun berdasarkan ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM stations WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Station not found" });
    res.json(result[0]);
  });
});

// Tambah stasiun baru
router.post("/", (req, res) => {
  const { route_id, name, latitude, longitude, city } = req.body;
  db.query(
    "INSERT INTO stations (route_id, name, latitude, longitude, city) VALUES (?, ?, ?, ?, ?)",
    [route_id, name, latitude, longitude, city],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({
          id: result.insertId,
          route_id,
          name,
          latitude,
          longitude,
          city,
        });
    }
  );
});

// Update stasiun
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { route_id, name, latitude, longitude, city } = req.body;
  db.query(
    "UPDATE stations SET route_id = ?, name = ?, latitude = ?, longitude = ?, city = ? WHERE id = ?",
    [route_id, name, latitude, longitude, city, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Station not found" });
      res.json({ message: "Station updated successfully" });
    }
  );
});

// Hapus stasiun
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM stations WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Station not found" });
    res.json({ message: "Station deleted successfully" });
  });
});

module.exports = router;
