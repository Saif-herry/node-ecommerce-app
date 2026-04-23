const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URL);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.log("Error in connecting in MongoDB", error);
    process.exit(1); //exit the process with a failure
  }
};

module.exports = connectDB;
