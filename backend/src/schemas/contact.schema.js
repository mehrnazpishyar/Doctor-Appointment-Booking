import { z } from "zod";

export const contactSchema = z.object({
  username: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  phoneNumber: z.string().trim().max(30).optional().default(""),
  subject: z.string().trim().min(2).max(150),
  message: z.string().trim().min(10).max(5000),
}).strict();