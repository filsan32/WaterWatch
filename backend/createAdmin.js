import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import Admin from './models/Admin.js'; // ✅ IMPORTANT

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/garissa_water_db'
    );

    console.log('MongoDB Connected');

    const existingAdmin = await Admin.findOne({ email: 'admin@gwms.com' });

    if (existingAdmin) {
      console.log('Admin already exists');
      process.exit();
    }

    const hashedPassword = await bcrypt.hash('admin123', 12);

    await Admin.create({
      fullName: 'System Administrator',
      email: 'admin@gwms.com',
      phone: '0723456789',
      password: hashedPassword,
      role: 'super_admin',
      isActive: true
    });

    console.log('✅ Admin created: admin@gwms.com / admin123');

    process.exit();

  } catch (error) {
    console.error(error);
    process.exit(1);
  }
}

createAdmin();