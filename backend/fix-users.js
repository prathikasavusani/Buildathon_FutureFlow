import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('Fixing users without name field...');

async function fixUsers() {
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
    
    // Find users without name field
    const usersWithoutName = await User.find({ 
      $or: [
        { name: { $exists: false } },
        { name: null },
        { name: '' }
      ]
    });
    
    console.log(`Found ${usersWithoutName.length} users without name field`);
    
    // Update each user
    for (const user of usersWithoutName) {
      // Extract name from email (before @)
      const nameFromEmail = user.email.split('@')[0];
      const capitalizedName = nameFromEmail.charAt(0).toUpperCase() + nameFromEmail.slice(1);
      
      await User.updateOne(
        { _id: user._id },
        { $set: { name: capitalizedName } }
      );
      
      console.log(`✅ Updated user ${user.email} with name: ${capitalizedName}`);
    }
    
    // Verify all users now have names
    const allUsers = await User.find({}, 'name email role');
    console.log('\n📊 All users after fix:');
    allUsers.forEach(user => {
      console.log(`  - ${user.name} (${user.email}) [${user.role}]`);
    });
    
    await mongoose.connection.close();
    console.log('\n✅ Fix completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

fixUsers();
