import { PublicShell } from "../../layouts/PublicShell";
import { JobsPage } from "../jobs/JobsPage";

/**
 * Language Selection Page
 *
 * Renders the Job Openings page in the background with a blur effect,
 * and presents the Language Selection modal pop-up screen in front.
 */
export function LanguageSelection() {
  return (
    <PublicShell>
      <JobsPage initialLanguageModalOpen={true} />
    </PublicShell>
  );
}

export { LanguageSelectionDialog } from "./LanguageSelectionDialog";
export type { LanguageSelectionDialogProps } from "./LanguageSelectionDialog";
