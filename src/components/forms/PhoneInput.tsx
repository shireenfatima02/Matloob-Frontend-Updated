import { useId, useMemo, useState } from "react";
import { PhoneCountrySelect } from "./PhoneCountrySelect";
import { getCountryCallingCode, type CountryCode } from "libphonenumber-js";
import { usePreferences } from "../../stores/preferences";
import {
  formatPhoneForApi,
  joinPhone,
  phoneCountries,
  splitPhone,
} from "../../utils/phone";

export function PhoneInput({
  value,
  country = "SA",
  onChange,
  label,
  hint,
  error,
  disabled = false,
}: {
  value: string;
  country?: CountryCode;
  onChange: (value: string, country: CountryCode) => void;
  label: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
}) {
  const { t, locale } = usePreferences();
  const id = useId();
  const [touched, setTouched] = useState(false);
  const parts = splitPhone(value, country);
  const options = useMemo(() => {
    const names = new Intl.DisplayNames([locale], { type: "region" });
    const english = new Intl.DisplayNames(["en"], { type: "region" });
    return phoneCountries
      .map((code) => ({
        value: code,
        label: names.of(code) || code,
        english: english.of(code) || code,
        callingCode: `+${getCountryCallingCode(code)}`,
      }))
      .sort((a, b) => a.label.localeCompare(b.label, locale));
  }, [locale]);
  let invalid = false;
  if (value) {
    try {
      formatPhoneForApi(value, parts.country);
    } catch {
      invalid = true;
    }
  }
  const message = error || (touched && invalid ? t("phoneInvalid") : undefined);
  return (
    <div className="field phone-field">
      <label htmlFor={id}>{label}</label>
      <div
        className={`phone-input ${message ? "phone-input-error" : ""} ${disabled ? "phone-input-disabled" : ""}`}
        dir="ltr"
      >
        <PhoneCountrySelect
          options={options}
          country={parts.country}
          disabled={disabled}
          onChange={(country) => {
            setTouched(false);
            onChange(joinPhone(country, parts.national), country);
          }}
        />
        <input
          id={id}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          dir="ltr"
          placeholder={t("phoneNationalPlaceholder")}
          value={parts.national}
          disabled={disabled}
          aria-invalid={!!message}
          aria-describedby={message || hint ? `${id}-hint` : undefined}
          onChange={(event) => {
            setTouched(false);
            const next = splitPhone(event.target.value, parts.country);
            onChange(joinPhone(next.country, next.national), next.country);
          }}
          onBlur={() => {
            setTouched(true);
            if (value && !invalid)
              onChange(formatPhoneForApi(value, parts.country), parts.country);
          }}
        />
      </div>
      {(message || hint) && (
        <p id={`${id}-hint`} className={message ? "field-error" : "field-hint"}>
          {message || hint}
        </p>
      )}
    </div>
  );
}
