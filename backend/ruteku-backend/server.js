require("dotenv").config();
const express = require("express");
const cors = require("cors");
const db = require("./db"); // Import koneksi database

const app = express();
const PORT = process.env.PORT || 5000;

const routesRouter = require("./routes/routes");
const stationsRouter = require("./routes/stations");
const schedulesRouter = require("./routes/schedules");
const realTimeInfoRouter = require("./routes/real_time_info");

// Middleware
app.use(cors());
app.use(express.json());

app.use("/api/routes", routesRouter);
app.use("/api/stations", stationsRouter);
app.use("/api/schedules", schedulesRouter);

app.use("/api/real-time-info", realTimeInfoRouter);

// Route awal
app.get("/", (req, res) => {
  res.send("RuteKu Backend is running...");
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
