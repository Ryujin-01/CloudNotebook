const mongoose = require("mongoose");
const mongoURI = "mongodb://localhost:27017/"; // This defines the MongoDB connection string (URI).
// mongodb:// → protocol for connecting to MongoDB. localhost → means it’s running locally on your computer. 27017 → is MongoDB’s default port.

// Defining a asynchronous functino since connecting to database takes time.
const connectToMongo = async () => {
  try {
    await mongoose.connect(mongoURI); // This tells Mongoose to connect to the MongoDB server at the specified URI.
    console.log("Connected to MongoDB successfully");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err);
  }
};

module.exports = connectToMongo; // This exports the function so you can use it in other files.
