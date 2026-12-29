const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const userRouter = express.Router();

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
  try {
    let loggedInUser = req.user;

    let pendingRequests = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested",
    }).populate('fromUserId', 'firstName lastName age gender skills about');
     // }).populate("fromUserId", ["firstName", "lastName"]); //second way

    res.json({
      message: "Data fetched Successfully",
      data: pendingRequests,
    });
  } catch (error) {
    res.status(400).send("Error " + error.message);
  }
});

module.exports = userRouter;
