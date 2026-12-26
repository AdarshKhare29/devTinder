const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, minLength: 4, maxLength: 50 },
    lastName: { type: String, minLength: 4, maxLength: 50 },
    emailId: {
      type: String,
      required: true,
      minLength: 4,
      maxLength: 50,
      lowerCase: true,
      unqiue: true,
      trim: true,
    },
    age: { type: Number, required: true, min: 18 },
    password: { type: String, required: true },
    gender: {
      type: String,
      validate(value) {
        if (!["male", "female", "other"]) {
          throw new Error("Gender is not valid");
        }
      },
    },
    photoUrl: {
      type: String,
      default: "https://geographyandyou.com/images/user-profile.png",
    },
    about: {
      type: String,
      default: "This is a default about of the user!",
    },
    skills: {
      type: [String],
    },
  },
  { timestamps: true },
);

// const UserModel=

module.exports = mongoose.model("User", userSchema);
