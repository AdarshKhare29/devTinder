const express = require("express");
const bcrypt = require("bcrypt");
const validator = require("validator");
const authRouter = express.Router();
const User = require("../models/user");
const { validateSignUpData } = require("../utils/validator");
//SIGN UP API

authRouter.post("/signup", async (req, res) => {
  try {
    validateSignUpData(req);
    const { firstName, lastName, password, emailId } = req.body;
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });

    await user.save();
    res.send("User saved in the db");
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong! " + err.message);
  }
});

//LOGIN API

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid Email Id");
    }
    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("Invalid credentials");
    }
    const isPasswordValid = await user.validatePassword(password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    } else {
      const token = await user.getJWT();
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.json({
        message:"Login Successfull",
        data:user
      })
    }
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong! " + err.message);
  }
});

//LOGOUT
authRouter.post('/logout',async(req,res)=>{
  res.cookie("token",null ,{
    expires: new Date(Date.now())
  })
  res.send('User logged out successfully')
})

module.exports = authRouter;
