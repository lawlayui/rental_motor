import { Router } from "express";
import { catchAsync } from "../../shared/middlewares/catch-async.middleware.js";
import { requiredSession } from "../../shared/middlewares/required-session.middleware.js";
import { createMotorHandler, getAllMotorHandler, getMotorByIdHandler } from "./motor.controller.js";

const router: Router = Router();

router.get("/motors", catchAsync(requiredSession(getAllMotorHandler)));
router.post("/motors", catchAsync(requiredSession(createMotorHandler)));
router.get("/motors/:id", catchAsync(requiredSession(getMotorByIdHandler)));

export default router;