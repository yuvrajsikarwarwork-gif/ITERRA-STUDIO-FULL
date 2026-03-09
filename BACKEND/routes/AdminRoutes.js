const express = require('express');
const router = express.Router();

const { 
    adminLogin, getAllLeads, deleteLead, addProject, addQuote, addFeedback,
    deleteProject, deleteQuote, deleteFeedback, updateProject, updateQuote, 
    updateFeedback, getSettings, updateSettings, getAllAdmins, addAdmin, 
    updateAdmin, deleteAdmin, getAllProjects, getAllQuotes, getAllFeedback,
    sendResetOTP, commitPasswordReset, 
    updateSecurityPhrase // Added import for password change
} = require('../controllers/AdminController'); 

// ==========================================
// 1. AUTHENTICATION & IDENTITY (FORGOT PASS & CHANGE PASS)
// ==========================================
router.post('/login', adminLogin);
router.post('/user/send-otp', sendResetOTP); 
router.post('/user/reset', commitPasswordReset); 

// Explicit route placed before dynamic /:id route to prevent CastError
router.put('/user/change-password', updateSecurityPhrase);

// ==========================================
// 2. USER MANAGEMENT (ADMINS)
// ==========================================
router.get('/users', getAllAdmins);
router.post('/user/create', addAdmin); 
router.put('/user/:id', updateAdmin); 
router.delete('/user/:id', deleteAdmin);

// ==========================================
// 3. LEADS MANAGEMENT
// ==========================================
router.get('/leads', getAllLeads);
router.delete('/lead/:id', deleteLead);

// ==========================================
// 4. PROJECTS MANAGEMENT
// ==========================================
router.get('/all-projects', getAllProjects);
router.post('/project', addProject);
router.put('/project/:id', updateProject);
router.delete('/project/:id', deleteProject);

// ==========================================
// 5. QUOTES MANAGEMENT (MINDSET)
// ==========================================
router.get('/all-quotes', getAllQuotes);
router.post('/quote', addQuote);
router.put('/quote/:id', updateQuote);
router.delete('/quote/:id', deleteQuote);

// ==========================================
// 6. FEEDBACK MANAGEMENT
// ==========================================
router.get('/all-feedback', getAllFeedback);
router.post('/feedback', addFeedback);
router.put('/feedback/:id', updateFeedback);
router.delete('/feedback/:id', deleteFeedback);

// ==========================================
// 7. GLOBAL SETTINGS
// ==========================================
router.get('/settings', getSettings);
router.put('/settings', updateSettings); 

module.exports = router;