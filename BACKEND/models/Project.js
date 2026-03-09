const mongoose = require('mongoose');
const ProjectSchema = new mongoose.Schema({
    title: String,
    image: String,
    category: String,
    link: String
});
module.exports = mongoose.model('Project', ProjectSchema);