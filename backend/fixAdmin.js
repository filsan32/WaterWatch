import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "./models/Admin.js";

dotenv.config();

const fixAdmin = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/garissa_water_db");

    const hashedPassword = await bcrypt.hash("admin123", 12);

    const admin = await Admin.findOneAndUpdate(
      { email: "admin@gwms.com" },
      { password: hashedPassword },
      { new: true }
    );

    if (!admin) {
      console.log("❌ Admin not found");
    } else {
      console.log("✅ Admin password reset");
    }

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

fixAdmin();