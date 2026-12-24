require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const User = require("../models/User");

const makeAdmin = async () => {
  try {
    const email = process.argv[2]?.trim().toLowerCase();

    if (!email) {
      console.log("Please provide an email address.");
      return;
    }

    await connectDB();

    const user = await User.findOneAndUpdate(
      { email },
      { role: "admin" },
      { new: true }
    );

    if (!user) {
      console.log("User not found.");
      return;
    }

    console.log(`${user.email} is now an admin!`);
  } catch (error) {
    console.error("Admin setup failed:", error.message);
  } finally {
    await mongoose.connection.close();
  }
};

makeAdmin();