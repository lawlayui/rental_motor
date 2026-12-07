import type { NextFunction, Request, RequestHandler, Response } from "express";

export const requiredSession = (handler: RequestHandler): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        // const session = req.session as any;
        return handler(req, res, next);
    }
}