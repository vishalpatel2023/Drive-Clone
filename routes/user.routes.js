const express = require("express");

const router = express.Router();

const { body, validationResult } = require("express-validator");

const userModel = require("../models/user.model");
const user = require("../models/user.model");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

router.get("/register", (req, res) => {
  res.render("register");
});

// to get data
router.post(
  "/register",
  body("email").trim().isEmail().isLength({ min: 10 }),
  body("password").trim().isLength({ min: 5 }),
  body("username").trim().isLength({ min: 3 }),

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        message: "Invalid data",
      });
    }
    console.log(req.body);

    const { username, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10); //10 is the number of rounds for hashing

    const newUser = await userModel.create({
      email,
      username,
      password: hashedPassword,
    });

    res.json(newUser);

    // res.send("User registered successfully");
  },
);

router.get("/login", (req, res) => {
  res.render("login");
});

router.post(
  "/login",
  body("username").trim().isLength({ min: 3 }),
  body("password").trim().isLength({ min: 5 }),

  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array(),
        message: "Invalid data",
      });
    }

    const { username, password } = req.body;

    //check if username and password is correct
    const user = await userModel.findOne({
      username: username,
    });

    if (!user) {
      return res.status(400).json({
        message: "Invalid username or password", //this is critical for security don't specify the exact reason for failure
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid username or password", //this is critical for security don't specify the exact reason for failure
      });
    }

    //if password is match then generate a token and send it to the client
    //package: npm i jsonwebtoken

    //why to generate token? because we want to authenticate the user in future requests without asking for username and password again and again

    const token = jwt.sign(
      {
        userid: user._id,
        email: user.email,
        username: user.username,
      },
      process.env.JWT_SECRET, //secret key for signing the token, it should be kept secret and should be long and random
    );

    // res.json({
    //     token
    // });

    //save this token in cookies (to save tokens and sessino management etc cookies is used)
    //npm i cookie-parser

    res.cookie("token", token);

    res.send("Logged in");
  },
);

// Logout Route
router.get("/logout", (req, res) => {
    // Clear the cookie that holds the JWT token
    res.clearCookie("token");
    // Redirect the user back to the landing page
    res.redirect("/");
});


module.exports = router;
