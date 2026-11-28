import {
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Search,
  UsersRound,
  Keyboard,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { type ApiError } from "../../../api/client";
import { roleText, type TaxonomyRole } from "../../../api/taxonomy.api";
import {
  Button,
  Card,
  EmptyState,
  Input,
} from "../../../components/ui/primitives";
import { usePreferences } from "../../../stores/preferences";
import { RegistrationError } from "../../auth/RegistrationError";
import { activeCategories, categoryName } from "../../jobs/jobCategories";
import { getCategoryCodeForRole } from "./roleCategoryMap";
import { ALL_TAXONOMY_ROLES } from "./taxonomyRolesData";

const icons = [BriefcaseBusiness, UsersRound, Keyboard];

export function RolePicker({
  search,
  onSearch,
  roles,
  selected,
  onSelect,
  loading,
  error,
  retry,
  validation,
}: {
  search: string;
  onSearch: (value: string) => void;
  roles: TaxonomyRole[];
  selected: TaxonomyRole | null;
  onSelect: (role: TaxonomyRole | null) => void;
  loading: boolean;
  error: ApiError | null;
  retry: () => void;
  validation?: string;
}) {
  const { t, locale } = usePreferences();
  const results = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState<number>(15);

  useEffect(() => {
    if (results.current) results.current.scrollTop = 0;
  }, [search, selectedCategory]);

  useEffect(() => {
    setVisibleCount(15);
  }, [search, selectedCategory]);

  // Use full taxonomy dataset (357 roles) if caller provided only 6 or empty (and no active search)
  const effectiveRoles = useMemo(() => {
    if (roles && roles.length > 6) return roles;
    if (roles && roles.length > 0 && search.trim()) return roles;
    return ALL_TAXONOMY_ROLES as readonly TaxonomyRole[];
  }, [roles, search]);

  // Count roles per category code
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const role of effectiveRoles) {
      const code = getCategoryCodeForRole(role);
      counts[code] = (counts[code] || 0) + 1;
    }
    return counts;
  }, [effectiveRoles]);

  // Available categories that have at least one role, sorted
  const availableCategories = useMemo(() => {
    return activeCategories()
      .filter((cat) => (categoryCounts[cat.code] || 0) > 0)
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [categoryCounts]);

  // Filter roles by category and search
  const filteredRoles = useMemo(() => {
    const query = search.trim().toLowerCase();
    return effectiveRoles.filter((role) => {
      // Category match
      if (selectedCategory !== "all") {
        const cat = getCategoryCodeForRole(role);
        if (cat !== selectedCategory) return false;
      }
      // Search match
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
  }, [effectiveRoles, selectedCategory, search]);

  // Visible roles capped at visibleCount (15 initially, more with "See more")
  const visibleRoles = useMemo(
    () => filteredRoles.slice(0, visibleCount),
    [filteredRoles, visibleCount],
  );

  // Group roles by category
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
      const catRoles = visibleRoles.filter(
        (r) => getCategoryCodeForRole(r) === cat.code,
      );
      if (catRoles.length > 0) {
        groups.push({ category: cat, roles: catRoles });
      }
    }
    return groups;
  }, [selectedCategory, availableCategories, visibleRoles]);

  const selectedText = selected ? roleText(selected, locale) : null;

  return (
    <Card>
      {/* Search Input */}
      <Input
        required
        label={t("roleSearch")}
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder={t("roleSearch")}
        maxLength={500}
      />

      {/* Selected Role Display (cleanly centered below search bar with no outer box) */}
      {selected && selectedText && (
        <div className="role-list--single">
          <div
            className="role-card selected role-card--top-selected"
            style={{
              background: "linear-gradient(180deg, #ecfdf5 0%, #f0fdf4 40%, #ffffff 100%)",
              borderColor: "#16a34a",
              boxShadow: "0 0 0 3px rgba(22, 163, 74, 0.18), 0 6px 18px rgba(22, 163, 74, 0.1)",
            }}
            onClick={() => onSelect(null)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(null);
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
                {selectedText.name}
              </strong>
              <small dir="auto" style={{ color: "#166534" }}>
                {selectedText.description}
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
            <span className="category-chip-count">{effectiveRoles.length}</span>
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

      {/* Scrollable Container showcasing all jobs/roles in dedicated scrollable box */}
      <div
        ref={results}
        className="role-results-scroller"
        aria-label={t("roleSearch")}
        aria-busy={loading}
        tabIndex={0}
      >
        {loading ? (
          <p role="status">{t("working")}</p>
        ) : error ? (
          <div className="form-stack">
            <RegistrationError error={error} reveal={false} />
            <Button variant="secondary" onClick={retry}>
              {t("retry")}
            </Button>
          </div>
        ) : groupedRoles.length ? (
          groupedRoles.map(({ category, roles: catRoles }) => (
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
              <fieldset className="role-list" aria-invalid={!!validation}>
                <legend className="sr-only">
                  {categoryName(category, locale)}
                </legend>
                {catRoles.map((role, index) => {
                  const Icon = icons[index % icons.length];
                  const text = roleText(role, locale);
                  const isSelected =
                    selected?.id === role.id ||
                    selected?.slug === role.slug ||
                    selected?.profile_code === role.profile_code;
                  return (
                    <label
                      className={`role-card ${isSelected ? "selected" : ""}`}
                      key={role.id}
                      onClick={(e) => {
                        if (isSelected) {
                          e.preventDefault();
                          onSelect(null);
                        }
                      }}
                    >
                      <input
                        type="radio"
                        aria-invalid={!!validation}
                        name="preferredRole"
                        value={role.id}
                        checked={isSelected}
                        onChange={() => {
                          if (!isSelected) onSelect(role);
                        }}
                      />
                      <span className="role-icon">
                        <Icon size={23} />
                      </span>
                      <span className="role-card-info">
                        <strong dir="auto">{text.name}</strong>
                        <small dir="auto">{text.description}</small>
                      </span>
                      <span className="radio-circle">
                        {isSelected && <Check size={12} />}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            </div>
          ))
        ) : (
          <EmptyState
            icon={<Search />}
            title={t("noRoles")}
            body={t("noRolesBody")}
          />
        )}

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
      </div>

      {validation && (
        <p role="alert" className="field-error">
          {validation}
        </p>
      )}
    </Card>
  );
}
