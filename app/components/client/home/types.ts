import type { ButtonData } from "../common/PrimaryButton";
import type { VideoSources } from "../common/BackgroundVideo";

export type HeroData = {
  tagline: string;
  /** text or CMS HTML */
  title: string;
  button: ButtonData;
  poster: string;
  video: VideoSources;
};

export type AboutData = {
  /** text or CMS HTML, e.g. a highlighted span */
  title: string;
  subtitle: string;
  /** CMS editor HTML: <p>, <br>, etc. */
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
  /** CMS editor HTML: <p>, <br>, etc. */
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
  /** CMS editor HTML: <p>, <br>, etc. */
  description: string;
  image: string;
};
