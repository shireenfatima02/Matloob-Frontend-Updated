import { describe, it, expect } from "vitest";
import {
  JOB_CATEGORIES,
  getCategoryByCode,
  categoryName,
  categoryDescription,
  activeCategories,
  normalizeArabic,
  matchesCategorySearch,
  countOpenJobsPerCategory,
  parseCategoryParam,
} from "./jobCategories";
import type { Job } from "../../types/jobs";

describe("jobCategories taxonomy snapshot & helpers", () => {
  it("contains all 18 categories with exact taxonomy fields", () => {
    expect(JOB_CATEGORIES.length).toBe(18);

    JOB_CATEGORIES.forEach((cat) => {
      expect(cat.id).toBeDefined();
      expect(typeof cat.id).toBe("string");
      expect(cat.code).toBeDefined();
      expect(typeof cat.code).toBe("string");
      expect(cat.slug).toBeDefined();
      expect(typeof cat.slug).toBe("string");
      expect(cat.nameEn).toBeDefined();
      expect(cat.nameEn.trim().length).toBeGreaterThan(0);
      expect(cat.nameAr).toBeDefined();
      expect(cat.nameAr.trim().length).toBeGreaterThan(0);
      expect(cat.descriptionEn).toBeDefined();
      expect(cat.descriptionAr).toBeDefined();
      expect(typeof cat.isActive).toBe("boolean");
      expect(typeof cat.sortOrder).toBe("number");
    });
  });

  describe("getCategoryByCode", () => {
    it("finds categories by code case-insensitively and with trimming", () => {
      const eventMgmt = getCategoryByCode("event-management");
      expect(eventMgmt).toBeDefined();
      expect(eventMgmt?.nameEn).toBe("Event Management");

      const upper = getCategoryByCode("EVENT-MANAGEMENT");
      expect(upper).toEqual(eventMgmt);

      const trimmed = getCategoryByCode("  event-management  ");
      expect(trimmed).toEqual(eventMgmt);
    });

    it("returns undefined for unknown, null, or empty category codes", () => {
      expect(getCategoryByCode("non-existent-code")).toBeUndefined();
      expect(getCategoryByCode(null)).toBeUndefined();
      expect(getCategoryByCode(undefined)).toBeUndefined();
      expect(getCategoryByCode("")).toBeUndefined();
      expect(getCategoryByCode("   ")).toBeUndefined();
    });
  });

  describe("categoryName & categoryDescription", () => {
    it("returns localized name and description according to active locale", () => {
      const cat = getCategoryByCode("protocol-vip");
      expect(cat).toBeDefined();

      expect(categoryName(cat, "en")).toBe("Protocol & VIP");
      expect(categoryName(cat, "ar")).toBe("المراسم وكبار الشخصيات");

      expect(categoryDescription(cat, "en")).toContain("Formal protocol");
      expect(categoryDescription(cat, "ar")).toContain("المراسم الرسمية");
    });

    it("returns empty string gracefully for null or undefined categories", () => {
      expect(categoryName(null, "en")).toBe("");
      expect(categoryName(undefined, "ar")).toBe("");
      expect(categoryDescription(null, "en")).toBe("");
      expect(categoryDescription(undefined, "ar")).toBe("");
    });
  });

  describe("activeCategories", () => {
    it("returns only active categories sorted by sortOrder", () => {
      const active = activeCategories();
      expect(active.length).toBeGreaterThan(0);
      active.forEach((cat) => expect(cat.isActive).toBe(true));

      for (let i = 0; i < active.length - 1; i++) {
        expect(active[i].sortOrder).toBeLessThanOrEqual(active[i + 1].sortOrder);
      }
    });
  });

  describe("Arabic search normalization (normalizeArabic & matchesCategorySearch)", () => {
    it("strips Arabic diacritics (tashkeel)", () => {
      const withTashkeel = "إِدَارَةُ الفَعَالِيَاتِ";
      const normalized = normalizeArabic(withTashkeel);
      // Diacritics removed and alif with hamza normalized to plain alif
      expect(normalized).toBe("ادارة الفعاليات");
    });

    it("normalizes alif variations (أ, إ, آ, ٱ) to plain alif (ا)", () => {
      expect(normalizeArabic("أمن")).toBe("امن");
      expect(normalizeArabic("إدارة")).toBe("ادارة");
      expect(normalizeArabic("آلات")).toBe("الات");
      expect(normalizeArabic("ٱستقبال")).toBe("استقبال");
    });

    it("matches bilingual search queries across Arabic and English", () => {
      const cat = getCategoryByCode("event-management")!;

      // English search
      expect(matchesCategorySearch(cat, "Event")).toBe(true);
      expect(matchesCategorySearch(cat, "management")).toBe(true);
      expect(matchesCategorySearch(cat, "ushers")).toBe(true); // in English description

      // Arabic search with various alifs
      expect(matchesCategorySearch(cat, "ادارة")).toBe(true); // without hamza
      expect(matchesCategorySearch(cat, "إدارة")).toBe(true); // with hamza
      expect(matchesCategorySearch(cat, "فعاليات")).toBe(true);
      expect(matchesCategorySearch(cat, "تنظيم")).toBe(true); // in Arabic description

      // Negative check
      expect(matchesCategorySearch(cat, "software-developer-unrelated")).toBe(false);
    });
  });

  describe("countOpenJobsPerCategory", () => {
    it("correctly counts open jobs and sets zero for empty categories", () => {
      const sampleJobs: Job[] = [
        {
          id: "1",
          slug: "job-1",
          titleEn: "Job 1",
          titleAr: "وظيفة 1",
          categoryCode: "event-management",
          event: { id: "e1", nameEn: "E1", nameAr: "ف1" },
          industryEn: "Ind",
          industryAr: "صناعة",
          roleEn: "Role",
          roleAr: "دور",
          cityEn: "Riyadh",
          cityAr: "الرياض",
          regionEn: "Reg",
          regionAr: "منطقة",
          countryEn: "SA",
          countryAr: "السعودية",
          postedAt: new Date().toISOString(),
          applicationDeadline: new Date().toISOString(),
          startDate: new Date().toISOString(),
          endDate: new Date().toISOString(),
          positions: 1,
          durationEn: "1 day",
          durationAr: "يوم",
          hoursEn: "8h",
          hoursAr: "٨ ساعات",
          payBasis: "day",
          currency: "SAR",
          status: "open",
          overviewEn: "",
          overviewAr: "",
          responsibilitiesEn: [],
          responsibilitiesAr: [],
          requiredSkillsEn: [],
          requiredSkillsAr: [],
          preferredCandidateEn: "",
          preferredCandidateAr: "",
          keySkillsEn: [],
          keySkillsAr: [],
          experienceEn: "",
          experienceAr: "",
          certificationsEn: [],
          certificationsAr: [],
          preferredLanguageEn: "",
          preferredLanguageAr: "",
          preferredNationalityEn: "",
          preferredNationalityAr: "",
        },
        {
          id: "2",
          slug: "job-2",
          titleEn: "Job 2",
          titleAr: "وظيفة 2",
          categoryCode: "event-management",
          event: { id: "e1", nameEn: "E1", nameAr: "ف1" },
          industryEn: "Ind",
          industryAr: "صناعة",
          roleEn: "Role",
          roleAr: "دور",
          cityEn: "Riyadh",
          cityAr: "الرياض",
          regionEn: "Reg",
          regionAr: "منطقة",
          countryEn: "SA",
          countryAr: "السعودية",
          postedAt: new Date().toISOString(),
          applicationDeadline: new Date().toISOString(),
          startDate: new Date().toISOString(),
          endDate: new Date().toISOString(),
          positions: 2,
          durationEn: "2 days",
          durationAr: "يومان",
          hoursEn: "8h",
          hoursAr: "٨ ساعات",
          payBasis: "day",
          currency: "SAR",
          status: "open",
          overviewEn: "",
          overviewAr: "",
          responsibilitiesEn: [],
          responsibilitiesAr: [],
          requiredSkillsEn: [],
          requiredSkillsAr: [],
          preferredCandidateEn: "",
          preferredCandidateAr: "",
          keySkillsEn: [],
          keySkillsAr: [],
          experienceEn: "",
          experienceAr: "",
          certificationsEn: [],
          certificationsAr: [],
          preferredLanguageEn: "",
          preferredLanguageAr: "",
          preferredNationalityEn: "",
          preferredNationalityAr: "",
        },
        {
          id: "3",
          slug: "job-3",
          titleEn: "Job 3 (Closed)",
          titleAr: "وظيفة 3 (مغلقة)",
          categoryCode: "event-management",
          event: { id: "e1", nameEn: "E1", nameAr: "ف1" },
          industryEn: "Ind",
          industryAr: "صناعة",
          roleEn: "Role",
          roleAr: "دور",
          cityEn: "Riyadh",
          cityAr: "الرياض",
          regionEn: "Reg",
          regionAr: "منطقة",
          countryEn: "SA",
          countryAr: "السعودية",
          postedAt: new Date().toISOString(),
          applicationDeadline: new Date().toISOString(),
          startDate: new Date().toISOString(),
          endDate: new Date().toISOString(),
          positions: 1,
          durationEn: "1 day",
          durationAr: "يوم",
          hoursEn: "8h",
          hoursAr: "٨ ساعات",
          payBasis: "day",
          currency: "SAR",
          status: "closed", // Should not be counted as open!
          overviewEn: "",
          overviewAr: "",
          responsibilitiesEn: [],
          responsibilitiesAr: [],
          requiredSkillsEn: [],
          requiredSkillsAr: [],
          preferredCandidateEn: "",
          preferredCandidateAr: "",
          keySkillsEn: [],
          keySkillsAr: [],
          experienceEn: "",
          experienceAr: "",
          certificationsEn: [],
          certificationsAr: [],
          preferredLanguageEn: "",
          preferredLanguageAr: "",
          preferredNationalityEn: "",
          preferredNationalityAr: "",
        },
        {
          id: "4",
          slug: "job-4",
          titleEn: "Job 4",
          titleAr: "وظيفة 4",
          categoryCode: "production-technical",
          event: { id: "e1", nameEn: "E1", nameAr: "ف1" },
          industryEn: "Ind",
          industryAr: "صناعة",
          roleEn: "Role",
          roleAr: "دور",
          cityEn: "Riyadh",
          cityAr: "الرياض",
          regionEn: "Reg",
          regionAr: "منطقة",
          countryEn: "SA",
          countryAr: "السعودية",
          postedAt: new Date().toISOString(),
          applicationDeadline: new Date().toISOString(),
          startDate: new Date().toISOString(),
          endDate: new Date().toISOString(),
          positions: 1,
          durationEn: "1 day",
          durationAr: "يوم",
          hoursEn: "8h",
          hoursAr: "٨ ساعات",
          payBasis: "day",
          currency: "SAR",
          status: "open",
          overviewEn: "",
          overviewAr: "",
          responsibilitiesEn: [],
          responsibilitiesAr: [],
          requiredSkillsEn: [],
          requiredSkillsAr: [],
          preferredCandidateEn: "",
          preferredCandidateAr: "",
          keySkillsEn: [],
          keySkillsAr: [],
          experienceEn: "",
          experienceAr: "",
          certificationsEn: [],
          certificationsAr: [],
          preferredLanguageEn: "",
          preferredLanguageAr: "",
          preferredNationalityEn: "",
          preferredNationalityAr: "",
        },
      ];

      const counts = countOpenJobsPerCategory(sampleJobs);
      expect(counts["event-management"]).toBe(2);
      expect(counts["production-technical"]).toBe(1);
      expect(counts["talent-entertainment"]).toBe(0);
      expect(counts["security-safety"]).toBe(0);
    });
  });

  describe("parseCategoryParam", () => {
    it("returns valid active category code when matched", () => {
      expect(parseCategoryParam("event-management")).toBe("event-management");
      expect(parseCategoryParam("EVENT-MANAGEMENT")).toBe("event-management");
      expect(parseCategoryParam("protocol-vip")).toBe("protocol-vip");
    });

    it("returns null for unknown, inactive, or invalid parameters", () => {
      expect(parseCategoryParam("unknown-category")).toBeNull();
      expect(parseCategoryParam("")).toBeNull();
      expect(parseCategoryParam(null)).toBeNull();
      expect(parseCategoryParam(undefined)).toBeNull();
    });
  });
});

