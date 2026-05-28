const asyncWrapper = require("../middleware/asyncWrapper");
const { UserModel } = require("../models/users.model");
const appError = require("../utils/appError");
const { success, ERROR } = require("../utils/httpStatusText");
const  generateJwt = require("../utils/generateJwt");
const bcrypt = require('bcrypt')

const getAllUsers = asyncWrapper( async (req , res , next) =>{
 
     const {limit , page } = req.query;
     const limitQuery  =  limit || 10 ; 
     const pageQuery   =  page || 1 ;
     const skip =  page > 0 ? (page - 1) * limit : 0;
                
   try {
     const users = await UserModel.find({} , {"__v" : false , "password" : false}).limit(limitQuery).skip(skip);
     
     return success({ res, data: users });
 
   } catch (error) {
         sendError({ res, status: 500, error });
 
   }

}) 

const register = asyncWrapper( async (req , res , next) =>{
    const {lastName , firstName , email , password , role } = req.body
    const avatar = req.file.filename
   
   const oldUser = await UserModel.findOne({email});
   if(oldUser){
      const error = appError.create('user already exists ' , 400 , ERROR)
      return next(error)
   } 

   const hashedPassword = await bcrypt.hash(password , 10)

   const newUser =  new UserModel({
        firstName,
        lastName,
        email,
        role,
        avatar,
        password:hashedPassword,
    })

    const token = await generateJwt({email:newUser.email , id:newUser._id })
    newUser.token = token
    await newUser.save()

     const {firstName:newFirstName , lastName:newLastName , email:newEmail , _id , avatar:nAvatar} = newUser

    return success({ res, status:201 ,data: {newFirstName , newLastName , newEmail , _id , token , nAvatar} });

}) 

const login =asyncWrapper(async (req , res , next) =>{
   const {email , password} =req.body

   if(!email && !password){
    const error = appError.create('email or password are required' , 400 , ERROR )
    return next(error)   
}

const user = await UserModel.findOne({email})

   if(!user){
    const error = appError.create('user not found' , 404 , ERROR )
    return next(error)   
}

const matchedPassword = await bcrypt.compare(password , user?.password)

if(matchedPassword){
    const token = await generateJwt({email:user.email , id:user._id , role:user.role });
    return success({ res, status:200 ,data:{token , role:user.role}});

}else{
     const error = appError.create('email or password are required' , 400 , ERROR )
    return next(error) 
}

}) 


module.exports = {
    getAllUsers,register , login , getAllUsers
}