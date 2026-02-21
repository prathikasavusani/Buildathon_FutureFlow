import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🗑️  Clearing all users from database...');

async function clearUsers() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB Connected');
    
    const User = mongoose.model('User', new mongoose.Schema({
      name: String,
      email: String,
      password: String,
      role: String,
      createdAt: Date
    }));
    
    // Count users before deletion
    const countBefore = await User.countDocuments();
    console.log(`📊 Users before deletion: ${countBefore}`);
    
    // Delete all users
    const result = await User.deleteMany({});
    console.log(`✅ Deleted ${result.deletedCount} users`);
    
    // Verify deletion
    const countAfter = await User.countDocuments();
    console.log(`📊 Users after deletion: ${countAfter}`);
    
    if (countAfter === 0) {
      console.log('\n✅ Database cleared successfully!');
      console.log('🎉 You can now create fresh user accounts');
    }
    
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

clearUsers();
