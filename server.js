const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const cors = require("cors");

const orderRoutes = require("./routes/orderRoutes");

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname, "public"))); // serve HTML files

// Routes
app.use("/api/orders", orderRoutes);

// Default route → homepage
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Connect MongoDB
mongoose
  .connect("mongodb://127.0.0.1:27017/quickbites", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB Connected");
    app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));






