import { randomUUID } from "node:crypto";
import { prisma } from "../../shared/prisma.js";
import type { CreateMotorDto, MotorResponse } from "./motor.schema.js";
import { ResourceNotFoundError } from "../../shared/AppError.js";

export const createMotor = async (dto: CreateMotorDto): Promise<MotorResponse> => {
    return await prisma.motors.create({
        data: {
            id: randomUUID(),
            plate_number: dto.plate_number,
            model: dto.model,
            status: "AVAILABLE",
        }
    })    
}

export const getMotorById = async (id: string): Promise<MotorResponse> => {
    const record = await prisma.motors.findUnique({
        where: {id: id}
    });
    
    if (!record) {
        throw new ResourceNotFoundError("Motor with id " + id + " not found");
    }

    return record;
}

export const getAllMotor = async (): Promise<MotorResponse[]> => {
    return await prisma.motors.findMany();
}