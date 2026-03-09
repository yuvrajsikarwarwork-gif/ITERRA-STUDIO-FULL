const Lead = require('../models/User'); 
const Project = require('../models/Project');
const Quote = require('../models/Quote'); 
const Testimonial = require('../models/Testimonial'); 
const Admin = require('../models/Admin');
const Settings = require('../models/Settings');
const nodemailer = require('nodemailer');

// 🔥 IMPROVED: Robust Variable & Newline Replacer
const compileTemplate = (text, data) => {
    if (!text) return "";
    let compiled = text;
    
    // Replace {{variable}} tags
    Object.keys(data).forEach(key => {
        const regex = new RegExp(`{{${key}}}`, 'g');
        compiled = compiled.replace(regex, data[key] || "");
    });

    // Support {VARIABLE} tags as well
    Object.keys(data).forEach(key => {
        const regex = new RegExp(`{${key.toUpperCase()}}`, 'g');
        compiled = compiled.replace(regex, data[key] || "");
    });

    return compiled;
};

const getDynamicTransporter = async () => {
    const config = await Settings.findOne();
    if (!config || !config.senderEmail || !config.senderPassword) {
        return { error: "SMTP_CONFIG_MISSING: Registry settings incomplete." };
    }
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: { user: config.senderEmail, pass: config.senderPassword }
        });
        return { transporter, config };
    } catch (err) { return { error: "NODEMAILER_INIT_ERROR: " + err.message }; }
};

// ==========================================
// 1. FLOW: CONTACT FORM
// ==========================================
const submitContact = async (req, res) => {
    try {
        const { name, email, phone, vision, budget, timeline } = req.body;
        const newLead = await Lead.create({ name, email, phone, vision, budget, timeline });

        const engine = await getDynamicTransporter();
        if (engine.transporter && email) {
            const rawBody = compileTemplate(engine.config.leadResponseTemplateBody, { name, vision, budget, timeline });
            
            // 🔥 FIXED: Convert \n to <br/> for HTML view while keeping rawBody for plain text
            const htmlFormattedBody = rawBody.replace(/\n/g, '<br />');

            try {
                await engine.transporter.sendMail({
                    from: `"Iterra Studio" <${engine.config.senderEmail}>`,
                    to: email,
                    subject: engine.config.leadResponseSubject || 'PROJECT_INITIALIZED: Iterra Studio',
                    text: rawBody, // Plain text fallback preserves \n
                    html: `<div style="font-family: sans-serif; line-height: 1.6; color: #111; white-space: pre-line;">${htmlFormattedBody}</div>`
                });
            } catch (mailErr) { console.error("MAIL_FAIL", mailErr.message); }
        }
        res.status(201).json({ success: true, message: "LEAD_CAPTURED", data: newLead });
    } catch (error) { res.status(500).json({ success: false, message: "DATABASE_ERROR" }); }
};

// ==========================================
// 2. FLOW: SECURITY PROTOCOLS (OTP & RESET)
// ==========================================
const sendResetOTP = async (req, res) => {
    let { contact } = req.body; 
    try {
        const cleanEmail = contact.trim().toLowerCase();
        const admin = await Admin.findOne({ email: cleanEmail });
        if (!admin) return res.status(404).json({ success: false, message: "USER_NOT_FOUND" });

        const code = Math.floor(100000 + Math.random() * 900000).toString();
        
        await Admin.findByIdAndUpdate(admin._id, {
            otp: code,
            otpExpires: Date.now() + 600000
        });

        const engine = await getDynamicTransporter();
        if (engine.error) return res.status(500).json({ success: false, message: engine.error });

        const htmlBody = compileTemplate(engine.config.otpTemplateBody, { otp: code });

        await engine.transporter.sendMail({
            from: `"Iterra Security" <${engine.config.senderEmail}>`,
            to: cleanEmail,
            subject: 'IDENTITY_VERIFICATION: Reset Code',
            html: `<div style="padding:20px; border:1px solid #ddd; font-family:sans-serif; line-height: 1.6;">${htmlBody}</div>`
        });

        res.json({ success: true, message: "OTP_DISPATCHED" });
    } catch (err) { res.status(500).json({ success: false, message: "SERVICE_ERROR" }); }
};

