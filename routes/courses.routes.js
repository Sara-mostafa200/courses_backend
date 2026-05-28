const express = require("express");
const { allCourses, addNewCourse, getCourseData, updateCourse, deleteCourse } = require("../controller/courses.controller");
const { validationSchema } = require("../middleware/validation.maddleware.js");
const { verifyToken } = require("../middleware/verifyToken.js");
const { userRoleEnum } = require("../utils/userRoles.js");
const { allowTo } = require("../middleware/allowTo.js");
const router = express.Router();

router.route('/').get(allCourses).post( validationSchema() , addNewCourse)

router.route('/:courseId').get(getCourseData).patch(updateCourse).delete( verifyToken , allowTo(userRoleEnum.ADMIN , userRoleEnum.MANAGER) , deleteCourse)

module.exports = router;