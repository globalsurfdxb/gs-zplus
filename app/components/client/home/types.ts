import type { ButtonData } from "../common/PrimaryButton";
import type { VideoSources } from "../common/BackgroundVideo";

export type HeroData = {
  /** home intro: words either side of the opening window */
  introWords: [string, string];
  /** tiny blurred poster (data URL) shown until the real poster loads */
  posterBlur?: string;
  tagline: string;
  /** text or CMS HTML */
  title: string;
  button: ButtonData;
  poster: string;
  video: VideoSources;
};

export type AboutData = {
  /** text or CMS HTML */
  title: string;
  subtitle: string;
  /** CMS HTML */
  description: string;
  sectors: { icon: string; label: string; link?: string }[];
  button: ButtonData;
};

export type CommitmentData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  /** text or CMS HTML */
  subtitle: string;
  /** CMS HTML */
  description: string;
  poster: string;
  video: VideoSources;
};

export type Sector = {
  name: string;
  image: string;
  subtitle: string;
  description: string;
  interests: string[];
};

export type SectorsData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  sectors: Sector[];
};

export type InnovationData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  subtitle: string;
  /** CMS HTML */
  description: string;
  image: string;
};

export type CapitalCard = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  icon: string;
};

export type CapitalData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  cards: CapitalCard[];
};

export type SustainableData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  /** text or CMS HTML */
  subtitle: string;
  /** CMS HTML */
  description: string;
  /** each pillar swaps in its own background image while active */
  pillars: { icon: string; label: string; image: string }[];
};

export type Company = {
  name: string;
  category: string;
  image: string;
  logo: string;
  link: string;
};

export type CompaniesData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  companies: Company[];
};

export type NewsItem = {
  /** ISO date, e.g. 2026-09-12 */
  date: string;
  category: string;
  title: string;
  /** revealed when the row is hovered */
  description: string;
  image: string;
  link: string;
};

export type NewsData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  button: ButtonData;
  items: NewsItem[];
};

export type PartnerData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  points: string[];
  /** text or CMS HTML */
  description: string;
  button: ButtonData;
  image: string;
};
