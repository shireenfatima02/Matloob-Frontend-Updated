import { UserRound, Clock3 } from "lucide-react";
import { usePreferences } from "../stores/preferences";
import { usePreviewNavigation } from "../development/usePreviewNavigation";
export function ProfileNavigation({ compact = false }: { compact?: boolean }) {
  const { t } = usePreferences();
  const nav = usePreviewNavigation();
  return (
    <>
      {!compact && (
        <div className="sidebar-intro">
          <p className="eyebrow">{t("profileMenu")}</p>
          <h2>{t("myProfile")}</h2>
          <p>{t("profileMenuBody")}</p>
        </div>
      )}
      <nav className="profile-navigation" aria-label={t("profileMenu")}>
        {(
          [
            { id: "profile", label: "myProfile", Icon: UserRound },
            { id: "status", label: "status", Icon: Clock3 },
          ] as const
        ).map(({ id, label, Icon }) => (
          <button
            key={id}
            className={nav.current.id === id ? "current" : ""}
            aria-current={nav.current.id === id ? "page" : undefined}
            onClick={() => nav.go(id)}
          >
            <Icon size={19} />
            <span>{t(label)}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
