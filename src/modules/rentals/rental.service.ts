import { randomUUID } from "node:crypto";
import { prisma } from "../../shared/prisma.js";
import type { CreateRentalDto, RentalResponse } from "./rental.schema.js";
import { ResourceNotFoundError } from "../../shared/AppError.js";

function addHours(baseDate: Date | string, hours: number): Date {
  const result = new Date(baseDate);
  result.setHours(result.getHours() + hours);
  return result;
}

export const createRental = async (dto: CreateRentalDto): Promise<RentalResponse> => {
    const record = await prisma.rentals.create({
        data: {
            id: randomUUID(),
            motor_id: dto.motor_id,
            renter_id: dto.renter_id,
            start_at: dto.start_at,
            due_at: addHours(dto.start_at, 24),
            returned_at: null,
            status: "ACTIVE" as const
        }
    });

    await prisma.motors.update({
        where: {
            id: dto.motor_id,
        },
        data: {
            status: "NOT_AVAILABLE"
        }
    });

    return record;
}

export const updateRental = async (id: string) => {
    const record = await prisma.rentals.update({
        where: {
            id: id,
            status: "ACTIVE"
        },
        data:  {
            returned_at: new Date(),
            status: "RETURNED"
        }
    });

    await prisma.motors.update({
        where: {
            id: record.motor_id,
            status: "NOT_AVAILABLE"
        },
        data: {
            status: "AVAILABLE"
        }
    });
}

export const getRentalById = async (id: string): Promise<RentalResponse> => {
    const record = await prisma.rentals.findUnique({
        where: {id: id}
    });

    if (!record) {
        throw new ResourceNotFoundError("Rental with id " + id + " not found");
    }

    return record;
}

export const getAllRental = async (): Promise<RentalResponse[]> => {
    return await prisma.rentals.findMany();
}