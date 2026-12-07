import { Router } from "express";
import { catchAsync } from "../../shared/middlewares/catch-async.middleware.js";
import { requiredSession } from "../../shared/middlewares/required-session.middleware.js";
import { createRentalHandler, getAllRentalHandler, getRentalByIdHandler, updateRentalHandler } from "./rental.controller.js";

const router: Router = Router()

router.post("/rentals", catchAsync(requiredSession(createRentalHandler)));
router.get("/rentals", catchAsync(requiredSession(getAllRentalHandler)));
router.get("/rentals/:id", catchAsync(requiredSession(getRentalByIdHandler)));
router.patch("/rentals/:id/return", catchAsync(requiredSession(updateRentalHandler)));

export default router;