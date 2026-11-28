import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { createPortal } from "react-dom";
import CountrySelect from "react-select";
import { ChevronDown, Search } from "lucide-react";
import * as Flags from "country-flag-icons/react/3x2";
import type { CountryCode } from "libphonenumber-js";
import { usePreferences } from "../../stores/preferences";

type CountryOption = {
  value: CountryCode;
  label: string;
  english: string;
  callingCode: string;
};

export function PhoneCountrySelect({
  options,
  country,
  disabled,
  onChange,
}: {
  options: CountryOption[];
  country: CountryCode;
  disabled: boolean;
  onChange: (country: CountryCode) => void;
}) {
  const { t, locale } = usePreferences();
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [position, setPosition] = useState<CSSProperties>({
    visibility: "hidden",
  });
  const [listHeight, setListHeight] = useState(260);
  const selected = options.find((option) => option.value === country)!;
  const Flag = Flags[country];
  function close(focus = false) {
    setOpen(false);
    if (focus) trigger.current?.focus({ preventScroll: true });
  }
  useLayoutEffect(() => {
    if (!open) return;
    function place() {
      const rect = trigger.current?.getBoundingClientRect();
      if (!rect) return;
      const viewport = window.visualViewport;
      const height = viewport?.height ?? window.innerHeight;
      const offset = viewport?.offsetTop ?? 0;
      const below = offset + height - rect.bottom - 16;
      const above = rect.top - offset - 16;
      const upward = below < 230 && above > below;
      const available = Math.max(110, Math.min(360, upward ? above : below));
      const width = Math.min(
        360,
        trigger.current?.closest(".phone-input")?.clientWidth || 340,
        window.innerWidth - 24,
      );
      setListHeight(Math.max(60, available - 70));
      setPosition({
        position: "fixed",
        width,
        left: Math.max(12, Math.min(rect.left, window.innerWidth - width - 12)),
        top: upward ? undefined : rect.bottom + 7,
        bottom: upward ? window.innerHeight - rect.top + 7 : undefined,
        maxHeight: available,
      });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    window.visualViewport?.addEventListener("resize", place);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
      window.visualViewport?.removeEventListener("resize", place);
    };
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (
        !trigger.current?.contains(event.target as Node) &&
        !popup.current?.contains(event.target as Node)
      )
        close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => {
    if (disabled) close();
  }, [disabled]);
  return (
    <>
      <button
        ref={trigger}
        type="button"
        className="phone-country-trigger"
        disabled={disabled}
        aria-label={`${t("phoneCountry")}: ${selected.label} ${selected.callingCode}`}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        <span className="phone-country-option">
          {Flag && <Flag className="phone-flag" aria-hidden="true" />}
          <span>{selected.callingCode}</span>
        </span>
        <ChevronDown size={16} />
      </button>
      {open &&
        createPortal(
          <div
            ref={popup}
            id={id}
            role="dialog"
            aria-label={t("phoneCountry")}
            className="phone-country-popup"
            style={position}
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            <CountrySelect<CountryOption>
              instanceId={`${id}-search`}
              autoFocus
              unstyled
              menuIsOpen
              controlShouldRenderValue={false}
              aria-label={t("searchCountries")}
              placeholder={t("searchCountries")}
              classNamePrefix="phone-country"
              options={options}
              value={selected}
              isRtl={locale === "ar"}
              tabSelectsValue={false}
              menuShouldScrollIntoView={false}
              maxMenuHeight={listHeight}
              components={{
                DropdownIndicator: () => <Search size={17} />,
                IndicatorSeparator: null,
              }}
              onChange={(option) => {
                if (option) onChange(option.value);
                close(true);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  event.preventDefault();
                  event.stopPropagation();
                  close(true);
                }
                if (event.key === "Tab") {
                  event.preventDefault();
                  close();
                  if (event.shiftKey) trigger.current?.focus();
                  else
                    trigger.current?.parentElement
                      ?.querySelector<HTMLInputElement>('input[name="phone"]')
                      ?.focus();
                }
              }}
              onBlur={() => close()}
              filterOption={({ data }, search) =>
                `${data.label} ${data.english} ${data.value} ${data.callingCode}`
                  .toLocaleLowerCase()
                  .includes(search.trim().toLocaleLowerCase())
              }
              getOptionLabel={(option) =>
                `${option.label} ${option.callingCode}`
              }
              noOptionsMessage={() => t("noCountries")}
              formatOptionLabel={(option) => {
                const OptionFlag = Flags[option.value];
                return (
                  <span className="phone-country-option">
                    {OptionFlag && (
                      <OptionFlag className="phone-flag" aria-hidden="true" />
                    )}
                    <span className="phone-country-name">{option.label}</span>
                    <span dir="ltr">{option.callingCode}</span>
                  </span>
                );
              }}
              styles={{ menu: (base) => ({ ...base, position: "relative" }) }}
            />
          </div>,
          trigger.current?.closest("dialog, [popover]") ?? document.body,
        )}
    </>
  );
}
