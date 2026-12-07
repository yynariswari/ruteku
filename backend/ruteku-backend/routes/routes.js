const express = require("express");
const db = require("../db");

const router = express.Router();

// Get semua rute
router.get("/", (req, res) => {
  db.query("SELECT * FROM routes", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Get rute berdasarkan ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM routes WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.length === 0)
      return res.status(404).json({ message: "Route not found" });
    res.json(result[0]);
  });
});

// Tambah rute baru
router.post("/", (req, res) => {
  const { name, transport_type, description, city } = req.body;
  db.query(
    "INSERT INTO routes (name, transport_type, description, city) VALUES (?, ?, ?, ?)",
    [name, transport_type, description, city],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res
        .status(201)
        .json({ id: result.insertId, name, transport_type, description, city });
    }
  );
});

// Update rute
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { name, transport_type, description, city } = req.body;
  db.query(
    "UPDATE routes SET name = ?, transport_type = ?, description = ?, city = ? WHERE id = ?",
    [name, transport_type, description, city, id],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Route not found" });
      res.json({ message: "Route updated successfully" });
    }
  );
});

// Hapus rute
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  db.query("DELETE FROM routes WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Route not found" });
    res.json({ message: "Route deleted successfully" });
  });
});

module.exports = router;
