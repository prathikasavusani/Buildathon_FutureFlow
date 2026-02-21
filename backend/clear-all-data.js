import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🗑️  Clearing all data from database...');

async function clearAllData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
    
    // Define models
    const User = mongoose.model('User', new mongoose.Schema({
      name: String,
      email: String,
      password: String,
      role: String,
      createdAt: Date
    }));
    
    const Profile = mongoose.model('Profile', new mongoose.Schema({
      user: mongoose.Schema.Types.ObjectId,
      name: String,
      tenthMarks: Number,
      currentEducation: String,
      subjectStrengths: [String],
      interests: [String],
      workType: String,
      savedRoadmaps: [mongoose.Schema.Types.ObjectId],
      completedSteps: [Object]
    }));
    
    // Count before deletion
    const userCount = await User.countDocuments();
    const profileCount = await Profile.countDocuments();
    
    console.log(`\n📊 Before deletion:`);
    console.log(`   Users: ${userCount}`);
    console.log(`   Profiles: ${profileCount}`);
    
    // Delete all data
    const userResult = await User.deleteMany({});
    const profileResult = await Profile.deleteMany({});
    
    console.log(`\n✅ Deleted:`);
    console.log(`   Users: ${userResult.deletedCount}`);
    console.log(`   Profiles: ${profileResult.deletedCount}`);
    
    // Verify deletion
    const userCountAfter = await User.countDocuments();
    const profileCountAfter = await Profile.countDocuments();
    
    console.log(`\n📊 After deletion:`);
    console.log(`   Users: ${userCountAfter}`);
    console.log(`   Profiles: ${profileCountAfter}`);
    
    if (userCountAfter === 0 && profileCountAfter === 0) {
      console.log('\n✅ Database cleared successfully!');
      console.log('🎉 You can now create fresh user accounts');
      console.log('\n💡 Next steps:');
      console.log('   1. Restart your backend server');
      console.log('   2. Go to signup page');
      console.log('   3. Create a new account');
    }
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

clearAllData();
