const mongoose = require("mongoose");

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database connected successfully!");
    } catch (err) {
        console.error("Database connection error:", err.message);
    }
}

module.exports = connectDB;
