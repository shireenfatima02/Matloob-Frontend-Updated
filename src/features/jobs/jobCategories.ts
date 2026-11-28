// Snapshot of backend taxonomy categories. Replace with the API when a public categories endpoint exists.

import type { JobCategory, Job } from "../../types/jobs";

export type { JobCategory } from "../../types/jobs";

export const JOB_CATEGORIES: readonly JobCategory[] = [
  {
    id: "cat-event-management",
    code: "event-management",
    slug: "event_management",
    nameEn: "Event Management",
    nameAr: "إدارة الفعاليات",
    descriptionEn:
      "Core event-delivery staff covering ushers, guest flow, event operations, stage/backstage, lighting, AV, photography/video and production management.",
    descriptionAr:
      "كوادر تنفيذ الفعاليات الأساسية، وتشمل التنظيم وتدفق الضيوف وعمليات الفعالية والمنصة والكواليس والإضاءة والأنظمة السمعية والبصرية والتصوير وإدارة الإنتاج.",
    isActive: true,
    sortOrder: 1,
  },
  {
    id: "cat-talent-entertainment",
    code: "talent-entertainment",
    slug: "talent_entertainment",
    nameEn: "Talent & Entertainment",
    nameAr: "المواهب والترفيه",
    descriptionEn:
      "Public-facing talent for hosting, representing brands, speaking and entertainment.",
    descriptionAr:
      "مواهب تتعامل مباشرةً مع الجمهور في التقديم وتمثيل العلامات التجارية والتحدث والترفيه.",
    isActive: true,
    sortOrder: 2,
  },
  {
    id: "cat-security-safety",
    code: "security-safety",
    slug: "security_safety",
    nameEn: "Security & Safety",
    nameAr: "الأمن والسلامة",
    descriptionEn:
      "Licensed/trained security, crowd, medical, fire and HSE personnel.",
    descriptionAr:
      "كوادر مرخصة أو مدرّبة للأمن وإدارة الحشود والخدمات الطبية والسلامة من الحريق والصحة والسلامة والبيئة.",
    isActive: true,
    sortOrder: 3,
  },
  {
    id: "cat-logistics-transport",
    code: "logistics-transport",
    slug: "logistics_transport",
    nameEn: "Logistics & Transport",
    nameAr: "الخدمات اللوجستية والنقل",
    descriptionEn:
      "Movement of people, equipment, stock, vehicles, deliveries and warehousing.",
    descriptionAr:
      "إدارة حركة الأشخاص والمعدات والمخزون والمركبات والتسليمات والمستودعات.",
    isActive: true,
    sortOrder: 4,
  },
  {
    id: "cat-registration-ticketing",
    code: "registration-ticketing",
    slug: "registration_ticketing",
    nameEn: "Registration & Ticketing",
    nameAr: "التسجيل وإصدار التذاكر",
    descriptionEn:
      "Check-in, ticketing, accreditation, guest-list and credential operations.",
    descriptionAr:
      "عمليات تسجيل الوصول وإصدار التذاكر والاعتماد وإدارة قوائم الضيوف والتصاريح.",
    isActive: true,
    sortOrder: 5,
  },
  {
    id: "cat-protocol-vip",
    code: "protocol-vip",
    slug: "protocol_vip",
    nameEn: "Protocol & VIP",
    nameAr: "المراسم وكبار الشخصيات",
    descriptionEn:
      "Formal protocol and high-touch support for dignitaries, delegations, speakers and executives.",
    descriptionAr:
      "تنفيذ المراسم الرسمية وتقديم دعم رفيع المستوى لكبار الشخصيات والوفود والمتحدثين والتنفيذيين.",
    isActive: true,
    sortOrder: 6,
  },
  {
    id: "cat-production-technical",
    code: "production-technical",
    slug: "production_technical",
    nameEn: "Production & Technical",
    nameAr: "الإنتاج والخدمات التقنية",
    descriptionEn:
      "Specialist event infrastructure and technical services such as rigging, temporary power, specialist IT, drones and special effects.",
    descriptionAr:
      "خدمات متخصصة للبنية التحتية والتقنيات في الفعاليات، مثل التعليق الفني والطاقة المؤقتة وتقنية المعلومات المتخصصة والطائرات المسيّرة والمؤثرات الخاصة.",
    isActive: true,
    sortOrder: 7,
  },
  {
    id: "cat-creative-styling-content",
    code: "creative-styling-content",
    slug: "creative_styling_content",
    nameEn: "Creative, Styling & Content",
    nameAr: "الإبداع والتنسيق والمحتوى",
    descriptionEn:
      "Creative design, styling, content and visual experience specialists.",
    descriptionAr:
      "متخصصون في التصميم الإبداعي والتنسيق والمحتوى والتجربة البصرية.",
    isActive: true,
    sortOrder: 8,
  },
  {
    id: "cat-marketing-brand-activation",
    code: "marketing-brand-activation",
    slug: "marketing_brand_activation",
    nameEn: "Marketing & Brand Activation",
    nameAr: "التسويق وتفعيل العلامات التجارية",
    descriptionEn:
      "Field marketing, promotions, sampling, demonstrations, lead generation and research.",
    descriptionAr:
      "التسويق الميداني والترويج وتوزيع العينات والعروض التوضيحية واستقطاب العملاء المحتملين والبحوث.",
    isActive: true,
    sortOrder: 9,
  },
  {
    id: "cat-venue-facilities-cleaning",
    code: "venue-facilities-cleaning",
    slug: "venue_facilities_cleaning",
    nameEn: "Venue, Facilities & Cleaning",
    nameAr: "المواقع والمرافق والنظافة",
    descriptionEn:
      "Venue operations, maintenance, cleaning, waste and site support.",
    descriptionAr:
      "تشغيل المواقع وصيانتها ونظافتها وإدارة النفايات وتقديم الدعم الميداني.",
    isActive: true,
    sortOrder: 10,
  },
  {
    id: "cat-exhibition-build-decor-installation",
    code: "exhibition-build-decor-installation",
    slug: "exhibition_build_decor_installation",
    nameEn: "Exhibition Build, Decor & Installation",
    nameAr: "إنشاء المعارض والديكور والتركيب",
    descriptionEn:
      "Build and installation of booths, sets, signage, décor, flooring and temporary structures.",
    descriptionAr:
      "إنشاء وتركيب الأجنحة والمناظر واللافتات والديكور والأرضيات والمنشآت المؤقتة.",
    isActive: true,
    sortOrder: 11,
  },
  {
    id: "cat-technology-digital-event-support",
    code: "technology-digital-event-support",
    slug: "technology_digital_event_support",
    nameEn: "Technology & Digital Event Support",
    nameAr: "التقنية والدعم الرقمي للفعاليات",
    descriptionEn:
      "Event software, connectivity, devices, RFID/NFC, kiosks and hybrid-event support.",
    descriptionAr:
      "دعم برمجيات الفعاليات والاتصال والأجهزة وتقنيات RFID وNFC وأكشاك الخدمة والفعاليات الهجينة.",
    isActive: true,
    sortOrder: 12,
  },
  {
    id: "cat-language-accessibility",
    code: "language-accessibility",
    slug: "language_accessibility",
    nameEn: "Language & Accessibility",
    nameAr: "اللغات وإتاحة الوصول",
    descriptionEn:
      "Multilingual interpretation/translation and inclusive attendee support.",
    descriptionAr:
      "الترجمة الشفهية والتحريرية متعددة اللغات، وتقديم دعم شامل وميسّر للحضور.",
    isActive: true,
    sortOrder: 13,
  },
  {
    id: "cat-sports-games-activities",
    code: "sports-games-activities",
    slug: "sports_games_activities",
    nameEn: "Sports, Games & Activities",
    nameAr: "الرياضة والألعاب والأنشطة",
    descriptionEn:
      "Sports, fitness, competition, recreation and team-building personnel.",
    descriptionAr:
      "كوادر الرياضة واللياقة والمسابقات والأنشطة الترفيهية وبناء الفرق.",
    isActive: true,
    sortOrder: 14,
  },
  {
    id: "cat-kids-family-entertainment",
    code: "kids-family-entertainment",
    slug: "kids_family_entertainment",
    nameEn: "Kids & Family Entertainment",
    nameAr: "ترفيه الأطفال والعائلات",
    descriptionEn:
      "Child-focused activities, entertainment, childcare and kids-zone operations.",
    descriptionAr:
      "أنشطة وترفيه ورعاية مخصصة للأطفال وتشغيل مناطق الأطفال.",
    isActive: true,
    sortOrder: 15,
  },
  {
    id: "cat-retail-merchandising",
    code: "retail-merchandising",
    slug: "retail_merchandising",
    nameEn: "Retail & Merchandising",
    nameAr: "البيع بالتجزئة وعرض المنتجات",
    descriptionEn:
      "Pop-up retail, merchandise sales, stock and visual merchandising.",
    descriptionAr:
      "تشغيل متاجر التجزئة المؤقتة وبيع المنتجات وإدارة المخزون والعرض البصري.",
    isActive: true,
    sortOrder: 16,
  },
  {
    id: "cat-administration-back-office",
    code: "administration-back-office",
    slug: "administration_back_office",
    nameEn: "Administration & Back Office",
    nameAr: "الإدارة والأعمال المساندة",
    descriptionEn:
      "Administrative, staffing, vendor, support and reporting roles.",
    descriptionAr:
      "وظائف الإدارة والتوظيف وإدارة الموردين والدعم وإعداد التقارير.",
    isActive: true,
    sortOrder: 17,
  },
  {
    id: "cat-specialist-event-services",
    code: "specialist-event-services",
    slug: "specialist_event_services",
    nameEn: "Specialist Event Services",
    nameAr: "خدمات الفعاليات المتخصصة",
    descriptionEn:
      "Conference, wedding, awards, sponsorship and sustainability specialists.",
    descriptionAr:
      "متخصصون في المؤتمرات وحفلات الزفاف والجوائز والرعاية والاستدامة.",
    isActive: true,
    sortOrder: 18,
  },
] as const;

