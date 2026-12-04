require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const app = express();

const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

app.get("/", (req, res) => {
    res.send("ServiceHub Backend is running!");
});

app.listen(PORT, () => {
    console.log(`ServiceHub server running on port ${PORT}`);
});