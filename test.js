require('dotenv').config();
const cloudinary = require('./config/cloudinary');

// just for testing (whether i am able to connect to cloudinary or not)
async function runTest() {
    try {
        console.log("Attempting to talk to Cloudinary...");
        // Telling Cloudinary to grab an image from a public URL, ignoring your local files
        const res = await cloudinary.uploader.upload("https://res.cloudinary.com/demo/image/upload/sample.jpg");
        console.log("SUCCESS! Connection works. URL:", res.secure_url);
    } catch (err) {
        console.error("FAILED! Network blocked the request:", err);
    }
}
runTest();