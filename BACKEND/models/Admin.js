const mongoose = require('mongoose');

const AdminSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    // 🔥 Naye fields Reset aur Management ke liye
    email: { type: String, required: true, unique: true }, // Verification ke liye zaroori hai
    phone: { type: String }, 
    otp: { type: String, default: null }, // Temporary 6-digit code store karne ke liye
    otpExpires: { type: Date, default: null } // Code ki expiry set karne ke liye
}, { timestamps: true }); // Timestamps se pata chalega kab admin bana

// Teesra parameter 'Admins' rakha hai taaki tera existing collection hi use ho
module.exports = mongoose.model('Admin', AdminSchema, 'Admins');