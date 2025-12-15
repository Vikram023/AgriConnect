const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const email = process.argv[2];

if (!email) {
    console.error('Please provide an email address. Usage: node scripts/grant_admin.js <email>');
    process.exit(1);
}

const promoteUser = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('MongoDB Connected');

        const user = await User.findOne({ email });

        if (!user) {
            console.log(`User with email ${email} not found`);
            process.exit(1);
        }

        if (user.role === 'admin') {
            console.log(`User ${user.name} is already an Admin`);
            process.exit(0);
        }

        user.role = 'admin';
        await user.save();
        console.log(`Success! User ${user.name} (${email}) has been promoted to ADMIN.`);
        process.exit();
    } catch (error) {
        console.error('Error:', error);
        process.exit(1);
    }
};

promoteUser();
