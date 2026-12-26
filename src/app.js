const express = require("express");
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

app.use(express.json());

//save user in DB

app.post("/user", async (req, res) => {
  const user = new User(req.body);
  try {
    await user.save();
    res.send("User saved in the db");
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong!");
  }
});

//GET BY ID

app.get("/user/id", async (req, res) => {
  let userId = req.body.userId;
  console.log("userID", userId);
  try {
    let user = await User.findById(userId);
    res.send(user);
  } catch (error) {
    res.status(500).send("Something went wrong!");
  }
});

//GET by firstName

app.get("/user", async (req, res) => {
  try {
    const userFirstName = req.body.firstName;
    const user = await User.find({ firstName: userFirstName });
    res.send(user);
  } catch (error) {
    res.status(500).send("Something went wrong!");
  }
});

//GET all user Feed API

app.get("/feed", async (req, res) => {
  try {
    const users = await User.find({});
    res.send(users);
  } catch (error) {
    res.status(500).send("Something went wrong!");
  }
});

// DELETE API

app.delete("/user", async (req, res) => {
  let userId = req.body.userId;
  console.log("userId", userId);
  try {
    const user = await User.findByIdAndDelete(userId);
    res.send("User deleted successfully");
  } catch (error) {
    res.status(500).send("Something went wrong!");
  }
});

//UPDATE by ID
app.patch("/user/:userId", async (req, res) => {
  let userId = req.params?.userId;
  let data = req.body;
  try {
    const ALLOWED_UPDATES = ["age", "about", "skills", "photoUrl", "gender"];
    const isUpdateAllowed = Object.keys(data).every((k) =>
      ALLOWED_UPDATES.includes(k)
    );
    if (!isUpdateAllowed) {
      throw new Error("Update not allowed");
    }
    if(data?.about?.length>100){
      throw new Error("About length max is 100");
    }
    if (data?.skills?.length > 10) {
      throw new Error("Skills not allowed more than 10");
    }
    await User.findByIdAndUpdate({ _id: userId }, data, {
      runValidators: true,
    });
    res.send("User updated successfully");
  } catch (error) {
    res.status(500).send("Something went wrong! " + error.message);
  }
});

//UPDATE by EMAIL
// app.patch('/user',async (req,res)=>{
//   let userEmailId= req.body.emailId
//   let data = req.body
//   console.log("inside email",userEmailId,data)
//   try {
//     await User.findOneAndUpdate({emailId:userEmailId},data)
//     res.send("User updated successfully");
//   } catch (error) {
//     res.status(500).send("Something went wrong!");
//   }
// })
connectDB()
  .then(() => {
    console.log("DB connected successfully");
    app.listen("3000", () => {
      console.log("Server is running on port 3000...");
    });
  })
  .catch((err) => console.log("DB cannot connected"));
