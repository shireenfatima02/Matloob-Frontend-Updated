import { UserRound, ShieldCheck } from "lucide-react";
import { Badge, Alert } from "../../components/ui/primitives";
import { usePreferences } from "../../stores/preferences";
import { usePreview } from "../../development/PreviewContext";
import { ProfileDetails } from "./ProfileDetails";
import type { MessageKey } from "../../i18n/messages";
export function MyProfile() {
  const { t, locale } = usePreferences();
  const { values } = usePreview();
  const name =
    (locale === "ar" ? values.fullNameAr : values.fullNameEn) ||
    values.fullNameEn ||
    values.fullNameAr;
  const status = (values.status || "underReview") as MessageKey;
  return (
    <>
      <header className="profile-heading">
        <div className="profile-avatar">
          <UserRound size={34} />
        </div>
        <div>
          <p className="eyebrow">{t("myProfile")}</p>
          <h1 tabIndex={-1}>
            <bdi>{name || t("profileIntro")}</bdi>
          </h1>
          <p>{t("profileBody")}</p>
        </div>
        <Badge tone={status === "approved" ? "success" : "brand"}>
          <ShieldCheck size={13} />
          {t(status)}
        </Badge>
      </header>
      {["underReview", "submitted"].includes(status) && (
        <Alert>{t("profilePending")}</Alert>
      )}
      <ProfileDetails />
    </>
  );
}
