import { Router } from "express";
import StudentsController from "../controllers/students.controller";

const controller = new StudentsController()

const router = Router()

router.get("/get-students/:page", controller.get_students.bind(controller))
router.post('/insert-students', controller.insert_students.bind(controller))

export default router;