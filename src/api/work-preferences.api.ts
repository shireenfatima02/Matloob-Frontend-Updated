import { z } from "zod";
import { ApiError, request } from "./client";
import { roleSchema } from "./taxonomy.api";
export const workPreferenceSchema = z.object({
  id: z.uuid(),
  taxonomy_role_id: z.uuid(),
  role: roleSchema,
  preference_rank: z.literal(1),
  experience_years: z
    .union([z.number(), z.string().regex(/^\d+(\.\d+)?$/)])
    .transform(Number)
    .nullable(),
  row_version: z.number().int().positive(),
});
export type WorkPreference = z.infer<typeof workPreferenceSchema>;
export const workPreferencesApi = {
  get: async () => {
    try {
      return await request(
        { url: "/workers/me/role-preferences" },
        workPreferenceSchema,
        "access",
      );
    } catch (error) {
      if (
        error instanceof ApiError &&
        error.status === 404 &&
        error.code === "role_preference_not_found"
      )
        return null;
      throw error;
    }
  },
  save: (roleId: string, experience: number | null, rowVersion?: number) =>
    request(
      {
        method: rowVersion ? "PATCH" : "POST",
        url: "/workers/me/role-preferences",
        data: {
          taxonomy_role_id: roleId,
          experience_years: experience,
          ...(rowVersion ? { row_version: rowVersion } : {}),
        },
      },
      workPreferenceSchema,
      "access",
    ),
};
