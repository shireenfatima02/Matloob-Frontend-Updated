import type { ReactNode } from "react";
import { Badge } from "../ui/primitives";
import { usePreferences } from "../../stores/preferences";

export function PageHeading({
  title,
  body,
  optional = false,
  required = false,
  icon,
  eyebrow,
}: {
  title: string | ReactNode;
  body: string | ReactNode;
  optional?: boolean;
  required?: boolean;
  icon?: ReactNode;
  eyebrow?: string;
}) {
  const { t, locale } = usePreferences();
  const defaultEyebrow =
    eyebrow ||
    (locale === "ar"
      ? "ليجند إيفينتس · تسجيل المرشحين"
      : "Legend Events · Registration");

  const renderFormattedTitle = () => {
    if (typeof title !== "string") return title;

    // Split at comma, period, or Arabic comma to give the second phrase the primary gradient
    const match = title.match(/^([^,.·،]+)([,.·،]\s*)(.+)$/);
    if (match) {
      return (
        <>
          {match[1]}
          {match[2]}
          <span className="heading-gradient-highlight">{match[3]}</span>
        </>
      );
    }
    return title;
  };

  return (
    <header className="page-heading">
      {icon && <div className="heading-icon">{icon}</div>}
      <div className="heading-eyebrow">
        {optional ? (
          <Badge tone="brand">{t("optional")}</Badge>
        ) : required ? (
          <Badge tone="brand">{t("requiredHint")}</Badge>
        ) : (
          <span className="page-eyebrow-text">{defaultEyebrow}</span>
        )}
      </div>
      <h1 tabIndex={-1} className="page-heading-title">
        {renderFormattedTitle()}
      </h1>
      {body && <p className="page-heading-body">{body}</p>}
    </header>
  );
}
