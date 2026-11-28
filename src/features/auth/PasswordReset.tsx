import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, LockKeyhole } from "lucide-react";
import { PageHeading } from "../../components/common/PageHeading";
import { OtpInput } from "../../components/forms/OtpInput";
import {
  ResendCode,
  useResendCooldown,
} from "../../components/forms/ResendCode";
import { Alert, Button, PasswordInput } from "../../components/ui/primitives";
import { usePreview } from "../../development/PreviewContext";
import { usePreviewNavigation } from "../../development/usePreviewNavigation";
import { usePreferences } from "../../stores/preferences";
import { resetPasswordPreviewSchema } from "../../schemas/auth.schema";
import { normalizeOtpDigits } from "../../utils/digits";

export function PasswordReset() {
  const { t } = usePreferences();
  const p = usePreview();
  const nav = usePreviewNavigation();
  const email = p.values.resetEmail || "";
  const [code, setCode] = useState("");
  const [attempted, setAttempted] = useState(false);
  const [verified, setVerified] = useState(false);
  const cooldown = useResendCooldown(!!email);
  const content = useRef<HTMLDivElement>(null);
  const form = useForm({
    resolver: zodResolver(resetPasswordPreviewSchema),
    defaultValues: { password: "", confirmPassword: "" },
  });
  useEffect(() => {
    if (verified)
      content.current
        ?.querySelector<HTMLInputElement>('input[autocomplete="new-password"]')
        ?.focus();
  }, [verified]);
  function verifyCode() {
    setAttempted(true);
    if (email && normalizeOtpDigits(code) === "123456") {
      setVerified(true);
      setAttempted(false);
    }
  }
  return (
    <div className="auth-content" ref={content}>
      <PageHeading
        title={t("reset")}
        body={t(verified ? "resetChooseBody" : "resetBody")}
        icon={<LockKeyhole size={25} />}
      />
      {!email ? (
        <div className="form-stack">
          <Alert>{t("resetStartFirst")}</Alert>
          <Button onClick={() => nav.go("forgot-password")}>
            {t("sendCode")}
          </Button>
        </div>
      ) : (
        <>
          <div className="email-contact-summary reset-email-summary">
            <div>
              <span>{t("email")}</span>
              <strong dir="ltr">{email}</strong>
            </div>
          </div>
          {!verified ? (
            <form
              className="form-stack"
              noValidate
              onSubmit={(event) => {
                event.preventDefault();
                verifyCode();
              }}
            >
              <OtpInput
                value={code}
                onChange={(value) => {
                  setCode(value);
                  setAttempted(false);
                }}
                error={
                  attempted
                    ? t(
                        normalizeOtpDigits(code).length === 6
                          ? "otpIncorrect"
                          : "otpLengthError",
                      )
                    : undefined
                }
              />
              <Button type="submit" className="full-width">
                {t("verify")}
              </Button>
              <ResendCode
                seconds={cooldown.seconds}
                onResend={() => {
                  cooldown.restart();
                  setCode("");
                  setAttempted(false);
                }}
              />
              <Alert>{t("verificationDemo")}</Alert>
            </form>
          ) : (
            <>
              <div className="reset-code-success" role="status">
                <CheckCircle2 size={19} />
                <span>{t("resetCodeVerified")}</span>
              </div>
              <form
                className="form-stack"
                noValidate
                onSubmit={form.handleSubmit(() => {
                  if (!verified || !email) return;
                  form.reset();
                  setCode("");
                  p.set("resetEmail", "");
                  p.notify("resetDone");
                  nav.go("login");
                })}
              >
                <PasswordInput
                  label={t("newPassword")}
                  autoComplete="new-password"
                  {...form.register("password")}
                  error={
                    form.formState.errors.password
                      ? t("requiredField")
                      : undefined
                  }
                />
                <p className="field-hint password-guidance">
                  {t("passwordHint")}
                </p>
                <PasswordInput
                  label={t("confirmPassword")}
                  autoComplete="new-password"
                  {...form.register("confirmPassword")}
                  error={
                    form.formState.errors.confirmPassword
                      ? t("mismatch")
                      : undefined
                  }
                />
                <Button type="submit" className="full-width">
                  {t("resetButton")}
                </Button>
              </form>
            </>
          )}
        </>
      )}
      <p className="auth-switch">
        <button className="text-link" onClick={() => nav.go("login")}>
          {t("signin")}
        </button>
      </p>
    </div>
  );
}
