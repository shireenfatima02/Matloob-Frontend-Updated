import { useEffect, useRef, useState } from "react";
import { Smartphone, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeading } from "../../components/common/PageHeading";
import { OtpInput } from "../../components/forms/OtpInput";
import { Button, Alert, Input } from "../../components/ui/primitives";
import { usePreferences } from "../../stores/preferences";
import { usePreview } from "../../development/PreviewContext";
import { usePreviewNavigation } from "../../development/usePreviewNavigation";
import { normalizeOtpDigits } from "../../utils/digits";
import { PreviewPhoneField } from "../../development/PreviewFields";
import { signupPreviewSchema } from "../../schemas/auth.schema";
import {
  ResendCode,
  useResendCooldown,
} from "../../components/forms/ResendCode";

export function VerificationPanel({
  kind,
  onContinue,
}: {
  kind: "email" | "phone" | "login";
  onContinue: () => void;
}) {
  const { t } = usePreferences();
  const p = usePreview();
  const email = kind === "email";
  const login = kind === "login";
  const verifiedKey = email ? "accountEmailVerified" : "accountPhoneVerified";
  const initialVerified = !login && p.values[verifiedKey] === "yes";
  const panel = useRef<HTMLDivElement>(null);
  const [code, setCode] = useState("");
  const cooldown = useResendCooldown(email || login);
  const [requested, setRequested] = useState(email || login || initialVerified);
  const [verified, setVerified] = useState(initialVerified);
  const [attempted, setAttempted] = useState(false);
  const [editingEmail, setEditingEmail] = useState(false);
  const [emailDraft, setEmailDraft] = useState("");
  const [emailError, setEmailError] = useState(false);
  useEffect(() => {
    if (editingEmail) {
      panel.current
        ?.querySelector<HTMLInputElement>('input[type="email"]')
        ?.focus();
    } else if (requested && !verified)
      panel.current
        ?.querySelector<HTMLInputElement>(".otp-row input")
        ?.focus({ preventScroll: true });
    else if (email && verified)
      panel.current
        ?.querySelector<HTMLButtonElement>(".email-contact-summary button")
        ?.focus({ preventScroll: true });
  }, [requested, verified, editingEmail, email]);
  function saveEmail() {
    const nextEmail = emailDraft.trim();
    if (!signupPreviewSchema.shape.email.safeParse(nextEmail).success) {
      setEmailError(true);
      return;
    }
    // Stage 1 only. Stage 2 must PATCH the email before committing this state.
    if (nextEmail !== p.values.email) {
      p.set("email", nextEmail);
      p.set("accountEmailVerified", "");
      setVerified(false);
      setCode("");
      setAttempted(false);
      cooldown.restart();
      setRequested(true);
    }
    setEditingEmail(false);
  }
  function request() {
    setRequested(true);
    setVerified(false);
    if (!login) p.set(verifiedKey, "");
    setCode("");
    setAttempted(false);
    cooldown.restart();
  }
  function verify(targetCode?: string) {
    const val = typeof targetCode === "string" ? targetCode : code;
    const normalized = normalizeOtpDigits(val);
    setAttempted(true);
    if (normalized === "123456") {
      setVerified(true);
      if (!login) p.set(verifiedKey, "yes");
      setAttempted(false);
      onContinue?.();
    }
  }
  function changePhone() {
    setRequested(false);
    setVerified(false);
    if (!login) p.set(verifiedKey, "");
    setCode("");
    setAttempted(false);
    cooldown.clear();
  }
  return (
    <div className="form-stack" ref={panel}>
      {email ? (
        editingEmail ? (
          <form
            className="email-edit-form"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              saveEmail();
            }}
          >
            <Input
              label={t("newEmail")}
              type="email"
              autoComplete="email"
              dir="ltr"
              value={emailDraft}
              onChange={(event) => {
                setEmailDraft(event.target.value);
                setEmailError(false);
              }}
              error={emailError ? t("invalidEmail") : undefined}
            />
            <div className="email-edit-actions">
              <Button type="submit">{t("updateEmail")}</Button>
              <Button variant="ghost" onClick={() => setEditingEmail(false)}>
                {t("cancel")}
              </Button>
            </div>
          </form>
        ) : (
          <div className="email-contact-summary">
            <div>
              <span>{t("email")}</span>
              <strong dir="ltr">
                {p.values.email || t("emailNotProvided")}
              </strong>
            </div>
            <button
              className="text-link"
              onClick={() => {
                setEmailDraft(p.values.email || "");
                setEmailError(false);
                setEditingEmail(true);
              }}
            >
              {t("changeSignupEmail")}
            </button>
          </div>
        )
      ) : !requested ? (
        <>
          <PreviewPhoneField hint="phoneEntryHint" />
          <Button onClick={request}>{t("sendVerification")}</Button>
        </>
      ) : (
        <div className="verified-contact">
          <span dir="ltr">{p.values.phone || t("phonePlaceholder")}</span>
          <button className="text-link" onClick={changePhone}>
            {t("changePhone")}
          </button>
        </div>
      )}
      {requested && !editingEmail && (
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
            <>
              <OtpInput
                value={code}
                onChange={(value) => {
                  setCode(value);
                  setAttempted(false);
                  if (normalizeOtpDigits(value) === "123456") {
                    verify(value);
                  }
                }}
                error={
                  attempted || p.state === "validation"
                    ? t(
                        normalizeOtpDigits(code).length === 6
                          ? "otpIncorrect"
                          : "otpLengthError",
                      )
                    : undefined
                }
              />
              <Button className="full-width" onClick={() => verify()}>
                {t("verify")}
              </Button>
            </>
          )}
          {!verified && (
            <ResendCode seconds={cooldown.seconds} onResend={request} />
          )}
        </>
      )}
      {!editingEmail && <Alert>{t("verificationDemo")}</Alert>}
      {requested && !editingEmail && (
        <Button
          className="full-width verification-continue"
          disabled={!verified}
          onClick={onContinue}
        >
          {t("continue")}
          <ArrowRight size={17} className="directional" />
        </Button>
      )}
    </div>
  );
}

export function VerificationScreen() {
  const { t } = usePreferences();
  const nav = usePreviewNavigation();
  return (
    <div className="auth-content">
      <PageHeading
        title={t("phoneOtp")}
        body={t("phoneVerifyBody")}
        icon={<Smartphone size={27} />}
      />
      <VerificationPanel kind="login" onContinue={() => nav.go("personal")} />
    </div>
  );
}
