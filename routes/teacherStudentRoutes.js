import { Router } from "express";

import {
   createTeacher,
   GET_ALLTEACHERS,
   GET_TEACHER,
   UPDATE_TEACHER,
   DELETE_TEACHER
} from "../controllers/teacherController.js"

import authMiddlware from "../middlewares/authMiddleware.js"
import { createStudent, DELETE_STUDENT, GET_ALLSTUDENTS, GET_STUDENT, UPDATE_STUDENT } from "../controllers/studentController.js";

const router = Router()


router.route("/teachers").get(GET_ALLTEACHERS).post(createTeacher)

router.route("/teachers/:id").get(GET_TEACHER).delete(DELETE_TEACHER).put(UPDATE_TEACHER)

router.route("/students").get(GET_ALLSTUDENTS).post(createStudent)

router.route("/students/:id").get(GET_STUDENT).delete(DELETE_STUDENT).put(UPDATE_STUDENT)

export default router