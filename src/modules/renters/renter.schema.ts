import z from "zod";

export const CreateRenterSchema = z.object({
  name: z
    .string({ message: "Name required." })
    .trim()
    .min(3, { message: "Minimal character 3." })
    .max(255, { message: "Maximal character 255." }),
  email: z
    .string({ message: "Email required." })
    .trim()
    .email({ message: "Invalid email format." }),
  nik: z
    .string({ message: "NIK required." })
    .trim()
    .regex(/^\d{16}$/, { message: "NIK must be 16 digits." }),
  kk_number: z
    .string({ message: "KK number required." })
    .trim()
    .regex(/^\d{16}$/, { message: "KK number must be 16 digits." }),
  sim_number: z
    .string({ message: "SIM number required." })
    .trim()
    .regex(/^\d{12,14}$/, { message: "SIM number must be 12 to 14 digits." }),
  is_verified: z
    .boolean({ message: "Is verified must be boolean." })
    .optional()
    .default(false),
});

export type CreateRenterDto = z.infer<typeof CreateRenterSchema>;

export type RenterResponseDto = {
    id: string,
    name: string,
    email: string,
    is_verified: boolean
}

export type RenterResponseDetailDto = {
    id: string,
    name: string,
    email: string,
    nik: string,
    kk_number: string,
    sim_number: string,
    is_verified: boolean
}