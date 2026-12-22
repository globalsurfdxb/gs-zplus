import type { AboutData, CommitmentData, HeroData } from "./types";

export const heroData: HeroData = {
  tagline: "Holding and Investment Company",
  title: "Investing in the Extraordinary.",
  button: { label: "Explore Our Investments", link: "/investments" },
  poster: "/assets/images/home/hero/hero-poster.webp",
  video: {
    av1: "/assets/videos/home/hero/hero-av1.mp4",
    mp4: "/assets/videos/home/hero/hero.mp4",
    mobileMp4: "/assets/videos/home/hero/hero-mobile.mp4",
    mobileAv1: "/assets/videos/home/hero/hero-av1-mobile.mp4",
  },
};

export const aboutData: AboutData = {
  title: 'Building what <span class="text-primary">comes next.</span>',
  subtitle:
    "We invest in visionary founders, transformative technologies, and businesses shaping the future of how we live, work, travel, and stay well.",
  description:
    "<p>Across real estate, hospitality, healthtech, agentic AI, and deeptech, we<br /> combine capital with entrepreneurial conviction to build<br /> enduring companies.</p>",
  sectors: [
    { icon: "/assets/images/home/about/1.svg", label: "Venture Capital" },
    { icon: "/assets/images/home/about/2.svg", label: "Private Equity" },
    { icon: "/assets/images/home/about/3.svg", label: "Venture Building" },
  ],
  button: { label: "Explore Our Investments", link: "/investments" },
};

export const commitmentData: CommitmentData = {
  tagline: "Our Commitment",
  title: "A vision beyond<br /> the present.",
  subtitle: "The future takes shape through the<br /> businesses we choose to build today.",
  description:
    "<p>Zplus is an investment company focused on opportunities where<br /> technology, physical environments, and human progress intersect.<br /> We back emerging companies, invest in established businesses, and<br /> create new ventures. Our ambition is to help bold ideas become<br /> commercially strong businesses with lasting relevance.<br /> We think long term, act with conviction, and work alongside the people<br /> building the next generation of industry leaders.</p>",
  poster: "/assets/images/home/commitment/commitment-poster.webp",
  video: {
    mp4: "/assets/videos/home/commitment/commitment.mp4",
    mobileMp4: "/assets/videos/home/commitment/commitment-mobile.mp4",
  },
};
