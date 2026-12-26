const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    firstName:String,
    lastName:String,
    age:Number,
    emailId:String,
    password:String,
    gender:String
})

// const UserModel= 

module.exports = mongoose.model('User',userSchema)