const commitPasswordReset = async (req, res) => {
    const { email, otp, password } = req.body;
    try {
        const admin = await Admin.findOne({ 
            email: email.toLowerCase(), 
            otp, 
            otpExpires: { $gt: Date.now() } 
        });
        if (!admin) return res.status(400).json({ success: false, message: "INVALID_OR_EXPIRED_OTP" });
        
        await Admin.findByIdAndUpdate(admin._id, {
            password: password,
            otp: null,
            otpExpires: null
        });

        res.json({ success: true, message: "SECURITY_PHRASE_UPDATED" });
    } catch (err) { res.status(500).json({ success: false, message: "RESET_ERROR" }); }
};

// ==========================================
// 3. FLOW: ADMIN MANAGEMENT & NEW USER
// ==========================================
const addAdmin = async (req, res) => {
    try {
        const { username, email, password, panelLink } = req.body;
        const existingEmail = await Admin.findOne({ email: email.toLowerCase() });
        if (existingEmail) return res.status(400).json({ success: false, message: "CONFLICT: Email exists." });

        const d = await Admin.create({ ...req.body, email: email.toLowerCase() });

        const engine = await getDynamicTransporter();
        if (engine.transporter) {
            const rawBody = compileTemplate(engine.config.welcomeTemplateBody, { username, password, link: panelLink });
            const htmlFormattedBody = rawBody.replace(/\n/g, '<br />');
            const imageTag = engine.config.welcomeTemplateImage ? `<img src="${engine.config.welcomeTemplateImage}" style="max-width:100%; height:auto; margin-bottom:20px; border-radius:12px;">` : "";
            
            try {
                await engine.transporter.sendMail({
                    from: `"Iterra Studio" <${engine.config.senderEmail}>`,
                    to: email,
                    subject: engine.config.welcomeTemplateSubject || 'ACCESS_GRANTED: Iterra Registry',
                    text: rawBody,
                    html: `<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">${imageTag}<div style="white-space: pre-line;">${htmlFormattedBody}</div></div>`
                });
            } catch (mailErr) { console.error("MAIL_FAIL", mailErr.message); }
        }
        res.json({ success: true, message: "ADMIN_AUTHORIZED", data: d });
    } catch (e) { res.status(500).json({ success: false, message: "CREATION_FAILED" }); }
};

const updateSecurityPhrase = async (req, res) => {
    const { adminId, currentPassword, newPassword, isNewUser } = req.body;
    try {
        const admin = await Admin.findById(adminId);
        if (!admin) return res.status(404).json({ success: false, message: "USER_NOT_FOUND" });

        if (!isNewUser && admin.password !== currentPassword) {
            return res.status(401).json({ success: false, message: "CURRENT_PHRASE_INVALID" });
        }

        await Admin.findByIdAndUpdate(adminId, { password: newPassword });
        res.json({ success: true, message: "SECURITY_PHRASE_COMMITTED" });
    } catch (err) { res.status(500).json({ success: false, message: "UPDATE_ERROR" }); }
};

// --- PRESERVED FUNCTIONS ---
const adminLogin = async (req, res) => {
    const { username, password } = req.body;
    try {
        const admin = await Admin.findOne({ username, password });
        if (admin) res.status(200).json({ success: true, message: "AUTH_SUCCESS", user: admin.username, adminId: admin._id });
        else res.status(401).json({ success: false, message: "AUTH_FAILED" });
    } catch (error) { res.status(500).json({ success: false, message: "SERVER_ERROR" }); }
};

const getSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) settings = await Settings.create({});
        res.status(200).json({ success: true, data: settings });
    } catch (error) { res.status(500).json({ success: false }); }
};

