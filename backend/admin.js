import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";
import connectDB from "./config/db.js";

dotenv.config();

const createAdmin = async () => {
  try {
    await connectDB();

    const existingAdmin = await User.findOne({ email: "admin@example.com" });
    if (existingAdmin) {
      
      process.exit();
    }
    

    const hashedPassword = await bcrypt.hash("admin234", 10);

    const adminUser = await User.create({
      name: "Syed Mehandi Raza",
      email: "admin@gmail.com",
      password: hashedPassword,
      role: "admin",
    });

    ("✅ Admin created:", adminUser);
    process.exit();
  } catch (error) {
    process.exit(1);
  }
};

createAdmin();
