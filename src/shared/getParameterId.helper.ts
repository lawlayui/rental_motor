import type { NextFunction, Request, Response } from "express";

export const getParameterId = async (req: Request, res: Response, next: NextFunction) => {
    const id = (Array.isArray(req.params.id) ? req.params.id[0] : req.params.id) ?? "";

    if (!id) {
        res.status(400).json({
            message: "Parameter id required."
        });
    }
    return id;
}