import type { NextFunction, Request, Response } from "express";
import { CreateMotorSchema } from "./motor.schema.js";
import { createMotor, getAllMotor, getMotorById } from "./motor.service.js";
import { getParameterId } from "../../shared/getParameterId.helper.js";

export const createMotorHandler = async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    CreateMotorSchema.parse(body);

    const result = await createMotor(body);

    res.status(201).json({
        data: result
    });
}

export const getMotorByIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    const motorId = await getParameterId(req, res, next);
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