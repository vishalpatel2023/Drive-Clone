require('dotenv').config(); // <-- This guarantees the keys are loaded right here, right now

const cloudinary = require('cloudinary').v2;

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  api_proxy: process.env.COLLEGE_PROXY
});

module.exports = cloudinary;