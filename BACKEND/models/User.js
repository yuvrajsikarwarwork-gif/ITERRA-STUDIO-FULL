const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    vision: { type: String, required: true }, // 'message' mat likhna
    budget: { type: String, required: true }, // 'price' mat likhna
    timeline: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);