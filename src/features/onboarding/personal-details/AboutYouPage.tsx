import { OnboardingPage } from "../OnboardingPage";
import { AboutYouEditor } from "./AboutYouEditor";
export function AboutYouPage() {
  return (
    <OnboardingPage stepIndex={0}>
      <AboutYouEditor />
    </OnboardingPage>
  );
}
