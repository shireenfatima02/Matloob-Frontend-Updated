import { useEffect, useRef, useState, useMemo } from "react";
import { Search, X, Check } from "lucide-react";
import type { Job } from "../../types/jobs";
import { usePreferences } from "../../stores/preferences";
import {
  JOB_CATEGORIES,
  categoryName,
  categoryDescription,
  matchesCategorySearch,
  countOpenJobsPerCategory,
  type JobCategory,
} from "./jobCategories";
import { getCategoryTintDefinition } from "../../utils/category-tint";

export interface AllCategoriesDialogProps {
  open: boolean;
  onClose: () => void;
  selectedCategory: string; // "all" or category code
  onSelectCategory: (code: string) => void;
  jobs: readonly Job[];
  triggerRef?: React.RefObject<HTMLButtonElement | null>;
}

export function AllCategoriesDialog({
  open,
  onClose,
  selectedCategory,
  onSelectCategory,
  jobs,
  triggerRef,
}: AllCategoriesDialogProps) {
  const { t, locale } = usePreferences();
  const [searchQuery, setSearchQuery] = useState("");
  const dialogRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Job counts per category
  const counts = useMemo(() => countOpenJobsPerCategory(jobs), [jobs]);

  // Filtered categories according to bilingual search
  const filteredCategories = useMemo(() => {
    return JOB_CATEGORIES.filter((cat) =>
      matchesCategorySearch(cat, searchQuery),
    );
  }, [searchQuery]);

  // Focus trap and keyboard handling
  useEffect(() => {
    if (!open) return;

    // Reset search on open
    setSearchQuery("");

    // Focus search input after modal renders
    const timer = setTimeout(() => {
      searchInputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]):not([aria-disabled="true"]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;

        const firstElement = focusable[0];
        const lastElement = focusable[focusable.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
      // Return focus to trigger button
      if (triggerRef?.current) {
        triggerRef.current.focus();
      }
    };
  }, [open, onClose, triggerRef]);

  // Prevent background body scroll when open
  useEffect(() => {
    if (open) {
      const origOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = origOverflow;
      };
    }
  }, [open]);

  if (!open) return null;

  const handleSelect = (cat: JobCategory, count: number) => {
    if (count === 0) return;
    onSelectCategory(cat.code);
    onClose();
  };

  const formatJobCount = (count: number) => {
    if (count === 0) return t("noOpenJobsInCategory");
    if (count === 1) {
      return locale === "ar" ? "وظيفة واحدة متاحة" : "1 open job";
    }
    return locale === "ar"
      ? `${count} ${t("jobsCountSummary")}`
      : `${count} open jobs`;
  };

  return (
    <div
      className="categories-dialog-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="categories-panel-title"
        className="categories-dialog-card"
        lang={locale}
        dir={locale === "ar" ? "rtl" : "ltr"}
      >
        {/* Dialog Header */}
        <div className="categories-dialog-header">
          <div className="categories-dialog-header-text">
            <h2 id="categories-panel-title" className="categories-dialog-title">
              {t("allCategoriesBtn")}
            </h2>
            <span className="categories-dialog-badge">
              {JOB_CATEGORIES.length} {t("allCategoriesBtn")}
            </span>
          </div>

          <button
            type="button"
            className="categories-dialog-close-btn"
            onClick={onClose}
            aria-label={t("closeCategoriesPanel")}
          >
            <X size={20} />
          </button>
        </div>

        {/* Search Bar with Arabic normalization */}
        <div className="categories-dialog-search-wrap">
          <Search size={18} className="categories-dialog-search-icon" />
          <input
            ref={searchInputRef}
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t("searchCategoriesPlaceholder")}
            aria-label={t("searchCategoriesPlaceholder")}
            className="categories-dialog-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              className="categories-dialog-search-clear"
              onClick={() => setSearchQuery("")}
              aria-label={t("closeCategoriesPanel")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* 18 Categories Grid (3 cols on desktop, 1 on mobile) */}
        <div className="categories-dialog-body">
          {filteredCategories.length === 0 ? (
            <div className="categories-dialog-empty">
              <p>{t("noCategoriesFound")}</p>
            </div>
          ) : (
            <div className="categories-dialog-grid">
              {filteredCategories.map((cat) => {
                const count = counts[cat.code] || 0;
                const isSelected = selectedCategory === cat.code;
                const isDisabled = count === 0;
                const tint = getCategoryTintDefinition(cat.code);
                const name = categoryName(cat, locale);
                const desc = categoryDescription(cat, locale);

                return (
                  <button
                    key={cat.id}
                    type="button"
                    disabled={isDisabled}
                    aria-disabled={isDisabled}
                    aria-pressed={isSelected}
                    onClick={() => handleSelect(cat, count)}
                    className={`category-dialog-item ${
                      isSelected ? "selected" : ""
                    } ${isDisabled ? "disabled" : ""}`}
                  >
                    {/* Item Top: Dot, Name, Count */}
                    <div className="category-dialog-item-top">
                      <div className="category-dialog-item-title-row">
                        <span
                          className="category-dialog-item-dot"
                          style={{ backgroundColor: tint.base }}
                          aria-hidden="true"
                        />
                        <span
                          className="category-dialog-item-name"
                          style={{
                            fontFamily:
                              locale === "ar"
                                ? "'Noto Naskh Arabic', sans-serif"
                                : "inherit",
                            letterSpacing: locale === "ar" ? 0 : undefined,
                          }}
                        >
                          {name}
                        </span>
                      </div>

                      {isSelected && (
                        <span className="category-dialog-item-check">
                          <Check size={14} />
                        </span>
                      )}
                    </div>

                    {/* Description (two lines clamped) */}
                    {desc && (
                      <p
                        className="category-dialog-item-desc"
                        style={{
                          fontFamily:
                            locale === "ar"
                              ? "'Noto Naskh Arabic', sans-serif"
                              : "inherit",
                        }}
                      >
                        {desc}
                      </p>
                    )}

                    {/* Job Count / Empty State Footer */}
                    <div className="category-dialog-item-footer">
                      <span
                        className={`category-dialog-count-pill ${
                          isDisabled ? "empty" : "active"
                        }`}
                        style={
                          !isDisabled
                            ? {
                                color: tint.text,
                                backgroundColor: tint.bg,
                                borderColor: tint.border,
                              }
                            : undefined
                        }
                      >
                        {formatJobCount(count)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

