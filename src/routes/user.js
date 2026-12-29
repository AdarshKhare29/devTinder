const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");
const userRouter = express.Router();

const USER_SAFE_DATA = "firstName lastName age gender skills about";

userRouter.get("/user/requests/received", userAuth, async (req, res) => {
  try {
    let loggedInUser = req.user;

    let pendingRequests = await ConnectionRequest.find({
      toUserId: loggedInUser._id,
      status: "interested",
    }).populate("fromUserId", USER_SAFE_DATA);
    // }).populate("fromUserId", ["firstName", "lastName"]); //second way

    res.json({
      message: "Data fetched Successfully",
      data: pendingRequests,
    });
  } catch (error) {
    res.status(400).send("Error " + error.message);
  }
});

userRouter.get("/user/connections", userAuth, async (req, res) => {
  try {
    let loggedInUser = req.user;

    let allConnections = await ConnectionRequest.find({
      $or: [
        { toUserId: loggedInUser._id, status: "accepted" },
        { fromUserId: loggedInUser._id, status: "accepted" },
      ],
    })
      .populate("fromUserId", USER_SAFE_DATA)
      .populate("toUserId", USER_SAFE_DATA); //populate both because we want to check for both ends

    const data = allConnections.map((row) => {
      if (row.fromUserId._id.toString() === loggedInUser._id.toString()) {
        return row.toUserId;
      }
      return row.fromUserId;
    });

    res.json({
      message: "Data fetched successfully",
      data: data,
    });
  } catch (error) {
    res.status(400).status("Error " + error.message);
  }
});

userRouter.get('/feed', userAuth, async(req,res)=>{
    try {
        let loggedInUser = req.user

        let userConnectionRequest = await ConnectionRequest.find({
            $or : [
                {fromUserId:loggedInUser._id},
                {toUserId:loggedInUser._id}
            ]
        }).select('fromUserId toUserId')

        let hideUsersFromFeed = new Set()
        userConnectionRequest.forEach((req)=>{
            hideUsersFromFeed.add(req.fromUserId.toString())
            hideUsersFromFeed.add(req.toUserId.toString())
        })
        // console.log(hideUsersFromFeed)

        let users = await User.find({
            $and:[
                {_id :  {$nin : Array.from(hideUsersFromFeed)}},
                {_id : {$ne : loggedInUser._id}}
            ]
        }).select(USER_SAFE_DATA)

        console.log(hideUsersFromFeed)

        res.json({
            message:'Feed data loaded successfully!',
            data:users
        })
    } catch (error) {
        res.status(400).json({message : error.message})
    }
})

module.exports = userRouter;
