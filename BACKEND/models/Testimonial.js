const mongoose = require('mongoose');
const TestimonialSchema = new mongoose.Schema({
    clientName: { type: String, required: true },
    feedback: { type: String, required: true },
    projectTitle: String
});
module.exports = mongoose.model('Testimonial', TestimonialSchema);