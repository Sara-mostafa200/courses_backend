const { default: mongoose } = require("mongoose");
var validator = require('validator');
const { userRoleEnum } = require("../utils/userRoles");

const userSchema = new mongoose.Schema({
    firstName:{
        type:String,
        required:true
    },
    lastName:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        validate:[validator.isEmail , "please enter valid email"]
    },
    password:{
        type:String,
        required: true
    },
    role:{
        type:String,
        enum:[...Object.values(userRoleEnum)],
        default:userRoleEnum.USER
    },
    avatar:{
        type:String,
        default:'uploads/11.jpg'
    }
})


 const UserModel = mongoose.model('User' , userSchema)

 module.exports = {UserModel}