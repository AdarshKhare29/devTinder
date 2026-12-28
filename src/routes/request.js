const express = require("express");
const { userAuth } = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");
const requestRouter = express.Router();

requestRouter.post(
  "/request/send/:status/:userId",
  userAuth,
  async (req, res) => {
    try {
      let fromUserId = req.user._id;
      let toUserId = req.params.userId;
      let status = req.params.status;

      const allowedStatus = ["interested", "ignored"];

      

      if (!allowedStatus.includes(status)) {
        return res
          .status(400)
          .json({ message: "Invalid status type: " + status });
      }

      const toUser = await User.findById(toUserId);

      if(!toUser){
        return res
          .status(400)
          .json({ message: "User not found"});
      }

      const exitingRequest = await ConnectionRequest.findOne({
        $or:[
            {fromUserId,toUserId},
            {fromUserId:toUserId,toUserId:fromUserId}
        ]
      })

      if(exitingRequest){
         return res
          .status(400)
          .json({ message: "Request already sent " + status });
      }

      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      res.json({
        message: `${req.user.firstName} ${status} ${status === "interested" ? "in" : ""} ${toUser.firstName}`,
        data,
      });
    } catch (error) {
      res.status(400).send("Error " + error.message);
    }
  },
);

module.exports = requestRouter;
