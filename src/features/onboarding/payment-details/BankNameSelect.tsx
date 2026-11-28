import { Select } from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import { localizedBankName, saudiBanks } from "./saudi-banks";

export function BankNameSelect({ value, onChange, error }: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const { t, locale } = usePreferences();
  const selected = localizedBankName(value, locale);
  const labels = saudiBanks.map((bank) => bank[locale === "ar" ? "name_ar" : "name_en"]);
  return (
    <Select required searchable label={t("bankName")} value={selected}
      onValueChange={onChange} error={error}>
      <option value="">{t("select")}</option>
      {selected && !labels.includes(selected) && <option value={selected}>{selected}</option>}
      {labels.map((name) => <option key={name} value={name}>{name}</option>)}
    </Select>
  );
}
