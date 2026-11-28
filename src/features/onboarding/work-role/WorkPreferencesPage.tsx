import { OnboardingPage } from "../OnboardingPage";
import { WorkPreferencesEditor } from "./WorkPreferencesEditor";
export function WorkPreferencesPage() {
  return (
    <OnboardingPage stepIndex={1}>
      <WorkPreferencesEditor />
    </OnboardingPage>
  );
}
