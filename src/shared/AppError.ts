export class AppError extends Error {
    public statusCode: number;

    constructor(message: string, statusCode: number = 500) {
        super(message);
        this.statusCode = statusCode;
        Object.setPrototypeOf(this, new.target.prototype);
    }
}

export class ResourceNotFoundError extends AppError {
    constructor(message: string) {
        super(message, 404);
    }
}