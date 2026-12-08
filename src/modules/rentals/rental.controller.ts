import type { NextFunction, Request, Response } from "express";
import { createRental, getAllRental, getRentalById, updateRental } from "./rental.service.js";
import { CreateRentalSchema } from "./rental.schema.js";
import { getParameterId } from "../../shared/getParameterId.helper.js";

export const getRentalByIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    const rentalId = await getParameterId(req, res, next);

    if (!rentalId) {
        res.status(400).json({
            message: "Invalid parameter id."
        });
    }

    const result = await getRentalById(rentalId);
    res.status(200).json({
        data: result
    });
}

export const getAllRentalHandler = async (req: Request, res: Response, next: NextFunction) => {
    const result = await getAllRental();
    res.status(200).json({
        data: result
    });
}

export const createRentalHandler = async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    CreateRentalSchema.parse(body);
    const result = await createRental(body);

    res.status(201).json({
        data: result
    });
}

export const updateRentalHandler = async (req: Request, res: Response, next: NextFunction) => {
    const rentalId = await getParameterId(req, res, next);

    if (!rentalId) {
        res.status(400).json({
            message: "Invalid parameter id."
        });
    }

    await updateRental(rentalId);
    res.status(204).json();
}