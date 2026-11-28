import { selectedFileExample } from "./fixtures";
import { useState } from "react";
import { Inbox, Check, ArrowRight } from "lucide-react";
import { PageHeading } from "../components/common/PageHeading";
import {
  Alert,
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  EmptyState,
  Input,
  RadioCards,
  Select,
  Skeleton,
} from "../components/ui/primitives";
import { usePreferences } from "../stores/preferences";
import { FileUpload } from "../components/forms/FileUpload";
import { OtpInput } from "../components/forms/OtpInput";
import { usePreview } from "./PreviewContext";
export function StateGallery() {
  const { t } = usePreferences();
  const p = usePreview();
  const [dialog, setDialog] = useState(false);
  const [code, setCode] = useState("");
  const [file, setFile] = useState<File>();
  const [choice, setChoice] = useState("no");
  return (
    <>
      <PageHeading title={t("states")} body={t("statesBody")} />
      <Card>
        <h2>{t("defaultState")}</h2>
        <div className="form-grid">
          <Input label={t("email")} placeholder={t("emailPlaceholder")} />
          <Input
            label={t("email")}
            error={t("invalidEmail")}
            defaultValue="example"
          />
          <Select label={t("educationLevel")}>
            <option>{t("bachelor")}</option>
          </Select>
          <Input label={t("disabled")} disabled value="—" />
        </div>
        <RadioCards
          label={t("disability")}
          value={choice}
          onChange={setChoice}
          options={[
            { value: "yes", label: t("yes") },
            { value: "no", label: t("no") },
          ]}
        />
        <Checkbox label={t("accuracy")} />
        <div className="field">
          <label htmlFor="notes">{t("textarea")}</label>
          <textarea id="notes" rows={3} />
        </div>
        <div className="gallery-buttons">
          <Button onClick={() => setDialog(true)}>
            {t("submit")}
            <ArrowRight size={16} />
          </Button>
          <Button variant="secondary" disabled>
            {t("disabled")}
          </Button>
          <Button variant="ghost" onClick={() => p.notify("demoSaved")}>
            {t("toast")}
          </Button>
          <Badge tone="success">
            <Check size={12} />
            {t("success")}
          </Badge>
        </div>
      </Card>
      <Card>
        <OtpInput value={code} onChange={setCode} />
      </Card>
      <Card>
        <FileUpload label={t("credentials")} file={file} onChange={setFile} />
        <FileUpload
          label={t("fileSelected")}
          sample={selectedFileExample}
          onChange={() => p.notify("demoAction")}
        />
        <FileUpload label={t("uploadError")} forcedError onChange={setFile} />
      </Card>
      <Card>
        <Skeleton />
      </Card>
      <Card>
        <EmptyState icon={<Inbox />} title={t("empty")} body={t("emptyBody")} />
      </Card>
      <Alert tone="error">{t("errorBody")}</Alert>
      <Alert tone="success">{t("successBody")}</Alert>
      <Alert tone="warning">{t("conflictBody")}</Alert>
      <Alert tone="warning">{t("expiredBody")}</Alert>
      <Dialog
        open={dialog}
        onClose={() => setDialog(false)}
        title={t("submitTitle")}
      >
        <p>{t("submitBody")}</p>
        <Button onClick={() => setDialog(false)}>{t("close")}</Button>
      </Dialog>
    </>
  );
}
