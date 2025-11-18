const express = require("express");
const cors = require("cors");
const clientRoutes = require("./routes/clientRoutes");
const gstRoutes = require("./routes/gstRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// simple request logger
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`);
  next();
});

app.use("/api/clients", clientRoutes);
app.use("/api/gst", gstRoutes);

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use((err, req, res, next) => {
  console.error("Unexpected error:", err);
  res.status(500).json({ success: false, error: "Internal server error" });
});

module.exports = app;
