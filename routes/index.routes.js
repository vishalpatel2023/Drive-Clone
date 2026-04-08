// // const express = require('express')
// // const router = express.Router();


// // router.get('/home',(req,res)=>{
// //     res.render('home');
// // })

// // module.exports = router;


const express = require('express');
const router = express.Router();
const multer = require('multer');
const cloudinary = require('../config/cloudinary');
const fileModel = require('../models/file.model');
const authMiddleware = require('../middlewares/auth');
const fs = require('fs'); // Built-in Node module to handle the file system

// Use Disk Storage instead of Memory Storage to avoid Stream Timeouts
// const upload = multer({ dest: 'temp-uploads/' });

// Configure Multer to keep the original filename and extension
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'temp-uploads/');
    },
    filename: (req, file, cb) => {
        // This ensures the temporary file keeps its .txt, .pdf, etc. extension
        cb(null, file.originalname); 
    }
});

const upload = multer({ storage: storage });

// Landing Page Route
router.get('/', (req, res) => {
    res.render('index');
});

// 1. Protect the home route
router.get('/home', authMiddleware, async (req, res) => {
    try {
        const userFiles = await fileModel.find({ user: req.user._id });
        // Pass both the files AND the user data to the template
        res.render('home', { files: userFiles, user: req.user });
    } catch (error) {
        console.error(error);
        res.status(500).send("Error fetching files");
    }
});

// 2. Handle the file upload
router.post('/upload-file', authMiddleware, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).send('No file uploaded.');
        }

        const result = await cloudinary.uploader.upload(req.file.path, {
            resource_type: 'auto', 
            folder: 'drive-clone',
            timeout: 120000,
            use_filename: true,    // Tells Cloudinary to use the local filename
            unique_filename: true  // Adds random characters so files with the same name don't overwrite each other
        });

        // Save the file data to MongoDB
        const newFile = await fileModel.create({
            user: req.user._id,
            filename: req.file.originalname,
            cloudinaryUrl: result.secure_url,
            publicId: result.public_id
        });

        // Clean up: Delete the temporary file from your local folder
        fs.unlinkSync(req.file.path);

        // Refresh the page
        res.redirect('/home'); 

    } catch (err) {
        console.error("Upload Error:", err);
        
        // If Cloudinary fails, still clean up the local temp file
        if (req.file && req.file.path) {
            fs.unlinkSync(req.file.path);
        }
        
        res.status(500).send("Server Error");
    }
});

// 3. Handle file deletion
router.post('/delete-file/:id', authMiddleware, async (req, res) => {
    try {
        const fileId = req.params.id;
        
        // Find the file in the database to get its Cloudinary publicId
        const file = await fileModel.findOne({ _id: fileId, user: req.user._id });

        if (!file) {
            return res.status(404).send("File not found.");
        }

        // Delete the file from Cloudinary
        // Note: Cloudinary categorizes text/PDFs as 'raw' and pictures as 'image'. 
        // We tell it to try deleting both just to be absolutely safe!
        await cloudinary.uploader.destroy(file.publicId, { resource_type: 'raw' });
        await cloudinary.uploader.destroy(file.publicId, { resource_type: 'image' });

        // Delete the file from your MongoDB database
        await fileModel.findByIdAndDelete(fileId);

        // Refresh the page
        res.redirect('/home');

    } catch (err) {
        console.error("Delete Error:", err);
        res.status(500).send("Server Error");
    }
});

module.exports = router;