const appError = require("../utils/appError");
const { sendError, ERROR } = require("../utils/httpStatusText")
var jwt = require('jsonwebtoken');


const verifyToken = async (req , res , next) =>{
 const authHeader = req.headers['authorization']

 if(!authHeader){
   const err = appError.create('token is required' , 400 , ERROR)
    return next(err)
}

 const token = authHeader.split(" ")[1];
 
 try {
    const decodedToken = await jwt.verify(token , process.env.JWT_SECRET_KEY)
    req.user = decodedToken
    next()
 } catch (error) {
    const err = appError.create('invalid token' , 400 , ERROR)
    return next(err)
 }
}


module.exports = {verifyToken}