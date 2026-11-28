import { useEffect, useRef } from "react";
import { ArrowRight, CheckCircle2, MailCheck } from "lucide-react";
import { usePreview } from "../../development/PreviewContext";
import { usePreviewNavigation } from "../../development/usePreviewNavigation";
import { usePreferences } from "../../stores/preferences";
import { PageHeading } from "../../components/common/PageHeading";
import { Button } from "../../components/ui/primitives";
import { VerificationPanel } from "../verification/VerificationScreen";

export function AccountVerification() {
  const p = usePreview();
  const { t } = usePreferences();
  const nav = usePreviewNavigation();
  const phase = p.values.accountPhase || "email";
  const phone = phase === "phone";
  const ready = phase === "ready";
  const content = useRef<HTMLDivElement>(null);
  useEffect(() => {
    content.current
      ?.querySelector<HTMLElement>("h1")
      ?.focus({ preventScroll: true });
  }, [phase]);
  return (
    <div className="auth-content account-inline" ref={content}>
      <PageHeading
        title={t(
          ready ? "accountReady" : phone ? "phoneInlineTitle" : "emailVerify",
        )}
        body={t(
          ready
            ? "accountReadyBody"
            : phone
              ? "phoneInlineBody"
              : "emailInlineBody",
        )}
        icon={<MailCheck size={27} />}
      />
      {(phone || ready) && (
        <div className="account-contact-summary">
          <CheckCircle2 size={20} />
          <div>
            <strong>{t("emailVerified")}</strong>
            <span dir="ltr">{p.values.email || t("emailPlaceholder")}</span>
          </div>
        </div>
      )}
      {ready ? (
        <>
          <div className="account-contact-summary">
            <CheckCircle2 size={20} />
            <div>
              <strong>{t("phoneVerified")}</strong>
              <span dir="ltr">{p.values.phone || t("phonePlaceholder")}</span>
            </div>
          </div>
          <Button className="full-width" onClick={() => nav.go("personal")}>
            {t("startProfile")}
            <ArrowRight size={17} className="directional" />
          </Button>
        </>
      ) : (
        <>
          <VerificationPanel
            key={phase}
            kind={phone ? "phone" : "email"}
            onContinue={() => {
              if (phone) {
                p.set("accountPhase", "ready");
                nav.go("personal");
              } else p.set("accountPhase", "phone");
            }}
          />
        </>
      )}
    </div>
  );
}
