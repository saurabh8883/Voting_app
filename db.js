const mongoose = require("mongoose");

// MongoDB local address
const mongoURL = "mongodb://127.0.0.1:27017/voting_app";

mongoose.connect(mongoURL)
  .then(() => {
    console.log("✅ MongoDB connected");
  })
  .catch((err) => {
    console.log("❌ MongoDB error:", err);
  });

module.exports = mongoose.connection;
