import { useEffect, useState } from "react";
import { usePreferences } from "../../stores/preferences";

export function useResendCooldown(active: boolean) {
  const [deadline, setDeadline] = useState(() =>
    active ? Date.now() + 60_000 : 0,
  );
  const [seconds, setSeconds] = useState(active ? 60 : 0);
  useEffect(() => {
    const tick = () =>
      setSeconds(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    tick();
    if (!deadline) return;
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [deadline]);
  return {
    seconds,
    restart: () => {
      setDeadline(Date.now() + 60_000);
      setSeconds(60);
    },
    clear: () => {
      setDeadline(0);
      setSeconds(0);
    },
  };
}

export function ResendCode({
  seconds,
  onResend,
}: {
  seconds: number;
  onResend: () => void;
}) {
  const { t } = usePreferences();
  return (
    <p className="resend">
      <button
        type="button"
        className="text-link"
        disabled={seconds > 0}
        onClick={onResend}
      >
        {t("resend")}
        {seconds > 0 && (
          <>
            {" "}
            · <span dir="ltr">{seconds}s</span>
          </>
        )}
      </button>
    </p>
  );
}
