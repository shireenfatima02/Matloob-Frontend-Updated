import { useState } from "react";
import { OptionalSection } from "../../../components/forms/OptionalSection";
import { usePreferences } from "../../../stores/preferences";
import { Languages } from "../languages/Languages";
import { EducationDocuments } from "../education-documents/EducationDocuments";
import type {
  SkillsDraft,
  EducationEntry,
  LanguageEntry,
  CredentialEntry,
} from "./skills-draft";
export function SkillsExtras() {
  const { t } = usePreferences();
  const [educations, setEducations] = useState<EducationEntry[]>([]);
  const [languages, setLanguages] = useState<LanguageEntry[]>([]);
  const [credentials, setCredentials] = useState<CredentialEntry[]>([]);
  const [files, setFiles] = useState<Record<string, File | undefined>>({});
  const draft: SkillsDraft = {
    educations,
    setEducations,
    languages,
    setLanguages,
    credentials,
    setCredentials,
    files,
    setFile: (id, file) => setFiles((old) => ({ ...old, [id]: file })),
  };
  return (
    <>
      <div className="section-intro">
        <h2>{t("languages")}</h2>
        <p>{t("languagesCompactBody")}</p>
      </div>
      <div id="languages" className="languages-section">
        <Languages draft={draft} />
      </div>
      <div className="optional-intro">
        <h2>{t("moreToShare")}</h2>
        <p>{t("optionalWorkExtras")}</p>
      </div>
      <OptionalSection
        id="education"
        title={t("qualifications")}
        body={t("educationCompactBody")}
        count={educations.length}
      >
        <EducationDocuments draft={draft} />
      </OptionalSection>
      <OptionalSection
        id="credentials"
        title={t("credentials")}
        body={t("credentialsCompactBody")}
        count={credentials.length}
      >
        <EducationDocuments draft={draft} documents />
      </OptionalSection>
    </>
  );
}
