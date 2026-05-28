require('dotenv').config()
const cors = require('cors')
const express =  require('express');
const {courses} = require('./data/courses.js')
const coursesRouter = require('./routes/courses.routes.js')
const userRouter = require('./routes/users.routes.js')
const { body, validationResult } = require('express-validator');
const { updateCourse, deleteCourse, getCourseData, allCourses, addNewCourse } = require('./controller/courses.controller.js');
const { main } = require('./Database/connect.database.js');
const { FAIL, sendError, ERROR } = require('./utils/httpStatusText.js');
const app = express();
app.use(cors())

main();

// middleware body
app.use(express.json())

app.use('/api/courses' ,  coursesRouter)
app.use('/api/users' ,  userRouter)

app.use( (req , res , next)=>{
  return   sendError({res , status:404 , error:'404 not found page'})
})

app.use((err , req , res , next)=>{
  res.status(err.statusCode || 500).json({status:err.statusText || ERROR , message:err.message || 'server error'})
})

app.listen(process.env.PORT , ()=>{
    console.log('server run on port 5002')
})