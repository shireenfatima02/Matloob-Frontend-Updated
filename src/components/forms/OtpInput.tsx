import { useId, useRef } from "react";
import { usePreferences } from "../../stores/preferences";
import { normalizeOtpDigits } from "../../utils/digits";
export function OtpInput({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}) {
  const { t } = usePreferences();
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const id = useId();
  const chars = Array.from({ length: 6 }, (_, i) => value[i] || "");
  function update(index: number, text: string) {
    const digits = normalizeOtpDigits(text);
    const next = [...chars];
    if (digits.length > 1) {
      digits
        .slice(0, 6 - index)
        .split("")
        .forEach((char, j) => {
          next[index + j] = char;
        });
    } else next[index] = digits;
    onChange(next.map((x) => x || " ").join(""));
    if (digits) refs.current[Math.min(index + digits.length, 5)]?.focus();
  }
  return (
    <fieldset className="otp-field">
      <legend>{t("otp")}</legend>
      <div className="otp-row" dir="ltr">
        {chars.map((char, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            value={char.trim()}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            aria-label={`${t("digit")} ${i + 1}`}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={(e) => update(i, e.target.value)}
            onFocus={(e) => e.target.select()}
            onPaste={(e) => {
              e.preventDefault();
              update(i, e.clipboardData.getData("text"));
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !char.trim() && i > 0)
                refs.current[i - 1]?.focus();
              if (e.key === "ArrowLeft" && i > 0) refs.current[i - 1]?.focus();
              if (e.key === "ArrowRight" && i < 5) refs.current[i + 1]?.focus();
            }}
          />
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
