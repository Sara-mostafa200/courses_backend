const { validationResult } = require("express-validator");
// let { courses } = require("../data/courses");
const { CourseModel } = require("../models/courses.model.js");
const {
  success,
  sendError,
  sendFail,
  FAIL,
  ERROR,
} = require("../utils/httpStatusText.js");
const asyncWrapper = require("../middleware/asyncWrapper.js");
const appError = require("../utils/appError.js");

// get all courses
const allCourses = async (req, res) => {
    const {limit , page } = req.query;
    console.log({limit , page})
    const limitQuery  =  limit || 10 ; 
    const pageQuery   =  page || 1 ;
    const skip =  page > 0 ? (page - 1) * limit : 0;
               
  try {
    const courses = await CourseModel.find({} , {"__v" : false}).limit(limitQuery).skip(skip);
    
    return success({ res, data: courses });

  } catch (error) {
        sendError({ res, status: 500, error });

  }
};

// get one course
const getCourseData =asyncWrapper(
  async (req, res , next) => {
  const courseId = req.params.courseId;

  if (!courseId) sendFail({ res, status: 400, info: "id is required" });

 
    const courseDetails = await CourseModel.findById(courseId);

    if (!courseDetails) {
     const error = appError.create('course not found 💔' , 404 , ERROR)
      return next(error)
    }

    return success({ res, data: courseDetails });
  
    sendError({ res, status: 500, error });
  
}) 

// post new course
const addNewCourse = async (req, res) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return sendFail({ res, status: 404, info: errors.array()});
  }

  try {
    
     const { title, price } = req.body;

  const newCourse = new CourseModel({ title, price });
  await newCourse.save();

  res.status(201).json(newCourse);
  } catch (error) {
   return sendError({ res, status: 500, error });
    
  }
 
};

// update course
const updateCourse = async (req, res) => {
  const { title, price } = req.body;
  const courseId = req.params.courseId;

  try {
    const updatedCourse = await CourseModel.updateOne(
      { _id: courseId },
      { $set: { title, price } },
    );
    success({ res, data: updatedCourse });
  } catch (error) {
    sendError({ res, status: 400, error });
  }
};

// delete course
const deleteCourse = async (req, res) => {
  const courseId = req.params.courseId;

  try {
    const deletedCourse = await CourseModel.deleteOne({ _id: courseId });
    success({ res, data: deletedCourse });
  } catch (error) {
    sendError({ res, status: 400, error });
  }
};

module.exports = {
  updateCourse,
  deleteCourse,
  getCourseData,
  allCourses,
  addNewCourse,
};
