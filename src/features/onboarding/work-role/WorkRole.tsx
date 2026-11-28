import { OptionalSection } from "../../../components/forms/OptionalSection";
import { Languages } from "../languages/Languages";
import { EducationDocuments } from "../education-documents/EducationDocuments";
import { useState, useMemo, useRef, useEffect } from "react";
import {
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Search,
  Sun,
  Moon,
  UsersRound,
  Keyboard,
} from "lucide-react";
import { PageHeading } from "../../../components/common/PageHeading";
import {
  Alert,
  Card,
  EmptyState,
  Input,
  RadioCards,
} from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import { usePreview } from "../../../development/PreviewContext";
import { Field, SelectField } from "../../../development/PreviewFields";
import { StepActions } from "../../../development/StepActions";
import { activeCategories, categoryName } from "../../jobs/jobCategories";
import { ALL_TAXONOMY_ROLES } from "./taxonomyRolesData";

const LEGACY_ROLE_MAP: Record<string, string> = {
  event: "event_coordinator",
  hospitality: "hospitality_host",
  data: "data_entry_clerk",
  guest: "guest_services_agent",
  logistics: "logistics_assistant",
  registration: "registration_ticketing_clerk",
};

const icons = [BriefcaseBusiness, UsersRound, Keyboard];

export function WorkRole() {
  const { t, locale } = usePreferences();
  const p = usePreview();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [visibleCount, setVisibleCount] = useState<number>(15);
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0;
    }
  }, [search, selectedCategory]);

  useEffect(() => {
    setVisibleCount(15);
  }, [search, selectedCategory]);

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search);
      const roleParam = sp.get("role");
      if (roleParam && !p.values.role) {
        p.set("role", roleParam);
      }
    } catch {
      /* ignore */
    }
  }, [p]);

  const effectiveSelectedValue =
    LEGACY_ROLE_MAP[p.values.role] || p.values.role || "";

  const selectedRole = useMemo(() => {
    if (!effectiveSelectedValue) return null;
    return (
      ALL_TAXONOMY_ROLES.find(
        (r) =>
          r.slug === effectiveSelectedValue ||
          r.id === effectiveSelectedValue ||
          r.profile_code === effectiveSelectedValue,
      ) || null
    );
  }, [effectiveSelectedValue]);

  // Count roles per category code
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const role of ALL_TAXONOMY_ROLES) {
      counts[role.category_code] = (counts[role.category_code] || 0) + 1;
    }
    return counts;
  }, []);

  // Available categories with at least one role, sorted
  const availableCategories = useMemo(() => {
    return activeCategories()
      .filter((cat) => (categoryCounts[cat.code] || 0) > 0)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [categoryCounts]);

  // Filter roles by category and search
  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return ALL_TAXONOMY_ROLES.filter((role) => {
      if (selectedCategory !== "all" && role.category_code !== selectedCategory) {
        return false;
      }
      if (query) {
        const nameEn = role.name_en.toLowerCase();
        const nameAr = (role.name_ar || "").toLowerCase();
        const descEn = (role.description_en || "").toLowerCase();
        const descAr = (role.description_ar || "").toLowerCase();
        if (
          !nameEn.includes(query) &&
          !nameAr.includes(query) &&
          !descEn.includes(query) &&
          !descAr.includes(query)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [search, selectedCategory]);

  // Visible roles capped at visibleCount (15 initially, more with "See more")
  const visibleRoles = useMemo(
    () => filteredRoles.slice(0, visibleCount),
    [filteredRoles, visibleCount],
  );

  // Group visible roles by category
  const groupedRoles = useMemo(() => {
    if (selectedCategory !== "all") {
      const cat = availableCategories.find((c) => c.code === selectedCategory);
      if (!cat) return [];
      return [{ category: cat, roles: visibleRoles }];
    }
    const groups: {
      category: (typeof availableCategories)[0];
      roles: typeof visibleRoles;
    }[] = [];
    for (const cat of availableCategories) {
      const catRoles = visibleRoles.filter((r) => r.category_code === cat.code);
      if (catRoles.length > 0) {
        groups.push({ category: cat, roles: catRoles });
      }
    }
    return groups;
  }, [selectedCategory, availableCategories, visibleRoles]);

  return (
    <>
      <PageHeading title={t("workSkillsTitle")} body={t("workSkillsBody")} />
      <Card>
        {/* Search Input */}
        <Input
          required
          label={t("roleSearch")}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={t("roleSearch")}
        />

        {/* Selected Role Display */}
        {selectedRole && (
          <div className="role-list--single">
            <div
              className="role-card selected role-card--top-selected"
              style={{
                background: "linear-gradient(180deg, #ecfdf5 0%, #f0fdf4 40%, #ffffff 100%)",
                borderColor: "#16a34a",
                boxShadow: "0 0 0 3px rgba(22, 163, 74, 0.18), 0 6px 18px rgba(22, 163, 74, 0.1)",
              }}
              onClick={() => p.set("role", "")}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  p.set("role", "");
                }
              }}
              title={t("deselectRole")}
            >
              <span
                className="role-icon"
                style={{ background: "#dcfce7", color: "#15803d" }}
              >
                <BriefcaseBusiness size={23} />
              </span>
              <span className="role-card-info">
                <strong dir="auto" style={{ color: "#14532d" }}>
                  {locale === "ar"
                    ? selectedRole.name_ar || selectedRole.name_en
                    : selectedRole.name_en}
                </strong>
                <small dir="auto" style={{ color: "#166534" }}>
                  {locale === "ar"
                    ? selectedRole.description_ar || selectedRole.description_en
                    : selectedRole.description_en}
                </small>
              </span>
              <span
                className="radio-circle"
                style={{
                  borderColor: "#16a34a",
                  background: "#16a34a",
                  color: "#ffffff",
                }}
              >
                <Check size={12} />
              </span>
            </div>
          </div>
        )}

        {/* Categories Filter Bar (Chips) */}
        <div
          className="role-category-chips-wrapper"
          role="group"
          aria-label={t("filterByCategory")}
        >
          <div className="role-category-chips-scroll">
            <button
              type="button"
              className={`category-chip ${
                selectedCategory === "all" ? "active" : ""
              }`}
              onClick={() => setSelectedCategory("all")}
              aria-pressed={selectedCategory === "all"}
            >
              <span>{t("allRoles")}</span>
              <span className="category-chip-count">
                {ALL_TAXONOMY_ROLES.length}
              </span>
            </button>

            {availableCategories.map((cat) => {
              const count = categoryCounts[cat.code] || 0;
              const isCatActive = selectedCategory === cat.code;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className={`category-chip ${isCatActive ? "active" : ""}`}
                  onClick={() => setSelectedCategory(cat.code)}
                  aria-pressed={isCatActive}
                >
                  <span>{categoryName(cat, locale)}</span>
                  <span className="category-chip-count">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Container showcasing roles organized by category in a dedicated box */}
        <div
          ref={scrollerRef}
          className="role-results-scroller"
          aria-label={t("roleSearch")}
          tabIndex={0}
        >
          {groupedRoles.length ? (
            <>
              {groupedRoles.map(({ category, roles: catRoles }) => (
                <div key={category.id} className="role-category-group">
                  <div className="role-category-group-header">
                    <h3 className="role-category-group-title">
                      <span
                        className="job-category-dot"
                        style={{ backgroundColor: "#702796" }}
                      />
                      <span>{categoryName(category, locale)}</span>
                    </h3>
                    <span className="role-category-group-count">
                      {catRoles.length} {locale === "ar" ? "أدوار" : "roles"}
                    </span>
                  </div>
                  <fieldset className="role-list">
                    <legend className="sr-only">
                      {categoryName(category, locale)}
                    </legend>
                    {catRoles.map((role, idx) => {
                      const Icon = icons[idx % icons.length];
                      const isSelected =
                        selectedRole?.slug === role.slug ||
                        selectedRole?.id === role.id;
                      const name =
                        locale === "ar"
                          ? role.name_ar || role.name_en
                          : role.name_en;
                      const desc =
                        locale === "ar"
                          ? role.description_ar || role.description_en
                          : role.description_en;
                      return (
                        <label
                          className={`role-card ${isSelected ? "selected" : ""}`}
                          key={role.id}
                          onClick={(e) => {
                            if (isSelected) {
                              e.preventDefault();
                              p.set("role", "");
                            }
                          }}
                        >
                          <input
                            type="radio"
                            name="preferredRole"
                            value={role.slug}
                            checked={isSelected}
                            onChange={() => p.set("role", role.slug)}
                          />
                          <span className="role-icon">
                            <Icon size={23} />
                          </span>
                          <span className="role-card-info">
                            <strong dir="auto">{name}</strong>
                            <small dir="auto">{desc}</small>
                          </span>
                          <span className="radio-circle">
                            {isSelected && <Check size={12} />}
                          </span>
                        </label>
                      );
                    })}
                  </fieldset>
                </div>
              ))}

              {/* Showcase 15 and then see more */}
              {filteredRoles.length > visibleCount && (
                <div className="role-see-more-wrap">
                  <button
                    type="button"
                    className="role-see-more-btn"
                    onClick={() => setVisibleCount((prev) => prev + 15)}
                    aria-label={t("seeMore")}
                  >
                    <span>{t("seeMore")}</span>
                    <ChevronDown size={16} className="see-more-icon" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              icon={<Search />}
              title={t("noRoles")}
              body={t("noRolesBody")}
            />
          )}
        </div>
      </Card>
      <Card>
        <div className="section-title">
          <h2>{t("work")}</h2>
        </div>
        <div className="form-grid">
          <Field
            name="experience"
            min={0}
            step="0.1"
            label="experience"
            type="number"
            inputMode="decimal"
            unit="years"
            optional
          />
          <SelectField
            name="preferredLocation"
            label="preferredLocation"
            options={["riyadh", "jeddah", "makkah"]}
          />
        </div>
        <RadioCards
          label={t("preferredTime")}
          value={p.values.preferredTime || ""}
          options={[
            { value: "morning", label: t("morning"), icon: <Sun size={20} /> },
            { value: "night", label: t("night"), icon: <Moon size={20} /> },
          ]}
          onChange={(value) => p.set("preferredTime", value)}
        />
      </Card>
      <Alert>{t("roleNote")}</Alert>
      <div className="section-intro">
        <h2>{t("languages")}</h2>
        <p>{t("languagesCompactBody")}</p>
      </div>
      <div id="languages" className="languages-section">
        <Languages draft={p} />
      </div>
      <div className="optional-intro">
        <h2>{t("moreToShare")}</h2>
        <p>{t("optionalSkillsBody")}</p>
      </div>
      <OptionalSection
        id="education"
        title={t("qualifications")}
        body={t("educationCompactBody")}
        count={p.educations.length}
      >
        <EducationDocuments draft={p} />
      </OptionalSection>
      <OptionalSection
        id="credentials"
        title={t("credentials")}
        body={t("credentialsCompactBody")}
        count={p.credentials.length}
      >
        <EducationDocuments draft={p} documents />
      </OptionalSection>
      <StepActions to="payment" />
    </>
  );
}
