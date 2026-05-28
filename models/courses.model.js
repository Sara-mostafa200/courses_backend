const { default: mongoose } = require("mongoose");

const coursesSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    price:{
        type:Number,
        required:true
    }
})


 const CourseModel = mongoose.model('Course' , coursesSchema)

 module.exports = {CourseModel}