import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Sun, Moon } from "lucide-react";
import { authApi } from "../../../api/auth.api";
import { ApiError, apiError, needsReconciliation } from "../../../api/client";
import {
  workPreferencesApi,
  type WorkPreference,
} from "../../../api/work-preferences.api";
import type { TaxonomyRole } from "../../../api/taxonomy.api";
import { PageHeading } from "../../../components/common/PageHeading";
import {
  Alert,
  Button,
  Card,
  Dialog,
  Input,
  RadioCards,
  Select,
} from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import { workPreferencesSchema } from "../../../schemas/work-preferences.schema";
import { allowsNumericInput } from "../../../utils/numeric-input";
import { RegistrationError } from "../../auth/RegistrationError";
import { RolePicker } from "./RolePicker";
import { useRoleSearch } from "./useRoleSearch";
import { useNavigate, useSearchParams } from "react-router-dom";
import { LiveSkillsFields } from "./LiveSkillsFields";
import {
  loadSkills,
  saveSkills,
  validateSkills,
  skillsFieldErrors,
  type SkillsErrors,
  type SkillsState,
} from "./skills.service";

export function WorkPreferencesEditor() {
  const { t, locale } = usePreferences();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [skills, setSkills] = useState<SkillsState>();
  const [validated, setValidated] = useState(false);
  const [serverErrors, setServerErrors] = useState<SkillsErrors>({});
  const skillErrors = {
    ...serverErrors,
    ...(validated && skills ? skillsFieldErrors(skills) : {}),
  };
  const [search, setSearch] = useState("");
  const results = useRoleSearch(search);
  const [selected, setSelected] = useState<TaxonomyRole | null>(null);
  const [saved, setSaved] = useState<WorkPreference | null>(null);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState<ApiError | null>(null);
  const [reconcile, setReconcile] = useState(false);
  const [reloadDialog, setReloadDialog] = useState(false);
  const [success, setSuccess] = useState(false);
  // These controls are intentionally transient. Only role/experience belong to the API contract.
  const [location, setLocation] = useState("");
  const [time, setTime] = useState("");
  const [retryAt, setRetryAt] = useState(0);
  const [now, setNow] = useState(Date.now());
  const lock = useRef(false);
  const form = useForm({
    shouldFocusError: false,
    defaultValues: { roleId: "", experience: "" },
    resolver: zodResolver(workPreferencesSchema),
  });
  const { reset } = form;
  useEffect(() => {
    let disposed = false;
    setLoading(true);
    setError(null);
    setSuccess(false);
    void Promise.all([workPreferencesApi.get(), loadSkills()])
      .then(([value, extras]) => {
        if (disposed) return;
        setSkills(extras);
        setValidated(false);
        setServerErrors({});
        setSaved(value);
        setSelected(value?.role || null);
        reset({
          roleId: value?.taxonomy_role_id || "",
          experience:
            value?.experience_years == null
              ? ""
              : String(value.experience_years),
        });
        setLoaded(true);
        setReconcile(false);
      })
      .catch((problem) => {
        if (!disposed) setError(apiError(problem));
      })
      .finally(() => {
        if (!disposed) setLoading(false);
      });
    return () => {
      disposed = true;
    };
  }, [attempt, reset]);
  useEffect(() => {
    if (!retryAt) return;
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [retryAt]);
  const cooldown = Math.max(0, Math.ceil((retryAt - now) / 1000));
  const mutation = useMutation({
    mutationFn: (values: { roleId: string; experience: string }) =>
      saved &&
      saved.taxonomy_role_id === values.roleId &&
      saved.experience_years ===
        (values.experience === "" ? null : Number(values.experience))
        ? Promise.resolve(saved)
        : workPreferencesApi.save(
            values.roleId,
            values.experience === "" ? null : Number(values.experience),
            saved?.row_version,
          ),
    retry: false,
    gcTime: 0,
  });
  const busy = loading || mutation.isPending || form.formState.isSubmitting;
  useEffect(() => {
    if (!error) return;
    document
      .querySelectorAll<HTMLDetailsElement>(".optional-section")
      .forEach((section) => {
        if (section.querySelector('[aria-invalid="true"]')) section.open = true;
      });
  }, [error]);
  const save = form.handleSubmit(
    async (values) => {
      if (lock.current || !loaded || reconcile || cooldown) return;
      if (!skills) return;
      setValidated(true);
      setServerErrors({});
      try {
        validateSkills(skills);
      } catch (problem) {
        setError(apiError(problem));
        return;
      }
      lock.current = true;
      setError(null);
      setSuccess(false);
      let committed = false;
      try {
        const value = await mutation.mutateAsync(values);
        setSaved(value);
        setSelected(value.role);
        reset({
          roleId: value.taxonomy_role_id,
          experience:
            value.experience_years == null
              ? ""
              : String(value.experience_years),
        });
        await saveSkills(skills, () => setSkills({ ...skills }));
        committed = true;
        const progress = await authApi.progress("access");
        if (
          !["work_role", "education_documents", "languages"].every((code) =>
            progress.steps.some(
              (step) => step.code === code && step.status === "completed",
            ),
          )
        )
          throw new ApiError("work_progress_pending");
        setSuccess(true);
        navigate(
          params.get("return") === "review"
            ? "/onboarding/review"
            : "/onboarding/payment",
        );
      } catch (problem) {
        const failure = apiError(problem);
        setServerErrors(
          Object.fromEntries(
            Object.keys(failure.fields)
              .filter((key) => key.includes("."))
              .map((key) => [
                key,
                failure.fields[key] === "duplicateLanguage"
                  ? "duplicateLanguage"
                  : "checkField",
              ]),
          ),
        );
        setError(committed ? new ApiError("work_progress_pending") : failure);
        if (committed || needsReconciliation(failure)) setReconcile(true);
        if (failure.status === 429) {
          setNow(Date.now());
          setRetryAt(Date.now() + Math.max(1, failure.retryAfter) * 1000);
        }
        if (failure.code === "invalid_worker_role")
          form.setError("roleId", { message: "chooseWorkRole" });
        if (failure.fields.experience_years)
          form.setError("experience", { message: "workExperienceInvalid" });
      } finally {
        lock.current = false;
        mutation.reset();
      }
    },
    () => {
      setValidated(true);
      setError(new ApiError("form_incomplete", 422));
    },
  );
  return (
    <>
      <PageHeading title={t("workSkillsTitle")} body={t("workSkillsBody")} />
      <form onSubmit={save} noValidate className="work-preferences-form">
        <RegistrationError error={error} />
        {reconcile && <Alert tone="warning">{t("workReloadNeeded")}</Alert>}
        {(reconcile || (!loaded && error)) && (
          <Button
            variant="secondary"
            disabled={busy || cooldown > 0}
            onClick={() =>
              loaded ? setReloadDialog(true) : setAttempt((value) => value + 1)
            }
          >
            {t(loaded ? "reloadWorkPreferences" : "retry")}
          </Button>
        )}
        <fieldset
          className="screen-fieldset"
          disabled={busy || !loaded || reconcile}
        >
          <RolePicker
            search={search}
            onSearch={setSearch}
            {...results}
            selected={selected}
            onSelect={(role) => {
              setSelected(role);
              setSearch("");
              form.setValue("roleId", role ? role.id : "", {
                shouldValidate: false,
                shouldDirty: true,
              });
              if (!role) {
                form.clearErrors("roleId");
              }
              setSuccess(false);
            }}
            validation={
              form.formState.errors.roleId ? t("chooseWorkRole") : undefined
            }
          />
          <Card>
            <div className="section-title">
              <h2>{t("work")}</h2>
            </div>
            <div className="form-grid">
              <Input
                label={`${t("experience")} · ${t("optional")}`}
                type="number"
                min={0}
                max={999.9}
                step="0.1"
                inputMode="decimal"
                unit={t("years")}
                value={form.watch("experience")}
                onChange={(e) => {
                  if (allowsNumericInput(e.target.value, true)) {
                    form.setValue("experience", e.target.value, {
                      shouldDirty: true,
                      shouldValidate: true,
                    });
                    setSuccess(false);
                  }
                }}
                error={
                  form.formState.errors.experience
                    ? t("workExperienceInvalid")
                    : undefined
                }
              />
              <Select
                label={t("preferredLocation")}
                value={location}
                onValueChange={setLocation}
              >
                <option value="">{t("select")}</option>
                {(["riyadh", "jeddah", "makkah"] as const).map((key) => (
                  <option value={key} key={key}>
                    {t(key)}
                  </option>
                ))}
              </Select>
            </div>
            <RadioCards
              label={t("preferredTime")}
              value={time}
              onChange={setTime}
              options={[
                {
                  value: "morning",
                  label: t("morning"),
                  icon: <Sun size={20} />,
                },
                { value: "night", label: t("night"), icon: <Moon size={20} /> },
              ]}
            />
          </Card>
          {skills && (
            <LiveSkillsFields
              draft={skills}
              errors={skillErrors}
              changed={(field) => {
                setServerErrors((old) =>
                  Object.fromEntries(
                    Object.entries(old).filter(([key]) =>
                      field
                        ? key !== field
                        : [
                            ...skills.educations,
                            ...skills.languages,
                            ...skills.credentials,
                          ].some((row) => key.startsWith(`${row.key}.`)),
                    ),
                  ),
                );
                setSkills({ ...skills });
                setSuccess(false);
              }}
            />
          )}
        </fieldset>
        {busy && <p role="status">{t("working")}</p>}
        {success && <Alert tone="success">{t("workPreferencesSaved")}</Alert>}
        <div className="step-actions">
          <Button
            type="button"
            variant="ghost"
            disabled={busy}
            onClick={() =>
              navigate(
                params.get("return") === "review"
                  ? "/onboarding/review"
                  : "/onboarding/personal",
              )
            }
          >
            {t("back")}
          </Button>
          <Button
            type="submit"
            disabled={busy || !loaded || reconcile || cooldown > 0}
          >
            {cooldown
              ? `${t("retry")} (${cooldown}${locale === "ar" ? "ث" : "s"})`
              : t("next")}
          </Button>
        </div>
      </form>
      <Dialog
        open={reloadDialog}
        onClose={() => setReloadDialog(false)}
        title={t("reloadWorkPreferences")}
      >
        <p>{t("workReloadWarning")}</p>
        <Button
          onClick={() => {
            setReloadDialog(false);
            setAttempt((value) => value + 1);
          }}
        >
          {t("reloadWorkPreferences")}
        </Button>
        <Button variant="secondary" onClick={() => setReloadDialog(false)}>
          {t("cancel")}
        </Button>
      </Dialog>
    </>
  );
}
