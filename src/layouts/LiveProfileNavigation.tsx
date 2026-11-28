import { UserRound, Clock3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePreferences } from "../stores/preferences";

export function LiveProfileNavigation({
  current,
  compact = false,
}: {
  current: "profile" | "status";
  compact?: boolean;
}) {
  const { t } = usePreferences();
  const navigate = useNavigate();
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
            className={current === id ? "current" : ""}
            aria-current={current === id ? "page" : undefined}
            onClick={() => navigate(`/${id}`)}
          >
            <Icon size={19} />
            <span>{t(label)}</span>
          </button>
        ))}
      </nav>
    </>
  );
}
