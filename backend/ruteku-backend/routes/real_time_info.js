const express = require("express");
const db = require("../db");

const router = express.Router();

// Get semua info real-time
router.get("/", (req, res) => {
  db.query("SELECT * FROM real_time_info", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get info real-time berdasarkan ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM real_time_info WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Real-time info not found" });
    res.json(result[0]);
  });
});

// Tambah info real-time baru
router.post("/", (req, res) => {
  const { schedule_id, status, current_location } = req.body;
  db.query(
    "INSERT INTO real_time_info (schedule_id, status, current_location) VALUES (?, ?, ?)",
    [schedule_id, status, current_location],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({ id: result.insertId, schedule_id, status, current_location });
    }
  );
});

// Update info real-time
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { schedule_id, status, current_location } = req.body;
  db.query(
    "UPDATE real_time_info SET schedule_id = ?, status = ?, current_location = ? WHERE id = ?",
    [schedule_id, status, current_location, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Real-time info not found" });
      res.json({ message: "Real-time info updated successfully" });
    }
  );
});

// Hapus info real-time
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM real_time_info WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Real-time info not found" });
    res.json({ message: "Real-time info deleted successfully" });
  });
});

module.exports = router;
