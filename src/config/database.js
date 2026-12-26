const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(
    "mongodb+srv://adarshkhare40_db_user:3uNlueq4eHoBMHmE@nodejslearn.5uwx4av.mongodb.net/devTinder",
  );
};

module.exports = connectDB