const updateSettings = async (req, res) => {
    try {
        let settings = await Settings.findOne();
        if (!settings) settings = await Settings.create(req.body);
        else settings = await Settings.findByIdAndUpdate(settings._id, { $set: req.body }, { new: true });
        res.status(200).json({ success: true, data: settings });
    } catch (error) { res.status(500).json({ success: false }); }
};

const getAllAdmins = async (req, res) => {
    try {
        const d = await Admin.find({}, '-password -otp -otpExpires'); 
        res.json({ success: true, data: d });
    } catch (e) { res.json({ success: false }); }
};

const updateAdmin = async (req, res) => {
    try {
        const updated = await Admin.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json({ success: true, data: updated });
    } catch (e) { res.json({ success: false, message: e.message }); }
};

const deleteAdmin = async (req, res) => {
    try {
        await Admin.findByIdAndDelete(req.params.id);
        res.json({ success: true });
    } catch (e) { res.json({ success: false }); }
};

const getAllLeads = async (req, res) => {
    try {
        const leads = await Lead.find().sort({ createdAt: -1 });
        res.status(200).json({ success: true, data: leads });
    } catch (error) { res.status(500).json({ success: false }); }
};

const deleteLead = async (req, res) => {
    try {
        await Lead.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true });
    } catch (error) { res.status(500).json({ success: false }); }
};

const getAllProjects = async (req, res) => {
    try {
        const data = await Project.find().sort({ _id: -1 });
        res.json({ success: true, data });
    } catch (err) { res.status(500).json({ success: false }); }
};

const addProject = async (req, res) => {
    try {
        const newProject = await Project.create(req.body);
        res.status(201).json({ success: true, data: newProject });
    } catch (error) { res.status(500).json({ success: false }); }
};

const updateProject = async (req, res) => {
    try {
        const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ success: true, data: updated });
    } catch (error) { res.status(500).json({ success: false }); }
};

const deleteProject = async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true });
    } catch (error) { res.status(500).json({ success: false }); }
};

const getAllQuotes = async (req, res) => {
    try {
        const data = await Quote.find().sort({ _id: -1 });
        res.json({ success: true, data });
    } catch (err) { res.status(500).json({ success: false }); }
};

const addQuote = async (req, res) => {
    try {
        const d = await Quote.create(req.body);
        res.json({ success: true, data: d });
    } catch (e) { res.json({ success: false }); }
};

const updateQuote = async (req, res) => {
    try {
        const updated = await Quote.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ success: true, data: updated });
    } catch (error) { res.status(500).json({ success: false }); }
};

const deleteQuote = async (req, res) => {
    try {
        await Quote.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true });
    } catch (error) { res.status(500).json({ success: false }); }
};

const getAllFeedback = async (req, res) => {
    try {
        const data = await Testimonial.find().sort({ _id: -1 });
        res.json({ success: true, data });
    } catch (err) { res.status(500).json({ success: false }); }
};

const addFeedback = async (req, res) => {
    try {
        const d = await Testimonial.create(req.body);
        res.json({ success: true, data: d });
    } catch (e) { res.json({ success: false }); }
};

const updateFeedback = async (req, res) => {
    try {
        const updated = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.status(200).json({ success: true, data: updated });
    } catch (error) { res.status(500).json({ success: false }); }
};

const deleteFeedback = async (req, res) => {
    try {
        await Testimonial.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true });
    } catch (error) { res.status(500).json({ success: false }); }
};

module.exports = { 
    submitContact, adminLogin, sendResetOTP, commitPasswordReset, getAllAdmins, addAdmin, updateAdmin, deleteAdmin,
    getAllLeads, deleteLead, getAllProjects, addProject, updateProject, deleteProject,
    getAllQuotes, addQuote, updateQuote, deleteQuote, getAllFeedback, addFeedback,
    updateFeedback, deleteFeedback, getSettings, updateSettings, updateSecurityPhrase
};