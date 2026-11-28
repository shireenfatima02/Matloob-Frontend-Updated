import { IbanInput } from "../../../components/forms/IbanInput";
import { ShieldCheck } from "lucide-react";
import { PageHeading } from "../../../components/common/PageHeading";
import { Card } from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import { usePreview } from "../../../development/PreviewContext";
import { Field, PreviewUpload } from "../../../development/PreviewFields";
import { StepActions } from "../../../development/StepActions";
import { BankNameSelect } from "./BankNameSelect";
export function PaymentDetails() {
  const { t } = usePreferences();
  const p = usePreview();
  return (
    <>
      <PageHeading required title={t("paymentTitle")} body={t("paymentBody")} />
      <Card>
        <div className="form-stack">
          <BankNameSelect
            value={p.values.bankName || ""}
            onChange={(value) => p.set("bankName", value)}
          />
          <IbanInput
            value={p.values.iban || ""}
            onChange={(value) => p.set("iban", value)}
            showError={p.state === "validation"}
          />
          <Field name="holder" label="holder" autoComplete="off" />
          <PreviewUpload name="ibanCertificate" label="ibanCertificate" />
        </div>
        <div className="privacy-note">
          <ShieldCheck size={20} />
          <p>{t("paymentPrivacy")}</p>
        </div>
      </Card>
      <StepActions label="review" />
    </>
  );
}
