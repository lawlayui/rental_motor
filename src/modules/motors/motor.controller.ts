import type { NextFunction, Request, Response } from "express";
import { CreateMotorSchema } from "./motor.schema.js";
import { createMotor, getAllMotor, getMotorById } from "./motor.service.js";

export const createMotorHandler = async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    CreateMotorSchema.parse(body);

    const result = await createMotor(body);

    res.status(201).json({
        data: result
    });
}

export const getMotorByIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    const motorId = (Array.isArray(req.params.id)) ? req.params.id[0] : req.params.id ?? "";

    if (!motorId) {
        return res.status(400).json({
            message: "Invalid id parameter."
        });
    }

    const result = await getMotorById(motorId);

    res.status(200).json({
        data: result
    });
}

export const getAllMotorHandler = async (req: Request, res: Response, next: NextFunction) => {
    const result = await getAllMotor();

    res.status(200).json({
        data: result
    });
}