import { z } from "zod";
import type { MessageKey } from "../i18n/messages";
export const aboutDefaults = {
  fullNameEn: "",
  fullNameAr: "",
  gender: "",
  birth: "",
  height: "",
  weight: "",
  nationality: "",
  residence: "",
  region: "",
  city: "",
  identityType: "nationalId",
  idNumber: "",
  disability: "",
  chronic: "",
};
export type AboutValues = typeof aboutDefaults;
export function aboutSchema(
  t: (key: MessageKey) => string,
  identityRequired: boolean,
) {
  const required = z.string().trim().min(1, t("requiredField"));
  const id = z.uuid(t("requiredField"));
  const quantity = (min: number, max: number, message: MessageKey) =>
    z
      .string()
      .refine(
        (value) =>
          /^\d+(\.\d{1,2})?$/.test(value) &&
          Number(value) >= min &&
          Number(value) <= max,
        t(message),
      );
  return z
    .object({
      fullNameEn: required,
      fullNameAr: required,
      gender: z
        .string()
        .refine(
          (value) => ["male", "female"].includes(value),
          t("requiredField"),
        ),
      birth: z.iso
        .date(t("validBirthDate"))
        .refine(
          (date) => date <= new Date().toISOString().slice(0, 10),
          t("validBirthDate"),
        ),
      height: quantity(50, 250, "heightRange"),
      weight: quantity(20, 300, "weightRange"),
      nationality: id,
      residence: id,
      region: id,
      city: id,
      identityType: z
        .string()
        .refine(
          (value) => ["nationalId", "iqama", "passport"].includes(value),
          t("requiredField"),
        ),
      idNumber: z.string(),
      disability: z
        .string()
        .refine((value) => ["yes", "no"].includes(value), t("requiredField")),
      chronic: z
        .string()
        .refine((value) => ["yes", "no"].includes(value), t("requiredField")),
    })
    .superRefine((value, ctx) => {
      if (!identityRequired) return;
      const number = value.idNumber.toUpperCase().replace(/[ -]/g, "");
      const valid =
        value.idNumber.length <= 50 &&
        (value.identityType === "passport"
          ? /^[A-Z0-9]{4,20}$/.test(number)
          : /^\d{10}$/.test(number));
      if (!valid)
        ctx.addIssue({
          code: "custom",
          path: ["idNumber"],
          message: t(
            value.identityType === "passport"
              ? "passportFormat"
              : "identityFormat",
          ),
        });
    });
}
