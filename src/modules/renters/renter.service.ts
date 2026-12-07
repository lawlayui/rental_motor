import { randomUUID } from "node:crypto";
import { prisma } from "../../shared/prisma.js";
import type { CreateRenterDto, RenterResponseDetailDto, RenterResponseDto } from "./renter.schema.js";
import { ResourceNotFoundError } from "../../shared/AppError.js";

export const createRenter = async (dto: CreateRenterDto): Promise<RenterResponseDetailDto> => {
    return await prisma.renters.create({
        data: {
            id: randomUUID(),
            name: dto.name,
            email: dto.email,
            kk_number: dto.kk_number,
            nik: dto.nik,
            sim_number: dto.sim_number,
            is_verified: dto.is_verified
        }
    });
}

export const getRenterById = async (id: string): Promise<RenterResponseDetailDto> => {
    const record = await prisma.renters.findUnique({
        where: {id: id}
    });

    if (!record) {
        throw new ResourceNotFoundError("Renter with id " + id + " not found");
    }

    return record;
}

export const getAllRenter = async (): Promise<RenterResponseDto[]> => {
    return await prisma.renters.findMany();
}