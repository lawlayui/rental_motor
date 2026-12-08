import type { NextFunction, Request, Response } from "express";
import { createRenter, getAllRenter, getRenterById } from "./renter.service.js";
import { CreateRenterSchema } from "./renter.schema.js";
import { getParameterId } from "../../shared/getParameterId.helper.js";

export const getRenterByIdHandler = async (req: Request, res: Response, next: NextFunction) => {
    const renterId = await getParameterId(req, res, next);

    if (!renterId) {
        return res.status(400).json({
            message: "Invalid parameter id"
        });
    }

    const result = await getRenterById(renterId);

    res.status(200).json({
        data: result
    });
}

export const getAllRenterHandler = async (req: Request, res: Response, next: NextFunction) => {
    const result = await getAllRenter();

    res.status(200).json({
        data: result
    });
}

export const createRenterHandler = async (req: Request, res: Response, next: NextFunction) => {
    const body = req.body;
    CreateRenterSchema.parse(body);

    const result = await createRenter(body);

    res.status(201).json({
        data: result
    });
}