const jwt = require('jsonwebtoken')
const User = require('../models/user')
const adminAuth = (req, res, next) => {
  console.log("Admin auth is checking...");
  let token = "xyzada";
  let isAuthorized = token === "xyz";
  if (!isAuthorized) {
    res.status(401).send("UnauthorizedRequest");
  } else {
    next();
  }
};

const userAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;
    const decodedMessage = await jwt.verify(token, "DEV@TINDER");

    const { _id } = decodedMessage;

    const user = await User.findById(_id);

    if (!user) {
      throw new Error("No User found");
    }

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong! " + err.message);
  }
};
module.exports = { adminAuth, userAuth };
