import { Check } from "lucide-react";
import { usePreferences } from "../../stores/preferences";

export interface StepperStep {
  id: string;
  label: string;
  passed?: boolean;
}

export function RegistrationStepper({
  steps,
  currentStepIndex,
  onStepClick,
}: {
  steps: StepperStep[];
  currentStepIndex: number;
  onStepClick?: (index: number) => void;
}) {
  const { t } = usePreferences();

  return (
    <div
      className="reg-stepper-container"
      style={{ maxWidth: "680px", margin: "0 auto", width: "100%" }}
    >
      {/* Desktop & Tablet: Numbered raised circles with thin connecting line */}
      <nav
        className="reg-stepper-desktop"
        style={{ maxWidth: "680px", margin: "0 auto", width: "100%" }}
        aria-label={t("journey")}
      >
        {steps.map((step, idx) => {
          const isCurrent = idx === currentStepIndex;
          const isPassed = Boolean(step.passed || idx < currentStepIndex);
          const isClickable = Boolean(onStepClick && (isPassed || isCurrent));

          return (
            <div key={step.id} className="reg-stepper-step">
              <div className="reg-stepper-node">
                <button
                  type="button"
                  disabled={!isClickable}
                  onClick={() => isClickable && onStepClick?.(idx)}
                  className={`reg-step-circle ${isCurrent ? "current" : ""} ${isPassed ? "passed" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  {isPassed ? (
                    <Check size={16} strokeWidth={2.8} aria-hidden="true" />
                  ) : (
                    <span>{idx + 1}</span>
                  )}
                </button>
                <span
                  className={`reg-step-label ${isCurrent ? "current" : ""} ${isPassed ? "passed" : ""}`}
                >
                  {step.label}
                </span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`reg-step-line ${isPassed ? "passed" : ""}`}
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </nav>

      {/* Phone: Collapses to "Step X of Y" + slim gradient progress bar */}
      <div className="reg-stepper-mobile" aria-label={t("journey")}>
        <div className="reg-stepper-mobile-info">
          <span className="reg-stepper-mobile-step">
            {t("step")} {currentStepIndex + 1} {t("of")} {steps.length}
          </span>
          <span className="reg-stepper-mobile-name">
            {steps[currentStepIndex]?.label}
          </span>
        </div>
        <div className="reg-stepper-mobile-track" role="progressbar" aria-valuenow={currentStepIndex + 1} aria-valuemin={1} aria-valuemax={steps.length}>
          <div
            className="reg-stepper-mobile-fill"
            style={{
              width: `${Math.round(((currentStepIndex + 1) / steps.length) * 100)}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
