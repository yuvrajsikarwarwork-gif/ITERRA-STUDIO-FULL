const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
    companyQuote: { type: String, default: "" },
    contactEmail: { type: String, default: "" },
    contactPhone: { type: String, default: "" },
    websiteDomain: { type: String, default: "" },
    
    senderEmail: { type: String, default: "" },
    senderPassword: { type: String, default: "" },

    // 🔥 EMAIL TEMPLATE ENGINE FIELDS
    // Use {{username}}, {{password}}, {{link}}, {{otp}}, {{vision}} in your UI
    welcomeTemplateBody: { type: String, default: "Welcome {{username}}! Your credentials: User: {{username}}, Pass: {{password}}. Login here: {{link}}" },
    welcomeTemplateImage: { type: String, default: "" },
    
    otpTemplateBody: { type: String, default: "Your security reset code is: {{otp}}. This code expires in 10 minutes." },
    
    leadResponseTemplateBody: { type: String, default: "Hi {{username}}, we received your vision for {{vision}}. We will connect shortly." },

    linkedin: { type: String, default: "" },
    twitter: { type: String, default: "" },
    instagram: { type: String, default: "" },
    facebook: { type: String, default: "" },
    github: { type: String, default: "" },
    youtube: { type: String, default: "" },

    privacyPolicy: { type: String, default: "" },
    termsConditions: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model('Settings', settingsSchema);