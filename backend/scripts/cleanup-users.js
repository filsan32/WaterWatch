// scripts/cleanup-users.js - Run this once
import mongoose from 'mongoose';
import User from '../models/User.js';
import Admin from '../models/Admin.js';
import dotenv from 'dotenv';

dotenv.config();

async function cleanupUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/garissa_water_db');
    console.log('Connected to MongoDB');

    // Find all admin users in User collection
    const adminUsersInUserCollection = await User.find({ 
      role: { $in: ['admin', 'super_admin'] } 
    });

    console.log(`Found ${adminUsersInUserCollection.length} admin users in User collection`);

    // Move them to Admin collection
    for (const adminUser of adminUsersInUserCollection) {
      const existingAdmin = await Admin.findOne({ email: adminUser.email });
      
      if (!existingAdmin) {
        await Admin.create({
          fullName: `${adminUser.firstName} ${adminUser.lastName}`,
          email: adminUser.email,
          phone: adminUser.phone,
          password: adminUser.password, // Already hashed
          role: adminUser.role,
          department: 'General',
          profileImage: adminUser.profileImage,
          isActive: adminUser.isActive,
          permissions: {
            manageUsers: true,
            manageBills: true,
            manageIssues: true,
            manageForum: true,
            viewReports: true,
            systemSettings: adminUser.role === 'super_admin'
          }
        });
        console.log(`Moved ${adminUser.email} to Admin collection`);
      }
    }

    // Delete admin users from User collection
    await User.deleteMany({ 
      role: { $in: ['admin', 'super_admin'] } 
    });
    
    console.log('Cleanup complete! Admin users are now in Admin collection only.');
    
    process.exit(0);
  } catch (error) {
    console.error('Cleanup error:', error);
    process.exit(1);
  }
}

cleanupUsers();