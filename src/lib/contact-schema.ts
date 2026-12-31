import { z } from "zod";

/** Shared by the form and the server action. Messages are keys into the dictionary. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "nameRequired").max(100, "tooLong"),
  email: z.email("emailInvalid").max(200, "tooLong"),
  // One line only: this ends up in an email header.
  subject: z.string().trim().min(1, "subjectRequired").max(150, "tooLong").transform((value) => value.replace(/\s+/g, " ")),
  message: z.string().trim().min(10, "messageShort").max(5000, "tooLong"),
  /** Hidden from people. Bots tend to fill it in. */
  website: z.string().max(200).optional(),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type ContactResult = "sent" | "unconfigured" | "failed";
