const mongoose = require('mongoose');

const fileSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    filename: {
        type: String,
        required: true
    },
    cloudinaryUrl: {
        type: String,
        required: true
    },
    publicId: {
        type: String, //Cloudinary's unique ID for the file
        required: true
    }
}, { timestamps: true });

module.exports = mongoose.model('File', fileSchema);
