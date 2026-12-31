const express = require("express");
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const app = express();
const profileRouter = require("./routes/profile");
const authRouter = require("./routes/auth");
const connectionRequest = require("./routes/request");
const userRouter = require("./routes/user");
const cors = require('cors')

app.use(cors({
  origin:'http://localhost:5173',
  credentials:true
}))
app.use(express.json());
app.use(cookieParser());

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", connectionRequest);
app.use("/", userRouter);
connectDB()
  .then(() => {
    console.log("DB connected successfully");
    app.listen("3000", () => {
      console.log("Server is running on port 3000...");
    });
  })
  .catch((err) => console.log("DB cannot connected"));
