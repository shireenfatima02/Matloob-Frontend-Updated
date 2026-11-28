import { z } from "zod";
export const workPreferencesSchema = z.object({
  roleId: z.uuid("chooseWorkRole"),
  experience: z
    .string()
    .refine(
      (value) =>
        value === "" || (/^\d+(\.\d)?$/.test(value) && Number(value) <= 999.9),
      "workExperienceInvalid",
    ),
});
