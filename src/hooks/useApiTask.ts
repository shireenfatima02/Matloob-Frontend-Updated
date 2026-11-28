import { useEffect, useRef, useState } from "react";
import { ApiError, apiError, needsReconciliation } from "../api/client";
export function useApiTask() {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState<ApiError | null>(null),
    [uncertain, setUncertain] = useState(false);
  const [deadline, setDeadline] = useState(0),
    [now, setNow] = useState(Date.now());
  const lock = useRef(false);
  useEffect(() => {
    if (!deadline) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [deadline]);
  const seconds = Math.max(0, Math.ceil((deadline - now) / 1000));
  async function run(action: () => Promise<void>, write = false) {
    if (lock.current || seconds || (write && uncertain)) return;
    lock.current = true;
    setBusy(true);
    setError(null);
    try {
      await action();
      if (!write) setUncertain(false);
    } catch (problem) {
      const failure = apiError(problem);
      setError(failure);
      if (write && needsReconciliation(failure)) setUncertain(true);
      if (failure.status === 429) {
        setNow(Date.now());
        setDeadline(Date.now() + Math.max(1, failure.retryAfter) * 1000);
      }
    } finally {
      lock.current = false;
      setBusy(false);
    }
  }
  return {
    busy,
    error,
    uncertain,
    seconds,
    run,
    setError,
    blocked: busy || uncertain || seconds > 0,
  };
}
