import { selectedFileExample } from "./fixtures";
import type { InputHTMLAttributes } from "react";
import type { MessageKey } from "../i18n/messages";
import { usePreferences } from "../stores/preferences";
import { usePreview } from "./PreviewContext";
import { Input, Select } from "../components/ui/primitives";
import { FileUpload } from "../components/forms/FileUpload";
import { PhoneInput } from "../components/forms/PhoneInput";
import { phoneCountry } from "../utils/phone";
export function PreviewPhoneField({ hint }: { hint?: MessageKey }) {
  const { t } = usePreferences();
  const p = usePreview();
  return (
    <PhoneInput
      label={t("phone")}
      value={p.values.phone || ""}
      country={phoneCountry(p.values.phoneCountry)}
      hint={hint ? t(hint) : undefined}
      disabled={p.state === "disabled"}
      error={
        p.state === "validation" && !p.values.phone
          ? t("requiredField")
          : undefined
      }
      onChange={(value, country) => {
        p.set("phone", value);
        p.set("phoneCountry", country);
        if (value !== p.values.phone) p.set("accountPhoneVerified", "");
      }}
    />
  );
}
export function Field({
  name,
  label,
  hint,
  unit,
  optional = false,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  name: string;
  label: MessageKey;
  hint?: MessageKey;
  unit?: MessageKey;
  optional?: boolean;
}) {
  const { t } = usePreferences();
  const p = usePreview();
  return (
    <Input
      {...props}
      label={`${t(label)}${optional ? ` · ${t("optional")}` : ""}`}
      name={name}
      value={p.values[name] || ""}
      onChange={(e) => {
        const value = e.target.value;
        if (
          props.type === "number" &&
          value &&
          (Number(value) < 0 ||
            ((name === "height" || name === "weight") && Number(value) === 0))
        )
          return;
        p.set(name, value);
      }}
      hint={hint ? t(hint) : undefined}
      unit={unit ? t(unit) : undefined}
      error={
        p.state === "validation" && !p.values[name] && !optional
          ? t("requiredField")
          : undefined
      }
    />
  );
}
export function SelectField({
  name,
  label,
  options,
  optional = false,
  required = false,
  onChange,
}: {
  name: string;
  label: MessageKey;
  options: readonly MessageKey[];
  optional?: boolean;
  required?: boolean;
  onChange?: (value: string) => void;
}) {
  const { t } = usePreferences();
  const p = usePreview();
  return (
    <Select
      required={required}
      label={`${t(label)}${optional ? ` · ${t("optional")}` : ""}`}
      value={p.values[name] || ""}
      onValueChange={(value) => {
        p.set(name, value);
        onChange?.(value);
      }}
    >
      <option value="">{t("select")}</option>
      {options.map((key) => (
        <option key={key} value={key}>
          {t(key)}
        </option>
      ))}
    </Select>
  );
}
export function PreviewUpload({
  name,
  label,
  required = false,
}: {
  name: string;
  label: MessageKey;
  required?: boolean;
}) {
  const { t } = usePreferences();
  const p = usePreview();
  return (
    <FileUpload
      required={required}
      label={t(label)}
      file={p.files[name]}
      onChange={(file) => {
        p.setFile(name, file);
        if (p.state === "fileSelected") p.setState("defaultState");
      }}
      forcedError={p.state === "uploadError"}
      sample={
        p.state === "fileSelected" && !p.files[name]
          ? selectedFileExample
          : undefined
      }
    />
  );
}