const CATEGORY_MAP = new Map<string, JobCategory>(
  JOB_CATEGORIES.map((c) => [c.code.toLowerCase(), c]),
);

/**
 * Returns category matching the given code (case-insensitive).
 */
export function getCategoryByCode(
  code: string | null | undefined,
): JobCategory | undefined {
  if (!code) return undefined;
  return CATEGORY_MAP.get(code.trim().toLowerCase());
}

/**
 * Returns localized category name for the given locale.
 */
export function categoryName(
  category: JobCategory | undefined | null,
  locale: "en" | "ar",
): string {
  if (!category) return "";
  return locale === "ar" ? category.nameAr : category.nameEn;
}

/**
 * Returns localized category description for the given locale.
 */
export function categoryDescription(
  category: JobCategory | undefined | null,
  locale: "en" | "ar",
): string {
  if (!category) return "";
  return (locale === "ar" ? category.descriptionAr : category.descriptionEn) || "";
}

/**
 * Returns all active categories sorted by sortOrder.
 */
export function activeCategories(): readonly JobCategory[] {
  return JOB_CATEGORIES.filter((c) => c.isActive).slice().sort(
    (a, b) => a.sortOrder - b.sortOrder,
  );
}

/**
 * Normalizes Arabic text:
 * - Strips all tashkeel / diacritics
 * - Normalizes variants of alif (أ, إ, آ, ٱ) to plain alif (ا)
 * - Trims and lowercases
 */
