import {
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  RotateCcw,
} from "lucide-react";
import { Button, Select } from "../components/ui/primitives";
import { usePreferences } from "../stores/preferences";
import { usePreview } from "./PreviewContext";
import {
  screens,
  visualStates,
  type ScreenId,
  type VisualState,
} from "./screens";
import { usePreviewNavigation } from "./usePreviewNavigation";
export function PreviewToolbar() {
  const { t } = usePreferences();
  const p = usePreview();
  const nav = usePreviewNavigation();
  return (
    <>
      <button
        type="button"
        className="preview-toggle"
        popoverTarget="preview-tools"
        aria-label={t("previewShort")}
        title={t("previewShort")}
      >
        <FlaskConical size={18} />
      </button>
      <aside
        id="preview-tools"
        popover="auto"
        className="preview-panel"
        aria-label={t("previewShort")}
      >
        <div className="preview-heading">
          <FlaskConical size={15} />
          <strong>{t("preview")}</strong>
          <span>{t("previewBody")}</span>
        </div>
        <div className="preview-fields">
          <Select
            label={t("previewScreen")}
            id="preview-screen"
            value={nav.current.id}
            onValueChange={(value) => {
              nav.go(value as ScreenId);
            }}
          >
            {screens.map((screen) => (
              <option key={screen.id} value={screen.id}>
                {t(screen.label)}
              </option>
            ))}
          </Select>
          {nav.current.id === "signup" && (
            <Select
              label={t("accountView")}
              id="preview-account"
              value={p.values.accountPhase || "details"}
              onValueChange={(value) => {
                p.set("accountPhase", value);
                p.set(
                  "accountEmailVerified",
                  value === "phone" || value === "ready" ? "yes" : "",
                );
                p.set("accountPhoneVerified", value === "ready" ? "yes" : "");
              }}
            >
              <option value="details">{t("accountDetailsView")}</option>
              <option value="email">{t("accountEmailView")}</option>
              <option value="phone">{t("accountPhoneView")}</option>
              <option value="ready">{t("accountReady")}</option>
            </Select>
          )}
          <Select
            label={t("previewState")}
            id="preview-state"
            value={p.state}
            onValueChange={(value) => p.setState(value as VisualState)}
          >
            {visualStates.map((state) => (
              <option key={state} value={state}>
                {t(state === "uploadError" ? "uploadErrorLabel" : state)}
              </option>
            ))}
          </Select>
          <div className="preview-navigation">
            <Button
              variant="ghost"
              aria-label={t("previewBack")}
              disabled={nav.index === 0}
              onClick={nav.back}
            >
              <ChevronLeft size={18} className="directional" />
            </Button>
            <Button
              variant="ghost"
              aria-label={t("previewNext")}
              disabled={nav.index === screens.length - 1}
              onClick={nav.next}
            >
              <ChevronRight size={18} className="directional" />
            </Button>
            <Button
              variant="ghost"
              aria-label={t("resetPreview")}
              onClick={p.reset}
            >
              <RotateCcw size={15} />
            </Button>
          </div>
        </div>
      </aside>
    </>
  );
}
