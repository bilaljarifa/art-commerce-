const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

const app = express();

app.use(cors());
app.use(express.json());

// Test routes
app.get("/", (req, res) => {
    res.json({ message: "✅ Server is running!" });
});

// ← ADD THIS:
const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

// Database connection...
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/ecommerce";

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log("✅ Connected to MongoDB!");
    })
    .catch((err) => {
        console.log("❌ MongoDB connection error:", err.message);
    });

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📡 API available at http://localhost:${PORT}/api`);
});