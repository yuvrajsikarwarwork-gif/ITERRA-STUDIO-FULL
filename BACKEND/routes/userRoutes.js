const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Naya User banane ka rasta (POST request)
router.post('/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;
        const newUser = await User.create({ name, email, password });
        res.status(201).json({ message: "Bhai user save ho gaya!", data: newUser });
    } catch (error) {
        res.status(400).json({ message: "Error aa gaya!", error: error.message });
    }
});

module.exports = router;