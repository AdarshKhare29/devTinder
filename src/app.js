const express = require("express");
const connectDB = require("./config/database");
const validator = require("validator");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const app = express();
const User = require("./models/user");
const { validateSignUpData } = require("./utils/validator");
const { userAuth } = require("./middlewares/auth");
app.use(express.json());
app.use(cookieParser());

//SIGN UP API

app.post("/signup", async (req, res) => {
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

app.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid Email Id");
    }
    const user = await User.findOne({ emailId: emailId });
    console.log("user======", user);
    if (!user) {
      throw new Error("Invalid credentials");
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Invalid credentials");
    } else {
      const token = await jwt.sign({ _id: user._id }, "DEV@TINDER", {
        expiresIn: "7d",
      });
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000),
      });
      res.send("Login Successfull");
    }
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong! " + err.message);
  }
});

//profile

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;

    res.send(user);
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong! " + err.message);
  }
});

//GET BY ID

// app.get("/user/id", async (req, res) => {
//   let userId = req.body.userId;
//   console.log("userID", userId);
//   try {
//     let user = await User.findById(userId);
//     res.send(user);
//   } catch (error) {
//     res.status(500).send("Something went wrong!");
//   }
// });

//GET by firstName

// app.get("/user", async (req, res) => {
//   try {
//     const userFirstName = req.body.firstName;
//     const user = await User.find({ firstName: userFirstName });
//     res.send(user);
//   } catch (error) {
//     res.status(500).send("Something went wrong!");
//   }
// });

//GET all user Feed API

// app.get("/feed", async (req, res) => {
//   try {
//     const users = await User.find({});
//     res.send(users);
//   } catch (error) {
//     res.status(500).send("Something went wrong!");
//   }
// });

// DELETE API

// app.delete("/user", async (req, res) => {
//   let userId = req.body.userId;
//   console.log("userId", userId);
//   try {
//     const user = await User.findByIdAndDelete(userId);
//     res.send("User deleted successfully");
//   } catch (error) {
//     res.status(500).send("Something went wrong!");
//   }
// });

//UPDATE by ID
// app.patch("/user/:userId", async (req, res) => {
//   let userId = req.params?.userId;
//   let data = req.body;
//   try {
//     const ALLOWED_UPDATES = ["age", "about", "skills", "photoUrl", "gender"];
//     const isUpdateAllowed = Object.keys(data).every((k) =>
//       ALLOWED_UPDATES.includes(k),
//     );
//     if (!isUpdateAllowed) {
//       throw new Error("Update not allowed");
//     }
//     if (data?.about?.length > 100) {
//       throw new Error("About length max is 100");
//     }
//     if (data?.skills?.length > 10) {
//       throw new Error("Skills not allowed more than 10");
//     }
//     await User.findByIdAndUpdate({ _id: userId }, data, {
//       runValidators: true,
//     });
//     res.send("User updated successfully");
//   } catch (error) {
//     res.status(500).send("Something went wrong! " + error.message);
//   }
// });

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
