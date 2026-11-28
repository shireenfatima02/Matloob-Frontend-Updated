import type { MessageKey } from "../i18n/messages";
// Display examples only. These are not API reference data or backend responses.
export const roles: {
  value: string;
  label: MessageKey;
  description: MessageKey;
}[] = [
  { value: "event", label: "roleEvent", description: "roleEventDesc" },
  { value: "hospitality", label: "roleHost", description: "roleHostDesc" },
  { value: "data", label: "roleData", description: "roleDataDesc" },
  { value: "guest", label: "roleGuest", description: "roleGuestDesc" },
  {
    value: "logistics",
    label: "roleLogistics",
    description: "roleLogisticsDesc",
  },
  {
    value: "registration",
    label: "roleRegistration",
    description: "roleRegistrationDesc",
  },
];
export const countries: MessageKey[] = ["saudi", "uae", "egypt"];
export const locations: Record<
  string,
  { region: MessageKey; cities: MessageKey[] }[]
> = {
  saudi: [
    { region: "riyadh", cities: ["riyadh"] },
    { region: "makkah", cities: ["makkah", "jeddah"] },
  ],
  uae: [{ region: "abuDhabi", cities: ["abuDhabi"] }],
  egypt: [{ region: "cairo", cities: ["cairo"] }],
};
export const educationLevels: MessageKey[] = [
  "secondary",
  "diploma",
  "bachelor",
  "master",
];
export const languageOptions: MessageKey[] = [
  "arabic",
  "english",
  "hindi",
  "urdu",
];
export const proficiencyOptions: MessageKey[] = [
  "basic",
  "intermediate",
  "advanced",
  "fluent",
];

export const selectedFileExample = {
  name: "credential-preview.pdf",
  size: 240 * 1024,
};
