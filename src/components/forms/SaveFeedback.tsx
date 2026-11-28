import { useState } from "react";
import { Button, Dialog, Alert } from "../ui/primitives";
import { RegistrationError } from "../../features/auth/RegistrationError";
import { usePreferences } from "../../stores/preferences";
import type { useApiTask } from "../../hooks/useApiTask";
export function SaveFeedback({
  task,
  reload,
}: {
  task: ReturnType<typeof useApiTask>;
  reload?: () => void;
}) {
  const { t } = usePreferences();
  const [confirm, setConfirm] = useState(false);
  return (
    <>
      <RegistrationError error={task.error} />
      {task.busy && <p role="status">{t("working")}</p>}
      {task.seconds > 0 && (
        <p role="status">
          {t("retry")} ({task.seconds}s)
        </p>
      )}
      {reload &&
        task.error &&
        (task.uncertain ||
          (![400, 413, 422].includes(task.error.status) &&
            !Object.keys(task.error.fields).length)) && (
          <Button
            disabled={task.busy || task.seconds > 0}
            variant="secondary"
            onClick={() => (task.uncertain ? setConfirm(true) : reload())}
          >
            {t("reloadSavedDetails")}
          </Button>
        )}
      {task.uncertain && <Alert tone="warning">{t("aboutReconcile")}</Alert>}
      <Dialog
        open={confirm}
        onClose={() => setConfirm(false)}
        title={t("reloadSavedDetails")}
      >
        <p>{t("reloadSavedWarning")}</p>
        <Button
          onClick={() => {
            setConfirm(false);
            reload?.();
          }}
        >
          {t("reloadSavedDetails")}
        </Button>
        <Button variant="secondary" onClick={() => setConfirm(false)}>
          {t("cancel")}
        </Button>
      </Dialog>
    </>
  );
}
