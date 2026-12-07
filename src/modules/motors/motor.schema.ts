import z from "zod";

export const CreateMotorSchema = z.object({
  plate_number: z
    .string({ message: "Plate number required." })
    .trim()
    .toUpperCase()
    .min(1, { message: "Plate number cannot be empty." })
    .regex(/^[A-Z]{1,2}\s?\d{1,4}\s?[A-Z]{1,3}$/, {
      message: "Invalid plate number format (e.g., D 1234 ABC).",
    }),
  model: z
    .string({ message: "Model required." })
    .trim()
    .min(2, { message: "Minimal character 2." })
    .max(100, { message: "Maximal character 100." }),
});

export type MotorResponse = {
    id: string,
    plate_number: string,
    model: string,
    status: string
}

export type CreateMotorDto = z.infer<typeof CreateMotorSchema>;