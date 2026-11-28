import { useId, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { usePreferences } from "../../stores/preferences";
import {
  formatIban,
  normalizeIban,
  ibanIssue,
  ibanExpectedLength,
} from "../../utils/iban";
const MAX_IBAN_LENGTH = 24;
export function IbanInput({
  value,
  onChange,
  showError = false,
  savedSummary,
  errorMessage,
  required = true,
}: {
  value: string;
  onChange: (value: string) => void;
  showError?: boolean;
  savedSummary?: string;
  errorMessage?: string;
  required?: boolean;
}) {
  const { t } = usePreferences();
  const id = useId();
  const [touched, setTouched] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const issue = !value && savedSummary ? null : ibanIssue(value);
  const expected = ibanExpectedLength(value);
  const complete = normalizeIban(value).length >= (expected || 34);
  const error = (touched || showError || complete) && issue ? issue : null;
  return (
    <div className="field iban-field">
      <label htmlFor={id}>
        {t("iban")}
        {required && (
          <span className="required-mark" aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      <div className="input-wrap">
        <input
          ref={input}
          id={id}
          dir="ltr"
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="characters"
          maxLength={MAX_IBAN_LENGTH + Math.floor((MAX_IBAN_LENGTH - 1) / 4)}
          value={formatIban(value)}
          aria-invalid={!!error || !!errorMessage}
          aria-describedby={`${id}-help`}
          placeholder={savedSummary || "SA00 0000 0000 0000 0000 0000"}
          onBlur={() => setTouched(true)}
          onChange={(event) => {
            const element = event.currentTarget;
            const text = element.value;
            let cursor = element.selectionStart ?? text.length;
            // Backspacing a formatting space also removes the previous character.
            let raw = normalizeIban(text).slice(0, MAX_IBAN_LENGTH);
            const old = formatIban(value);
            if (
              (event.nativeEvent as InputEvent).inputType ===
                "deleteContentBackward" &&
              raw === normalizeIban(value) &&
              old[cursor] === " "
            ) {
              const before = normalizeIban(text.slice(0, cursor)).length;
              raw = raw.slice(0, Math.max(0, before - 1)) + raw.slice(before);
              cursor = Math.max(0, cursor - 1);
            }
            const charactersBefore = normalizeIban(
              text.slice(0, cursor),
            ).length;
            onChange(raw);
            requestAnimationFrame(() => {
              const formatted = formatIban(raw);
              let count = 0;
              let position = 0;
              while (position < formatted.length && count < charactersBefore) {
                if (formatted[position] !== " ") count++;
                position++;
              }
              input.current?.setSelectionRange(position, position);
            });
          }}
        />
        {!issue && !errorMessage && !!value && (
          <CheckCircle2 className="iban-valid-icon" size={18} />
        )}
      </div>
      <p
        id={`${id}-help`}
        className={
          error || errorMessage
            ? "field-error"
            : !issue
              ? "field-success"
              : "field-hint"
        }
        role={error || errorMessage ? "alert" : "status"}
      >
        {errorMessage ||
          (!value && savedSummary
            ? t("retainSavedValue")
            : error
              ? `${t(error)}${error === "ibanLengthError" && expected ? ` (${expected})` : ""}`
              : !issue
                ? t("ibanValid")
                : t("ibanFormatHint"))}
      </p>
    </div>
  );
}
