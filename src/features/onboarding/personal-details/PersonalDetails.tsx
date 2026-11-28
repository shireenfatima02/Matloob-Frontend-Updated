import { usePreview } from "../../../development/PreviewContext";
import { PreviewUpload } from "../../../development/PreviewFields";
import { StepActions } from "../../../development/StepActions";
import { AboutYouFields } from "./AboutYouFields";
import { allowsNumericInput } from "../../../utils/numeric-input";
export function PersonalDetails() {
  const p = usePreview();
  return (
    <>
      <AboutYouFields
        values={p.values}
        set={(name, value) => {
          if (
            ["height", "weight"].includes(name) &&
            !allowsNumericInput(value, false)
          )
            return;
          p.set(name, value);
          if ((name === "disability" || name === "chronic") && value === "no")
            p.setFile(`${name}Report`, undefined);
        }}
        renderReport={(kind) => (
          <PreviewUpload
            name={`${kind}Report`}
            required
            label={kind === "disability" ? "disabilityReport" : "chronicReport"}
          />
        )}
      />
      <StepActions to="work" />
    </>
  );
}
