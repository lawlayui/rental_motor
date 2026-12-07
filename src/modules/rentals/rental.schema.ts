import { z } from "zod";

export const CreateRentalSchema = z.object({
  motor_id: z
   .string()
   .trim()
   .min(1, "Motor id required."),
  renter_id: z
   .string()
   .trim()
   .min(1, "Renter id required."),
  start_at: z
  .coerce
  .date({ message: "Start at must be a valid date." }),
});

export type CreateRentalDto = z.infer<typeof CreateRentalSchema>;

export type RentalResponse = {
  motor_id: string;
  renter_id: string;
  start_at: Date;
  due_at: Date;
  returned_at: Date | null;
  status: "RETURNED" | "ACTIVE";
};