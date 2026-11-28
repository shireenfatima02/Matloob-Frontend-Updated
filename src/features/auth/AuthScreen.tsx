import { AccountVerification } from "./AccountVerification";
import { PasswordReset } from "./PasswordReset";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Globe2, Mail, Smartphone } from "lucide-react";
import { Button, Input, PasswordInput } from "../../components/ui/primitives";
import { PageHeading } from "../../components/common/PageHeading";
import { usePreferences } from "../../stores/preferences";
import { usePreview } from "../../development/PreviewContext";
import { usePreviewNavigation } from "../../development/usePreviewNavigation";
import { PreviewPhoneField } from "../../development/PreviewFields";
import {
  authPreviewSchema,
  signupPreviewSchema,
} from "../../schemas/auth.schema";
import type { MessageKey } from "../../i18n/messages";
export function AuthScreen() {
  const { t, locale, setLocale } = usePreferences();
  const p = usePreview();
  const nav = usePreviewNavigation();
  const screen = nav.current.id;
  const form = useForm({
    resolver: zodResolver(
      screen === "signup" ? signupPreviewSchema : authPreviewSchema,
    ),
    defaultValues: {
      email:
        (screen === "forgot-password" ? p.values.resetEmail : p.values.email) ||
        "",
      password: "",
      confirmPassword: "",
    },
  });
  if (screen === "language")
    return (
      <div className="auth-content welcome-content">
        <span className="heading-icon">
          <Globe2 size={26} />
        </span>
        <PageHeading title={t("chooseLanguage")} body={t("chooseBody")} />
        <div className="language-choices">
          {(["en", "ar"] as const).map((value) => (
            <button
              className={`language-choice ${locale === value ? "selected" : ""}`}
              key={value}
              onClick={() => setLocale(value)}
            >
              <span className="language-symbol">
                {value === "en" ? "Aa" : "أب"}
              </span>
              <strong>{t(value === "en" ? "english" : "arabic")}</strong>
              <span className="radio-circle">
                {locale === value ? "✓" : ""}
              </span>
            </button>
          ))}
        </div>
        <Button className="full-width" onClick={() => nav.go("signup")}>
          {t("continue")}
          <ArrowRight className="directional" size={18} />
        </Button>
      </div>
    );
  const signup = screen === "signup";
  if (signup && p.values.accountPhase && p.values.accountPhase !== "details")
    return <AccountVerification />;
  if (screen === "reset-password")
    return <PasswordReset key={p.values.resetEmail || "empty"} />;
  const forgot = screen === "forgot-password";
  const phone = screen === "phone-login";
  const heading: MessageKey = signup
    ? "signup"
    : forgot
      ? "forgotTitle"
      : phone
        ? "phoneLogin"
        : "login";
  const body: MessageKey = signup
    ? "signupBody"
    : forgot
      ? "forgotBody"
      : phone
        ? "phoneLoginBody"
        : "loginBody";
  function advance() {
    if (signup) {
      form.reset({
        email: p.values.email || "",
        password: "",
        confirmPassword: "",
      });
      p.set("accountPhase", "email");
    } else if (phone) nav.go("phone-otp");
    else if (forgot) {
      p.set("resetEmail", form.getValues("email").trim());
      p.notify("resetSent");
      nav.go("reset-password");
    } else nav.go("personal");
  }
  return (
    <div className="auth-content">
      <PageHeading
        title={t(heading)}
        body={t(body)}
        icon={phone ? <Smartphone size={25} /> : <Mail size={25} />}
      />
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (signup) {
            void form.handleSubmit(() => advance())();
          } else if (forgot) {
            form.setValue("email", form.getValues("email").trim());
            void form.trigger("email").then((valid) => {
              if (valid) advance();
            });
          } else advance();
        }}
        className="form-stack"
      >
        {phone ? (
          <PreviewPhoneField />
        ) : (
          <Input
            label={t("email")}
            type="email"
            dir="ltr"
            autoComplete="email"
            placeholder={t("emailPlaceholder")}
            {...form.register("email", {
              onChange: (e) =>
                p.set(
                  forgot ? "resetEmail" : "email",
                  e.target.value as string,
                ),
            })}
            error={
              form.formState.errors.email
                ? t(form.formState.errors.email.message as MessageKey)
                : undefined
            }
          />
        )}
        {!forgot && !phone && (
          <PasswordInput
            label={t("password")}
            autoComplete={signup ? "new-password" : "current-password"}
            {...form.register("password")}
            error={
              form.formState.errors.password ? t("requiredField") : undefined
            }
          />
        )}
        {signup && (
          <p className="field-hint password-guidance">{t("passwordHint")}</p>
        )}
        {!signup && !forgot && !phone && (
          <button
            type="button"
            className="text-link align-end"
            onClick={() => nav.go("forgot-password")}
          >
            {t("forgot")}
          </button>
        )}
        <Button className="full-width" type="submit">
          {t(
            signup
              ? "createAccount"
              : forgot
                ? "sendCode"
                : phone
                  ? "requestOtp"
                  : "signin",
          )}
          <ArrowRight size={17} className="directional" />
        </Button>
      </form>
      {(signup || screen === "login") && (
        <>
          <div className="divider">
            <span>{t("or")}</span>
          </div>
          <div className="social-buttons">
            <Button variant="secondary" onClick={() => p.notify("socialNote")}>
              <span className="social-letter">G</span>
              {t("google")}
            </Button>
            <Button variant="secondary" onClick={() => p.notify("socialNote")}>
              <svg
                width="17"
                height="20"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M17.1 12.4c0-2 1.6-3 1.7-3.1-1-1.5-2.6-1.7-3.2-1.7-1.4-.2-2.7.8-3.4.8-.7 0-1.8-.8-2.9-.8-1.5 0-2.9.9-3.7 2.2-1.6 2.7-.4 6.7 1.1 8.9.8 1.1 1.6 2.3 2.8 2.2 1.1 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.7-2.1.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.4-.9-2.4-3.7M14.8 6.2c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.8 1.4-.6.7-1.2 1.8-1 2.9 1 0 2.1-.6 2.8-1.3" />
              </svg>
              {t("apple")}
            </Button>
          </div>
          {!signup && (
            <Button
              variant="secondary"
              className="full-width"
              onClick={() => nav.go("phone-login")}
            >
              <Smartphone size={17} />
              {t("phoneLogin")}
            </Button>
          )}
        </>
      )}
      <p className="auth-switch">
        {t(signup ? "haveAccount" : "newHere")}{" "}
        <button
          className="text-link"
          onClick={() => {
            nav.go(signup ? "login" : "signup");
          }}
        >
          {t(signup ? "signin" : "createAccount")}
        </button>
      </p>
    </div>
  );
}
