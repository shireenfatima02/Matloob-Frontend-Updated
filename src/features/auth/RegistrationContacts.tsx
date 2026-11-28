import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { CountryCode } from "libphonenumber-js";
import { Button, Input, Alert } from "../../components/ui/primitives";
import { OtpInput } from "../../components/forms/OtpInput";
import { PhoneInput } from "../../components/forms/PhoneInput";
import { usePreferences } from "../../stores/preferences";
import {
  codeSchema,
  emailSchema,
  validPhone,
} from "../../schemas/registration.schema";
import { normalizeOtpDigits } from "../../utils/digits";
import { splitPhone } from "../../utils/phone";
import type { useRegistration } from "./useRegistration";
type Flow = ReturnType<typeof useRegistration>;
export function RegistrationContacts({
  flow,
  onComplete,
}: {
  flow: Flow;
  onComplete: () => void;
}) {
  const { t } = usePreferences();
  const email = flow.page === "email";
  const saved = flow.contacts!;
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");
  const [country, setCountry] = useState<CountryCode>("SA");
  const [code, setCode] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [invalidContact, setInvalidContact] = useState(false);
  const [localPhoneError, setLocalPhoneError] = useState(false);
  const verified = email ? saved.email_verified : saved.phone_verified;
  const disabled = flow.busy || flow.retrySeconds > 0;
  const lastSubmitted = useRef("");
  useEffect(() => {
    setCode("");
    setInvalid(false);
    lastSubmitted.current = "";
  }, [flow.codeRevision, flow.page]);
  useEffect(() => {
    setEditing(false);
    setInvalidContact(false);
  }, [saved.email, saved.phone_e164]);
  useEffect(() => {
    if (email && saved.email_verified) {
      flow.continueEmail();
    } else if (!email && saved.phone_verified) {
      if (flow.ready) {
        onComplete();
      } else if (!flow.busy) {
        void flow.finish();
      }
    }
  }, [
    email,
    saved.email_verified,
    saved.phone_verified,
    flow.ready,
    flow.busy,
    onComplete,
    flow,
  ]);
  const submitCode = (rawCode: string) => {
    if (disabled) return;
    const normalized = normalizeOtpDigits(rawCode);
    if (!codeSchema.safeParse(normalized).success) {
      setInvalid(true);
      return;
    }
    lastSubmitted.current = normalized;
    void (email
      ? flow.verifyEmail(normalized)
      : flow.verifyPhone(normalized));
  };
  const contactEditor = editing || (!email && !saved.phone_e164);
  return (
    <div className="form-stack" aria-busy={flow.busy}>
      {!email && (
        <div className="account-contact-summary">
          <CheckCircle2 size={20} />
          <div>
            <strong>{t("emailVerified")}</strong>
            <span dir="ltr">{saved.email}</span>
          </div>
        </div>
      )}
      {contactEditor ? (
        <form
          className="form-stack"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (disabled) return;
            if (email) {
              const result = emailSchema.safeParse(draft);
              if (!result.success) {
                setInvalidContact(true);
                return;
              }
              if (result.data === saved.email) {
                setEditing(false);
                return;
              }
              void flow.changeEmail(result.data);
            } else {
              try {
                const phone = validPhone(draft, country);
                if (phone === saved.phone_e164) {
                  setEditing(false);
                  return;
                }
                void flow.savePhone(phone);
              } catch {
                setLocalPhoneError(true);
              }
            }
          }}
        >
          {email ? (
            <Input
              label={t("newEmail")}
              type="email"
              autoComplete="email"
              dir="ltr"
              value={draft}
              disabled={disabled}
              onChange={(event) => {
                setDraft(event.target.value);
                setInvalidContact(false);
              }}
              error={
                invalidContact || flow.error?.fields.email
                  ? t("invalidEmail")
                  : undefined
              }
            />
          ) : (
            <PhoneInput
              label={t("phone")}
              country={country}
              value={draft}
              disabled={disabled}
              onChange={(value, nextCountry) => {
                setDraft(value);
                setCountry(nextCountry);
                setLocalPhoneError(false);
              }}
              error={
                localPhoneError || flow.error?.fields.phone_e164
                  ? t("phoneInvalid")
                  : undefined
              }
            />
          )}
          <div className="email-edit-actions">
            <Button type="submit" disabled={disabled}>
              {flow.busy
                ? t("working")
                : t(email ? "updateEmail" : "saveMobile")}
            </Button>
            {editing && (
              <Button
                variant="ghost"
                disabled={flow.busy}
                onClick={() => {
                  setEditing(false);
                  flow.clearError();
                }}
              >
                {t("cancel")}
              </Button>
            )}
          </div>
        </form>
      ) : (
        <div className="email-contact-summary">
          <div>
            <span>{t(email ? "email" : "phone")}</span>
            <strong dir="ltr">{email ? saved.email : saved.phone_e164}</strong>
          </div>
          {(email || !verified) && (
            <button
              className="text-link"
              disabled={disabled}
              onClick={() => {
                const value = email ? saved.email : saved.phone_e164 || "";
                setDraft(value);
                if (!email) setCountry(splitPhone(value, "SA").country);
                setEditing(true);
                setInvalidContact(false);
                setLocalPhoneError(false);
                flow.clearError();
              }}
            >
              {t(email ? "changeSignupEmail" : "changePhone")}
            </button>
          )}
        </div>
      )}
      {!contactEditor && (
        <>
          {verified ? (
            <div className="verification-success" role="status">
              <span>
                <CheckCircle2 size={27} />
              </span>
              <h2>{t(email ? "emailVerified" : "phoneVerified")}</h2>
              <p>{t("verificationSuccess")}</p>
            </div>
          ) : (
            <form
              className="form-stack"
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                submitCode(code);
              }}
            >
              <fieldset
                className="registration-code-controls"
                disabled={disabled}
              >
                <OtpInput
                  value={code}
                  onChange={(value) => {
                    setCode(value);
                    setInvalid(false);
                    const normalized = normalizeOtpDigits(value);
                    if (
                      normalized.length === 6 &&
                      normalized !== lastSubmitted.current &&
                      !disabled
                    ) {
                      submitCode(normalized);
                    }
                  }}
                  error={invalid ? t("otpLengthError") : undefined}
                />
                <Button
                  type="submit"
                  className="full-width"
                  disabled={disabled}
                >
                  {flow.busy ? t("working") : t("verify")}
                </Button>
              </fieldset>
            </form>
          )}
          {!verified &&
            (email ? (
              <>
                <Alert>{t("verificationDemo")}</Alert>
                <p className="resend">
                  <button
                    type="button"
                    className="text-link"
                    disabled={disabled || flow.seconds > 0}
                    onClick={() => void flow.resendEmail()}
                  >
                    {t(flow.sent ? "resend" : "requestEmailCode")}
                    {flow.seconds > 0 && (
                      <>
                        {" "}
                        · <span dir="ltr">{flow.seconds}s</span>
                      </>
                    )}
                  </button>
                </p>
              </>
            ) : (
              <>
                <Alert>{t("phoneTestingNote")}</Alert>
                <p className="resend">
                  <button type="button" className="text-link" disabled>
                    {t("resend")}
                  </button>
                </p>
                <p className="field-hint">{t("phoneResendUnavailable")}</p>
              </>
            ))}
          {!email && verified && !flow.ready && (
            <Button
              className="full-width"
              disabled={disabled}
              onClick={() => void flow.finish()}
            >
              {flow.busy ? t("working") : t("finishAccountSetup")}
            </Button>
          )}
          {verified && (
            <Button
              className="full-width verification-continue"
              disabled={disabled || !verified || (!email && !flow.ready)}
              onClick={() => (email ? flow.continueEmail() : onComplete())}
            >
              {flow.busy ? t("working") : t("continue")}
              <ArrowRight size={17} className="directional" />
            </Button>
          )}
        </>
      )}
      {flow.retrySeconds > 0 && (
        <p role="status" className="field-hint">
          {t("accountRateLimited")} <span dir="ltr">{flow.retrySeconds}s</span>
        </p>
      )}
    </div>
  );
}
