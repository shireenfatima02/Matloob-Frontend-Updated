export type JobTag = "new" | "closing_soon" | "licence_needed" | "urgent";

export type PayBasis = "day" | "hour" | "project" | "undisclosed";

export interface JobCategory {
  id: string;
  code: string;
  slug: string;
  nameEn: string;
  nameAr: string;
  descriptionEn?: string | null;
  descriptionAr?: string | null;
  isActive: boolean;
  sortOrder: number;
}

export interface JobEvent {
  id: string;
  nameEn: string;
  nameAr: string;
}

export interface Job {
  id: string;
  slug: string;
  titleEn: string;
  titleAr: string;
  categoryCode: string;
  event: JobEvent;
  industryEn: string;
  industryAr: string;
  roleEn: string;
  roleAr: string;
  cityEn: string;
  cityAr: string;
  regionEn: string;
  regionAr: string;
  countryEn: string;
  countryAr: string;
  exactVenueEn?: string;
  exactVenueAr?: string;
  postedAt: string;
  applicationDeadline: string;
  startDate: string;
  endDate: string;
  positions: number;
  durationEn: string;
  durationAr: string;
  hoursEn: string;
  hoursAr: string;
  payBasis: PayBasis;
  payAmount?: number;
  currency: "SAR";
  tag?: JobTag;
  status: "open" | "closed";
  licenceRequired?: boolean;
  licenceNameEn?: string;
  licenceNameAr?: string;
  overviewEn: string;
  overviewAr: string;
  responsibilitiesEn: string[];
  responsibilitiesAr: string[];
  requiredSkillsEn: string[];
  requiredSkillsAr: string[];
  preferredCandidateEn: string;
  preferredCandidateAr: string;
  keySkillsEn: string[];
  keySkillsAr: string[];
  experienceEn: string;
  experienceAr: string;
  certificationsEn: string[];
  certificationsAr: string[];
  preferredLanguageEn: string;
  preferredLanguageAr: string;
  preferredNationalityEn: string;
  preferredNationalityAr: string;
}
