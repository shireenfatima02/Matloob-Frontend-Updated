import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Check,
  Clock3,
  FileCheck2,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import {
  onboardingApi,
  type RegistrationReview,
} from "../../api/onboarding.api";
import { usePreferences } from "../../stores/preferences";
import { useApiTask } from "../../hooks/useApiTask";
import { SaveFeedback } from "../../components/forms/SaveFeedback";
import { OnboardingPage } from "../onboarding/OnboardingPage";
import {
  LiveProfileDetails,
  loadDisplayReferences,
} from "./LiveProfileDetails";
import { Alert, Badge, Button, Card } from "../../components/ui/primitives";
import { PageHeading } from "../../components/common/PageHeading";
import { progressDestination } from "../onboarding/routing";
import { apiError } from "../../api/client";
export function ProfilePage({
  view,
}: {
  view: "profile" | "status" | "confirmation";
}) {
  return (
    <OnboardingPage stepIndex={3} view={view}>
      <ProfileContent view={view} />
    </OnboardingPage>
  );
}
function ProfileContent({
  view,
}: {
  view: "profile" | "status" | "confirmation";
}) {
  const { t, locale } = usePreferences(),
    task = useApiTask(),
    navigate = useNavigate();
  const [data, setData] = useState<RegistrationReview>(),
    [refs, setRefs] = useState<
      Awaited<ReturnType<typeof loadDisplayReferences>>
    >([]);
  const reload = () =>
    void task.run(async () => {
      const review = await onboardingApi.review();
      setData(review);
      if (view === "profile") setRefs(await loadDisplayReferences(review));
    });
  useEffect(reload, [view]);
  const latestReload = useRef(reload);
  latestReload.current = reload;
  useEffect(() => {
    const focus = () => {
      if (document.visibilityState === "visible") latestReload.current();
    };
    document.addEventListener("visibilitychange", focus);
    return () => document.removeEventListener("visibilitychange", focus);
  }, [view]);
  const submitted = data?.progress.status === "submitted";
  return (
    <>
      <SaveFeedback task={task} reload={reload} />
      {data &&
        (view === "profile" ? (
          <>
            <header className="profile-heading">
              <div className="profile-avatar">
                <UserRound size={34} />
              </div>
              <div>
                <p className="eyebrow">{t("myProfile")}</p>
                <h1 tabIndex={-1}>
                  {(locale === "ar"
                    ? data.personal_details?.full_name_ar
                    : data.personal_details?.full_name_en) || t("profileIntro")}
                </h1>
                <p>{t("profileBody")}</p>
              </div>
              <Badge tone="brand">
                <ShieldCheck size={13} />
                {t(submitted ? "submitted" : "draft")}
              </Badge>
            </header>
            {submitted && <Alert>{t("profilePending")}</Alert>}
            <LiveProfileDetails
              data={data}
              references={refs}
              onError={(error) => task.setError(apiError(error))}
            />
          </>
        ) : view === "confirmation" && submitted ? (
          <div className="confirmation">
            <div className="success-orbit">
              <Check size={43} />
            </div>
            <Badge tone="success">{t("submitted")}</Badge>
            <h1>{t("confirmation")}</h1>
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
            <Button onClick={() => navigate("/status")}>
              {t("viewStatus")}
            </Button>
            <p className="field-hint">{t("liveSubmissionNote")}</p>
          </div>
        ) : (
          <>
            <PageHeading title={t("status")} body={t("statusBody")} />
            <Card className="status-card">
              <div className="status-large-icon">
                <Clock3 size={32} />
              </div>
              <Badge tone="warning">
                {t(submitted ? "submitted" : "draft")}
              </Badge>
              <h2>{t(submitted ? "pendingTitle" : "draft")}</h2>
              <p>{t(submitted ? "pendingBody" : "draftBody")}</p>
              {submitted && (
                <ol className="timeline">
                  {(["received", "identityReview", "decision"] as const).map(
                    (key, index) => (
                      <li key={key} className={index === 0 ? "done" : ""}>
                        <span>
                          {index === 0 ? <Check size={15} /> : index + 1}
                        </span>
                        <div>
                          <strong>{t(key)}</strong>
                          <small>
                            {t(index === 0 ? "submitted" : "waitReview")}
                          </small>
                        </div>
                      </li>
                    ),
                  )}
                </ol>
              )}
              <Button variant="secondary" onClick={() => navigate("/profile")}>
                <FileCheck2 size={17} />
                {t("myProfile")}
              </Button>
              {data.editable && (
                <Button
                  onClick={() => navigate(progressDestination(data.progress))}
                >
                  {t("continue")}
                </Button>
              )}
            </Card>
            {submitted && <Alert>{t("liveSubmissionNote")}</Alert>}
            <Button variant="ghost" disabled={task.busy} onClick={reload}>
              {t("refreshStatus")}
            </Button>
          </>
        ))}
    </>
  );
}
