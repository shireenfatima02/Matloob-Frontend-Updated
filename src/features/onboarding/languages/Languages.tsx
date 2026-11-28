import { useEffect } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button, Card, Select } from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import type { SkillsDraft } from "../work-role/skills-draft";
import { languageOptions, proficiencyOptions } from "../work-role/skills-draft";
import type { MessageKey } from "../../../i18n/messages";
export function Languages({
  draft: p,
}: {
  draft: Pick<SkillsDraft, "languages" | "setLanguages">;
}) {
  const { t } = usePreferences();

  useEffect(() => {
    if (!p.languages.length) {
      p.setLanguages([
        { id: crypto.randomUUID(), language: "", proficiency: "" },
      ]);
    }
  }, [p]);

  function add() {
    p.setLanguages([
      ...p.languages,
      { id: crypto.randomUUID(), language: "", proficiency: "" },
    ]);
  }
  return (
    <>
      {!p.languages.length ? (
        <Button variant="secondary" className="add-language-btn" onClick={add}>
          <Plus size={17} />
          {t("addLanguage")}
        </Button>
      ) : (
        <>
          {p.languages.map((entry, index) => (
            <Card key={entry.id}>
              <div className="section-title">
                <h2>
                  {entry.language ? t(entry.language) : t("languageDetails")}
                </h2>
                {p.languages.length > 1 && (
                  <Button
                    variant="ghost"
                    aria-label={`${t("remove")} ${index + 1}`}
                    onClick={() =>
                      p.setLanguages(p.languages.filter((x) => x.id !== entry.id))
                    }
                  >
                    <Trash2 size={18} />
                  </Button>
                )}
              </div>
              <div className="form-grid">
                <Select
                  required
                  label={t("spokenLanguage")}
                  value={entry.language}
                  onValueChange={(value) =>
                    p.setLanguages(
                      p.languages.map((x) =>
                        x.id === entry.id
                          ? { ...x, language: value as MessageKey }
                          : x,
                      ),
                    )
                  }
                >
                  <option value="">{t("select")}</option>
                  {languageOptions
                    .filter(
                      (key) =>
                        key === entry.language ||
                        !p.languages.some(
                          (x) => x.id !== entry.id && x.language === key,
                        ),
                    )
                    .map((key) => (
                      <option key={key} value={key}>
                        {t(key)}
                      </option>
                    ))}
                </Select>
                <Select
                  required
                  label={t("proficiency")}
                  value={entry.proficiency}
                  onValueChange={(value) =>
                    p.setLanguages(
                      p.languages.map((x) =>
                        x.id === entry.id
                          ? { ...x, proficiency: value as MessageKey }
                          : x,
                      ),
                    )
                  }
                >
                  <option value="">{t("select")}</option>
                  {proficiencyOptions.map((key) => (
                    <option value={key} key={key}>
                      {t(key)}
                    </option>
                  ))}
                </Select>
              </div>
            </Card>
          ))}
          <Button
            variant="secondary"
            className="add-language-btn"
            disabled={p.languages.length >= languageOptions.length}
            onClick={add}
          >
            <Plus size={17} />
            {t("addLanguage")}
          </Button>
        </>
      )}
    </>
  );
}
