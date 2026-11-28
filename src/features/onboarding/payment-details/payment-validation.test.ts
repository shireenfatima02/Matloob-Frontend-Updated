import { expect, it } from "vitest";
import { paymentFieldErrors } from "./payment-validation";
import type { Bank } from "../../../api/payment.api";
import type { DocumentType, WorkerDocument } from "../../../types/worker";
const type: DocumentType = {
  id: "type",
  code: "iban_certificate",
  name_en: "IBAN certificate",
  name_ar: null,
  allowed_mime_types: ["image/png"],
  max_size_bytes: 100,
  requires_expiry: false,
};
const blank = { name: "", holder: "", iban: "", bank: null, type, expires: "" };
it("identifies every missing payment field in one pass", () => {
  expect(Object.keys(paymentFieldErrors(blank))).toEqual([
    "bank_name",
    "account_holder_name",
    "iban",
    "iban_certificate_document_id",
  ]);
});
it("keeps unchanged masked values valid and clears corrected field errors", () => {
  const values = {
    ...blank,
    name: "Bank",
    bank: {} as Bank,
    certificate: {} as WorkerDocument,
  };
  expect(paymentFieldErrors(values)).toEqual({});
  expect(
    paymentFieldErrors({ ...values, name: "", holder: "***", iban: "SA123" }),
  ).toMatchObject({
    bank_name: "bankNameInvalid",
    account_holder_name: "holderInvalid",
  });
  expect(paymentFieldErrors({ ...values, iban: "SA123" })).toHaveProperty(
    "iban",
  );
});
it("marks a rejected certificate and required expiry on their own fields", () => {
  expect(
    paymentFieldErrors({
      ...blank,
      file: new File(["invalid"], "bad.exe"),
      type: { ...type, requires_expiry: true },
    }),
  ).toMatchObject({
    iban_certificate_document_id: "reportFileInvalid",
    expires_on: "reportExpiryRequired",
  });
});
