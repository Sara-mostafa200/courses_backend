const appError = require("../utils/appError")
const { ERROR } = require("../utils/httpStatusText")

 const allowTo = (...roles) => {
    return (req , res , next) => {
     if(! roles.includes(req.user.role) ){
        const error = appError.create('this role is not authorized' , 401 , ERROR)
       return  next(error)
     }

     next()

    }
 }

 module.exports={allowTo}