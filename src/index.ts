import express, { type NextFunction, type Request, type Response } from "express";
import motor_router from "./modules/motors/motor.router.js";
import renter_router from "./modules/renters/renter.router.js";
import rental_router from "./modules/rentals/rental.router.js";
import { AppError } from "./shared/AppError.js";
import z from "zod";
import { Prisma } from "@prisma/client";

const app = express();

app.use(express.json());

app.use("/api", motor_router);
app.use("/api", renter_router);
app.use("/api", rental_router);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  if (err instanceof z.ZodError) {
    return res.status(400).json({
      message: "Data validation failed.",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      })),
    });
  }

  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON format.",
      errors: [{ message: err.message }],
    });
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      const target =
        (err.meta?.target as string[] | undefined)?.join(", ") ?? "field";
      return res.status(409).json({
        message: `Duplicate value on ${target}.`,
        errors: [{ field: target, message: "Unique constraint failed." }],
      });
    }

    if (err.code === "P2025") {
      return res.status(404).json({
        message: "Requested record not found.",
      });
    }

    if (err.code === "P2003") {
      return res.status(400).json({
        message: "Invalid relation reference.",
      });
    }

    return res.status(400).json({
      message: `Database request error (${err.code}).`,
    });
  }

  if (err instanceof Prisma.PrismaClientValidationError) {
    return res.status(400).json({
      message: "Invalid query data format.",
    });
  }

  console.error("Internal Server Error");
  console.error(err.stack);
  return res.status(500).json({
    message: "Internal server error.",
  });
});

app.listen(3000, () => {
    console.log("http://localhost:3000/api");
});