import { z } from "zod";
// Presentation validation only. Backend password rules will be verified in Stage 2.
export const authPreviewSchema = z
  .object({
    email: z.email("invalidEmail"),
    password: z.string().min(1, "requiredField"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "mismatch",
  });

// Signup uses one password field with a visibility toggle; reset still confirms it.
export const signupPreviewSchema = z.object({
  email: z.email("invalidEmail"),
  password: z.string().min(1, "requiredField"),
  confirmPassword: z.string(),
});

export const resetPasswordPreviewSchema = z
  .object({
    password: z.string().min(1, "requiredField"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "mismatch",
  });
