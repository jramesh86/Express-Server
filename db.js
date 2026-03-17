const mongoose = require("mongoose");

const connectDb = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/stocks-db");
    console.log("MongoDB Connected");
  } catch (error) {
    console.error("Database connection error:", error);
  }
};

module.exports = { connectDb };