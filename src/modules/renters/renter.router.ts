import { Router } from "express";
import { catchAsync } from "../../shared/middlewares/catch-async.middleware.js";
import { requiredSession } from "../../shared/middlewares/required-session.middleware.js";
import { createRenterHandler, getAllRenterHandler, getRenterByIdHandler } from "./renter.controller.js";

const router: Router = Router();

router.post("/renters", catchAsync(requiredSession(createRenterHandler)));
router.get("/renters", catchAsync(requiredSession(getAllRenterHandler)));
router.get("/renters/:id", catchAsync(requiredSession(getRenterByIdHandler)))

export default router;