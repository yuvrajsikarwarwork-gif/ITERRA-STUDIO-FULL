const User = require('../models/User');

const saveContact = async (req, res) => {

    try {

        const { name, email, phone, vision, budget, timeline } = req.body;

        if (!name || !vision || !budget || !timeline || (!email && !phone)) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields"
            });
        }

        const newContact = await User.create({
            name,
            email,
            phone,
            vision,
            budget,
            timeline
        });

        res.status(201).json({
            success: true,
            message: "Proposal received successfully 🚀",
            data: newContact
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });

    }

};

module.exports = { saveContact };