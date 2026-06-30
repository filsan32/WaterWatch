// fix-users.js - RUN THIS NOW
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Admin from './models/Admin.js';

dotenv.config();

async function fixUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/garissa_water_db');
    console.log('Connected to MongoDB');

    // Find all admin users in User collection
    const adminUsers = await User.find({ 
      role: { $in: ['admin', 'super_admin'] } 
    });

    console.log(`Found ${adminUsers.length} admin users in User collection`);

    // Move each admin to Admin collection
    for (const adminUser of adminUsers) {
      // Check if already exists in Admin collection
      const existingAdmin = await Admin.findOne({ email: adminUser.email });
      
      if (!existingAdmin) {
        await Admin.create({
          fullName: `${adminUser.firstName} ${adminUser.lastName}`,
          email: adminUser.email,
          phone: adminUser.phone,
          password: adminUser.password, // Already hashed
          role: adminUser.role,
          department: 'General',
          profileImage: adminUser.profileImage || '',
          isActive: true,
          permissions: {
            manageUsers: true,
            manageBills: true,
            manageIssues: true,
            manageForum: true,
            viewReports: true,
            systemSettings: adminUser.role === 'super_admin'
          }
        });
        console.log(`✅ Moved ${adminUser.email} to Admin collection`);
      } else {
        console.log(`⚠️ ${adminUser.email} already exists in Admin collection`);
      }
    }

    // Delete all admin users from User collection
    const result = await User.deleteMany({ 
      role: { $in: ['admin', 'super_admin'] } 
    });
    
    console.log(`🗑️ Deleted ${result.deletedCount} admin users from User collection`);
    
    // Create a test regular user if none exists
    const regularUser = await User.findOne({ role: 'user' });
    if (!regularUser) {
      await User.create({
        firstName: 'Test',
        lastName: 'User',
        email: 'user@test.com',
        password: 'user123',
        phone: '0712345678',
        role: 'user',
        isActive: true
      });
      console.log('✅ Created test regular user: user@test.com / user123');
    }

    console.log('\n🎉 FIX COMPLETE!');
    console.log('Regular users are now in User collection only');
    console.log('Admins are now in Admin collection only');
    console.log('\n📝 Test credentials:');
    console.log('Regular User: user@test.com / user123');
    console.log('Admin: admin@gwms.com / admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

fixUsers();