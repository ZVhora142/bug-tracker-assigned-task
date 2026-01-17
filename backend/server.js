const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");


const authRoutes = require("./routes/authRoutes");
const bugRoutes = require("./routes/bugRoutes");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/bugTracker")
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// Routes
app.use("/auth", authRoutes);
app.use("/bugs", bugRoutes);

// Test API
app.get("/", (req, res) => {
    res.send("Backend API is running!");
});

// Server Listening
app.listen(5000, () => console.log("Server running on port 5000"));
