export type Section = {
  heading: string;
  paragraphs: string[];
};

export type Screenshot = {
  file: string;
  description: string;
};

export type Question = {
  question: string;
  answer: string;
};

export type App = {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  description: string;
  icon: string;
  theme?: "ink" | "playful";
  eyebrow?: string;
  heroImage?: string;
  features: string[];
  screenshots: Screenshot[];
  playStoreUrl?: string;
  appStoreUrl?: string;
  notes: string;
  questions: Question[];
  privacyDate: string;
  privacyIntro: string;
  privacySections: Section[];
  termsDate?: string;
  termsIntro?: string;
  termsSections?: Section[];
};

export type AppListing = Pick<App, "slug" | "name" | "tagline" | "icon" | "theme" | "termsSections"> & {
  cardLabel?: string;
  cardWord?: string;
};
