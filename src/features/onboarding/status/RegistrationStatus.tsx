import {
  Check,
  CheckCircle2,
  Clock3,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { PageHeading } from "../../../components/common/PageHeading";
import {
  Alert,
  Badge,
  Button,
  Card,
  Select,
} from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import { usePreview } from "../../../development/PreviewContext";
import { usePreviewNavigation } from "../../../development/usePreviewNavigation";
import type { MessageKey } from "../../../i18n/messages";
const statuses = [
  "draft",
  "submitted",
  "underReview",
  "changesRequested",
  "approved",
  "suspended",
] as const;
export function RegistrationStatus() {
  const { t } = usePreferences();
  const p = usePreview();
  const nav = usePreviewNavigation();
  const confirmation = nav.current.id === "confirmation";
  const status = (p.values.status ||
    "underReview") as (typeof statuses)[number];
  const body: MessageKey =
    status === "draft"
      ? "draftBody"
      : status === "changesRequested"
        ? "changesBody"
        : status === "approved"
          ? "approvedBody"
          : status === "suspended"
            ? "suspendedBody"
            : "pendingBody";
  return confirmation ? (
    <div className="confirmation">
      <div className="success-orbit">
        <Check size={43} />
      </div>
      <Badge tone="success">{t("submitted")}</Badge>
      <h1 tabIndex={-1}>{t("confirmation")}</h1>
      <p>{t("confirmationBody")}</p>
      <Card>
        <div className="status-next">
          <ShieldCheck size={25} />
          <div>
            <h3>{t("identityReview")}</h3>
            <p>{t("waitReview")}</p>
          </div>
        </div>
      </Card>
      <Button onClick={() => nav.go("status")}>{t("viewStatus")}</Button>
      <p className="field-hint">{t("confirmationNote")}</p>
    </div>
  ) : (
    <>
      <PageHeading title={t("status")} body={t("statusBody")} />
      <div className="status-preview-control">
        <Select
          label={t("previewState")}
          value={status}
          onValueChange={(value) => p.set("status", value)}
        >
          {statuses.map((key) => (
            <option key={key} value={key}>
              {t(key)}
            </option>
          ))}
        </Select>
      </div>
      <Card className="status-card">
        <div className="status-large-icon">
          {status === "approved" ? (
            <CheckCircle2 size={32} />
          ) : (
            <Clock3 size={32} />
          )}
        </div>
        <Badge tone={status === "approved" ? "success" : "warning"}>
          {t(status)}
        </Badge>
        <h2>
          {t(
            status === "underReview" || status === "submitted"
              ? "pendingTitle"
              : status,
          )}
        </h2>
        <p>{t(body)}</p>
        <ol className="timeline">
          {(["received", "identityReview", "decision"] as const).map(
            (key, i) => (
              <li
                key={key}
                className={i === 0 || status === "approved" ? "done" : ""}
              >
                <span>
                  {i === 0 || status === "approved" ? (
                    <Check size={15} />
                  ) : (
                    i + 1
                  )}
                </span>
                <div>
                  <strong>{t(key)}</strong>
                  <small>
                    {t(
                      i === 0
                        ? "submitted"
                        : status === "approved"
                          ? "approved"
                          : "waitReview",
                    )}
                  </small>
                </div>
              </li>
            ),
          )}
        </ol>
        <Button
          variant="secondary"
          onClick={() => {
            nav.go("profile");
          }}
        >
          <FileCheck2 size={17} />
          {t("myProfile")}
        </Button>
      </Card>
      <Alert>{t("confirmationNote")}</Alert>
    </>
  );
}
