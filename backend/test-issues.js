// test-issues.js
const mongoose = require('mongoose');

const testIssuesConnection = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/garissa_water_db');
    console.log('✅ Connected to MongoDB');
    
    // Get the IssueReport model
    const IssueReport = mongoose.model('IssueReport', new mongoose.Schema({
      user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
      issueType: String,
      title: String,
      description: String,
      status: String,
      priority: String,
      assignedTechnician: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
    }));
    
    // Count all issues
    const totalIssues = await IssueReport.countDocuments();
    console.log(`📊 Total issues in database: ${totalIssues}`);
    
    // Show last 5 issues
    const recentIssues = await IssueReport.find()
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(5);
    
    console.log('\n📝 Recent issues:');
    recentIssues.forEach((issue, i) => {
      console.log(`${i+1}. ${issue.title} (${issue.status})`);
      console.log(`   Description: ${issue.description.substring(0, 50)}...`);
      console.log(`   Reported by: ${issue.user?.name || 'Unknown'}`);
      console.log(`   Date: ${issue.createdAt}`);
      console.log('');
    });
    
    // Check if admin can see them
    console.log('🔍 Checking admin access...');
    const User = mongoose.model('User', new mongoose.Schema({
      name: String,
      email: String,
      role: String
    }));
    
    // Find an admin user
    const adminUser = await User.findOne({ role: 'admin' });
    if (adminUser) {
      console.log(`✅ Found admin: ${adminUser.name} (${adminUser.email})`);
    } else {
      console.log('❌ No admin user found!');
    }
    
    mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
};

testIssuesConnection();