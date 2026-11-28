import type { Progress } from "../../types/auth";

// One displayed page can represent several backend steps.
const pageSteps = [
  ["personal_details"],
  ["work_role", "education_documents", "languages"],
  ["payment_details"],
  ["review_submission"],
] as const;

export function completedPages(progress?: Pick<Progress, "steps">) {
  return pageSteps.map((codes) =>
    codes.every((code) =>
      progress?.steps.some(
        (step) => step.code === code && step.status === "completed",
      ),
    ),
  );
}
