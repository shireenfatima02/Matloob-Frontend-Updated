import { request } from "./client";
import {
  accessSchema,
  contactsSchema,
  currentUserSchema,
  dispatchSchema,
  progressSchema,
  registrationSchema,
  verificationSchema,
} from "../types/auth";
import type { Locale } from "../i18n/messages";

export const authApi = {
  register: (data: {
    email: string;
    password: string;
    preferred_locale: Locale;
  }) =>
    request(
      { method: "POST", url: "/auth/register", data },
      registrationSchema,
      "public",
    ),
  requestEmail: () =>
    request(
      { method: "POST", url: "/auth/otp/email/request", data: {} },
      dispatchSchema,
      "registration",
    ),
  verifyEmail: (code: string) =>
    request(
      { method: "POST", url: "/auth/otp/email/verify", data: { code } },
      verificationSchema,
      "registration",
    ),
  savePhone: (phone_e164: string) =>
    request(
      {
        method: "POST",
        url: "/auth/registration/contacts",
        data: { phone_e164 },
      },
      contactsSchema,
      "registration",
    ),
  changeEmail: (email: string) =>
    request(
      { method: "PATCH", url: "/auth/registration/contacts", data: { email } },
      contactsSchema,
      "registration",
    ),
  changePhone: (phone_e164: string) =>
    request(
      {
        method: "PATCH",
        url: "/auth/registration/contacts",
        data: { phone_e164 },
      },
      contactsSchema,
      "registration",
    ),
  verifyPhone: (code: string) =>
    request(
      { method: "POST", url: "/auth/otp/phone/verify", data: { code } },
      verificationSchema,
      "registration",
    ),
  exchange: () =>
    request(
      { method: "POST", url: "/auth/registration/exchange" },
      accessSchema,
      "registration",
    ),
  me: () => request({ url: "/auth/me" }, currentUserSchema, "access"),
  progress: (kind: "registration" | "access") =>
    request({ url: "/onboarding/me" }, progressSchema, kind),
};
