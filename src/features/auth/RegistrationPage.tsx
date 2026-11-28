import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CheckCircle2, Mail, MailCheck } from "lucide-react";
import { usePreferences } from "../../stores/preferences";
import { PageHeading } from "../../components/common/PageHeading";
import { Alert, Button, Dialog } from "../../components/ui/primitives";
import { RegistrationForm } from "./RegistrationForm";
import { RegistrationContacts } from "./RegistrationContacts";
import { RegistrationError } from "./RegistrationError";
import { useRegistration } from "./useRegistration";
export function RegistrationPage() {
  const flow = useRegistration();
  const navigate = useNavigate();
  const openSignIn = () => navigate("/login");
  const { t } = usePreferences();
  const [unavailable, setUnavailable] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const phase = flow.expired
    ? "expired"
    : flow.ready
      ? "ready"
      : !flow.contacts
        ? "details"
        : flow.page;
  useEffect(() => {
    content.current
      ?.querySelector<HTMLElement>("h1")
      ?.focus({ preventScroll: true });
    content.current?.closest(".main-column")?.scrollTo({ top: 0 });
  }, [phase, flow.initializing]);
  useEffect(() => {
    if (flow.ready && !flow.initializing) {
      navigate("/start", { replace: true });
    }
  }, [flow.ready, flow.initializing, navigate]);
  if (flow.initializing)
    return (
      <div className="auth-content" aria-busy="true" role="status">
        {t("working")}
      </div>
    );
  return (
    <div className="auth-content account-inline" ref={content}>
      <PageHeading
        title={t(
          phase === "details"
            ? "signup"
            : phase === "phone"
              ? "phoneInlineTitle"
              : phase === "ready"
                ? "accountReady"
                : phase === "expired"
                  ? "expired"
                  : "emailVerify",
        )}
        body={t(
          phase === "details"
            ? "signupBody"
            : phase === "phone"
              ? "phoneInlineBody"
              : phase === "ready"
                ? "accountHandoff"
                : phase === "expired"
                  ? "accountSessionExpired"
                  : "emailInlineBody",
        )}
        icon={
          phase === "details" ? <Mail size={25} /> : <MailCheck size={27} />
        }
      />
      <RegistrationError error={flow.error} />
      {flow.expired ? (
        <Button onClick={openSignIn}>{t("signin")}</Button>
      ) : flow.uncertain || (flow.hasSession && !flow.contacts) ? (
        <div className="form-stack">
          <Alert>{t("contactSaveUncertain")}</Alert>
          <Button
            disabled={flow.busy || flow.retrySeconds > 0}
            onClick={() => void flow.reload()}
          >
            {t("reloadAccount")}
          </Button>
        </div>
      ) : flow.ready ? (
        <div className="form-stack">
          <div className="verification-success" role="status">
            <span>
              <CheckCircle2 size={27} />
            </span>
            <h2>{t("accountVerificationComplete")}</h2>
            <p>{t("accountProfileNext")}</p>
          </div>
          <Button onClick={() => navigate("/start")}>
            {t("startProfile")}
          </Button>
        </div>
      ) : flow.contacts ? (
        <RegistrationContacts
          key={flow.page}
          flow={flow}
          onComplete={() => {
            navigate("/start", { replace: true });
          }}
        />
      ) : (
        <>
          <RegistrationForm
            busy={flow.busy}
            retrySeconds={flow.retrySeconds}
            error={flow.error}
            onCreate={flow.create}
          />
          <div className="divider">
            <span>{t("or")}</span>
          </div>
          <div className="social-buttons">
            <Button
              variant="secondary"
              disabled={flow.busy}
              onClick={() => setUnavailable(true)}
            >
              G&nbsp; {t("google")}
            </Button>
            <Button
              variant="secondary"
              disabled={flow.busy}
              onClick={() => setUnavailable(true)}
            >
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
          <p className="auth-switch">
            {t("haveAccount")}{" "}
            <button
              className="text-link"
              disabled={flow.busy}
              onClick={openSignIn}
            >
              {t("signin")}
            </button>
          </p>
        </>
      )}
      <Dialog
        open={unavailable}
        onClose={() => setUnavailable(false)}
        title={t("app")}
      >
        <Alert>{t("featureNotAvailable")}</Alert>
        <Button onClick={() => setUnavailable(false)}>{t("close")}</Button>
      </Dialog>
    </div>
  );
}