export function normalizeArabic(text: string | null | undefined): string {
  if (!text) return "";
  return text
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .trim()
    .toLowerCase();
}

/**
 * Checks whether a category matches a search query across both English and Arabic.
 */
export function matchesCategorySearch(
  category: JobCategory,
  query: string,
): boolean {
  if (!query || !query.trim()) return true;
  const q = normalizeArabic(query);
  const nameEn = normalizeArabic(category.nameEn);
  const nameAr = normalizeArabic(category.nameAr);
  const descEn = normalizeArabic(category.descriptionEn ?? "");
  const descAr = normalizeArabic(category.descriptionAr ?? "");
  return (
    nameEn.includes(q) ||
    nameAr.includes(q) ||
    descEn.includes(q) ||
    descAr.includes(q)
  );
}

/**
 * Counts open jobs per category code.
 */
export function countOpenJobsPerCategory(
  jobs: readonly Job[],
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const cat of JOB_CATEGORIES) {
    counts[cat.code] = 0;
  }
  for (const job of jobs) {
    if (job.status === "open" && job.categoryCode) {
      const code = job.categoryCode.toLowerCase();
      counts[code] = (counts[code] || 0) + 1;
    }
  }
  return counts;
}

/**
 * Validates a category code from URL search param.
 * Returns the valid active category code, or null if unknown/inactive.
 */
export function parseCategoryParam(
  param: string | null | undefined,
): string | null {
  if (!param) return null;
  const cat = getCategoryByCode(param);
  if (!cat || !cat.isActive) return null;
  return cat.code;
}
