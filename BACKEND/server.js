const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');
const contactRoutes = require('./routes/contactRoutes');
const adminRoutes = require('./routes/adminRoutes'); // 🔥 Added missing import

// Config load
dotenv.config();

// Database connect
connectDB();

const app = express();

// Middlewares
app.use(cors()); // Allows frontend to talk to backend
app.use(express.json()); // Allows backend to read JSON data from frontend

// Routes
app.use('/api/contact', contactRoutes); // Public contact form
app.use('/api/admin', adminRoutes);     // Admin tasks, OTP, and User Creation

app.get('/', (req, res) => {
    res.send('Iterra Studio Backend is Running... 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server ${PORT} pe chalu hai...`);
});