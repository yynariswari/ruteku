const express = require("express");
const db = require("../db");

const router = express.Router();

// Get semua jadwal
router.get("/", (req, res) => {
  db.query("SELECT * FROM schedules", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get jadwal berdasarkan ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM schedules WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Schedule not found" });
    res.json(result[0]);
  });
});

// Tambah jadwal baru
router.post("/", (req, res) => {
  const { route_id, station_id, departure_time, arrival_time } = req.body;
  db.query(
    "INSERT INTO schedules (route_id, station_id, departure_time, arrival_time) VALUES (?, ?, ?, ?)",
    [route_id, station_id, departure_time, arrival_time],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({
          id: result.insertId,
          route_id,
          station_id,
          departure_time,
          arrival_time,
        });
    }
  );
});

// Update jadwal
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { route_id, station_id, departure_time, arrival_time } = req.body;
  db.query(
    "UPDATE schedules SET route_id = ?, station_id = ?, departure_time = ?, arrival_time = ? WHERE id = ?",
    [route_id, station_id, departure_time, arrival_time, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Schedule not found" });
      res.json({ message: "Schedule updated successfully" });
    }
  );
});

// Hapus jadwal
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM schedules WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Schedule not found" });
    res.json({ message: "Schedule deleted successfully" });
  });
});

module.exports = router;
