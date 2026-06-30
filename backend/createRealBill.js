import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Bill from './models/Bill.js';
import User from './models/User.js';

dotenv.config();

const createRealBill = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/waterwatch');
    
    // Find a user
    const user = await User.findOne();
    if (!user) {
      console.log('❌ No user found. Please login first.');
      process.exit(1);
    }
    
    console.log('✅ Found user:', user.email);
    
    // Create a real bill
    const bill = await Bill.create({
      user: user._id,
      billNumber: `WB-REAL-${Date.now()}`,
      amount: 10, // Small amount for testing
      consumption: 2,
      status: 'pending',
      dueDate: new Date('2024-12-31'),
      payments: []
    });
    
    console.log('\n✅ REAL BILL CREATED SUCCESSFULLY!');
    console.log('📄 Bill ID:', bill._id.toString());
    console.log('📄 Bill Number:', bill.billNumber);
    console.log('💰 Amount: KES', bill.amount);
    console.log('\n🔑 Use this Bill ID in your app to test REAL M-Pesa');
    
    await mongoose.disconnect();
    
  } catch (error) {
    console.error('Error:', error);
  }
};

createRealBill();