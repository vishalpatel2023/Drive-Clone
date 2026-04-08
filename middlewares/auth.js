const jwt = require('jsonwebtoken');
const userModel = require('../models/user.model');

async function authMiddleware(req, res, next) {
    // Grab the token from cookies
    const token = req.cookies.token;
    
    if (!token) {
        return res.redirect('/user/login');
    }

    try {
        // Verify the token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        // Find the user and attach it to the request object
        req.user = await userModel.findById(decoded.userid);
        next();
    } catch (err) {
        return res.redirect('/user/login');
    }
}

module.exports = authMiddleware;