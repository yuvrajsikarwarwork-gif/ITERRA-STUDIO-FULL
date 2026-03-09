const express = require('express');
const router = express.Router();
// AdminController se hi 'submitContact' uthao
const { submitContact } = require('../controllers/AdminController'); 

// Frontend hit karega: http://localhost:5000/api/contact
router.post('/', submitContact); 

module.exports = router;