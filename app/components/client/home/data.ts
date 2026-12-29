import type { AboutData, CapitalData, CommitmentData, HeroData, InnovationData, SectorsData, SustainableData, CompaniesData, NewsData, PartnerData } from "./types";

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

// TODO: placeholder copy for sectors 2–5
export const sectorsData: SectorsData = {
  tagline: "Our Sectors",
  title: "Five sectors.<br /> One connected vision.",
  sectors: [
    {
      name: "Real Estate",
      image: "/assets/images/home/sectors/1.jpg",
      subtitle: "Investing in the future of spaces.",
      description:
        "We invest in residential and commercial real estate with the potential to redefine how people experience their surroundings. Our focus extends from development opportunities to AI-native buildings and technology-enabled assets that bring together intelligent operations, thoughtful design, and wellbeing. We see spaces becoming active participants in everyday life anticipating needs, adapting to routines, and supporting better living and working.",
      interests: ["AI-native residences", "Commercial developments", "Smart buildings", "Wellness-led communities", "Property technology"],
    },
    {
      name: "Hospitality",
      image: "/assets/images/home/sectors/2.jpg",
      subtitle: "Reimagining how people stay and gather.",
      description:
        "We invest in hospitality concepts that set new standards for how guests live, work, and connect while away. From hotels and branded residences to experience-led destinations, we back operators that pair distinctive design with intelligent service. We see hospitality becoming more personal, more seamless, and more meaningful for every guest.",
      interests: ["Hotels and resorts", "Branded residences", "Guest experience technology", "Food and beverage concepts", "Wellness destinations"],
    },
    {
      name: "Healthtech",
      image: "/assets/images/home/sectors/3.jpg",
      subtitle: "Advancing care through technology.",
      description:
        "We invest in companies making healthcare more accessible, preventive, and personal. Our focus spans digital health platforms, diagnostics, and data-driven care models that help clinicians and patients make better decisions. We see technology shifting healthcare from treating illness to sustaining long-term wellbeing.",
      interests: ["Digital health platforms", "Preventive care", "Diagnostics", "Longevity and wellness", "Health data and AI"],
    },
    {
      name: "Agentic AI",
      image: "/assets/images/home/sectors/4.jpg",
      subtitle: "Building intelligence that acts.",
      description:
        "We invest in AI systems that move beyond answering questions to completing work. Our focus is on autonomous agents and the infrastructure behind them, applied to real operational problems across industries. We see agentic AI becoming a core layer of how businesses run, decide, and scale.",
      interests: ["Autonomous agents", "Enterprise automation", "AI infrastructure", "Decision intelligence", "Vertical AI applications"],
    },
    {
      name: "Futuristic Deeptech",
      image: "/assets/images/home/sectors/5.jpg",
      subtitle: "Backing breakthroughs before they are obvious.",
      description:
        "We invest in foundational technologies with the potential to reshape entire industries. From advanced computing to robotics and new materials, we partner with founders working at the edge of science and engineering. We see today's research becoming tomorrow's infrastructure.",
      interests: ["Advanced computing", "Robotics", "New materials", "Energy technology", "Spatial computing"],
    },
  ],
};

export const innovationData: InnovationData = {
  tagline: "Innovation Across Sectors",
  title: "Connected opportunities. Greater possibilities.",
  subtitle: "Our sectors reinforce one another.",
  description:
    "<p>Agentic AI can power intelligent buildings and more responsive hospitality. Healthtech can inform new<br /> approaches to wellness-led environments. Deeptech can introduce the robotics, materials, and energy<br /> systems that make those environments possible.</p><p>We look for opportunities within each sector and at the intersections where new categories can emerge.</p>",
  image: "/assets/images/home/innovation/bg.jpg",
};

// TODO: placeholder descriptions for cards 1, 3 and 4
export const capitalData: CapitalData = {
  tagline: "Capital for Growth",
  title: "Capital for every defining chapter.",
  cards: [
    {
      title: "Venture Capital",
      subtitle: "Back the breakthrough.",
      description: "Partnering with founders at the earliest stages to turn bold ideas into category-defining companies.",
      image: "/assets/images/home/capital/cards/1.jpg",
      icon: "/assets/images/home/capital/icons/1.svg",
    },
    {
      title: "Growth Investments",
      subtitle: "Scale the potential.",
      description: "Supporting businesses as they expand their teams, capabilities, markets, and reach.",
      image: "/assets/images/home/capital/cards/2.jpg",
      icon: "/assets/images/home/capital/icons/2.svg",
    },
    {
      title: "Private Equity",
      subtitle: "Transform the established.",
      description: "Investing in proven businesses and working alongside management to unlock their next stage of growth.",
      image: "/assets/images/home/capital/cards/3.jpg",
      icon: "/assets/images/home/capital/icons/3.svg",
    },
    {
      title: "Venture Building",
      subtitle: "Create what is missing.",
      description: "Building new companies from the ground up where we see a gap in the market and the conviction to fill it.",
      image: "/assets/images/home/capital/cards/4.jpg",
      icon: "/assets/images/home/capital/icons/4.svg",
    },
  ],
};

export const sustainableData: SustainableData = {
  tagline: "Sustainable Value",
  title: "Bold ambition. Disciplined<br /> investment.",
  subtitle: "A compelling future must be supported by<br /> a credible business.",
  description:
    "<p>We evaluate opportunities through the strength of their teams,<br /> the importance of the problems they solve, their competitive<br /> advantages, and their path to sustainable economics. Our<br /> approach combines long-term thinking with clear milestones,<br /> active ownership, and accountability.</p>",
  pillars: [
    {
      icon: "/assets/images/home/sustainable/icons/1.svg",
      label: "We build with purpose",
      image: "/assets/images/home/sustainable/sustainable-bg.jpg",
    },
    {
      icon: "/assets/images/home/sustainable/icons/2.svg",
      label: "We invest with conviction",
      image: "/assets/images/home/sustainable/sustainable-bg-2.jpg",
    },
  ],
};

// TODO: confirm company page links
export const companiesData: CompaniesData = {
  tagline: "Our Companies",
  title: "The Businesses we Own.",
  companies: [
    {
      name: "Adroit Technology Co. L.L.C.",
      category: "Technology",
      image: "/assets/images/home/companies/1.jpg",
      logo: "/assets/images/home/companies/logos/1.png",
      link: "/companies/adroit-technology",
    },
    {
      name: "Reinvent AI Technology L.L.C.",
      category: "Technology",
      image: "/assets/images/home/companies/2.jpg",
      logo: "/assets/images/home/companies/logos/2.png",
      link: "/companies/reinvent-ai-technology",
    },
    {
      name: "Spacira Real Estate L.L.C",
      category: "Real Estate",
      image: "/assets/images/home/companies/3.jpg",
      logo: "/assets/images/home/companies/logos/3.png",
      link: "/companies/spacira-real-estate",
    },
  ],
};

// TODO: confirm article links; placeholder descriptions for items 2 and 3
export const newsData: NewsData = {
  tagline: "News & Group Updates",
  title: "Latest from ZPLUS",
  button: { label: "All Updates", link: "/news" },
  items: [
    {
      date: "2026-09-12",
      category: "Investment",
      title: "Supporting Innovation in a Connected World",
      description:
        "We invest in innovative businesses and technologies that strengthen connections, create new opportunities, and drive sustainable growth across industries and markets.",
      image: "/assets/images/home/news/1.jpg",
      link: "/news/supporting-innovation-in-a-connected-world",
    },
    {
      date: "2026-09-24",
      category: "Technology",
      title: "Investing in the Future of Smart Technology",
      description:
        "We back companies building intelligent systems, connected devices, and AI-driven platforms that make businesses more efficient and everyday experiences more seamless.",
      image: "/assets/images/home/news/2.jpg",
      link: "/news/investing-in-the-future-of-smart-technology",
    },
    {
      date: "2026-10-08",
      category: "Real Estate",
      title: "ZPLUS Expands Real Estate Investment Portfolio",
      description:
        "Our latest real estate investments focus on technology-enabled residential and commercial assets designed for long-term value, wellbeing, and intelligent operations.",
      image: "/assets/images/home/news/3.jpg",
      link: "/news/zplus-expands-real-estate-investment-portfolio",
    },
  ],
};

// TODO: confirm partnership link
export const partnerData: PartnerData = {
  tagline: "Partner with ZPLUS",
  title: "Let’s build what<br /> comes next.",
  points: [
    "For founders creating something new.",
    "For business owners ready for their next chapter.",
    "For partners who share a long-term vision.",
  ],
  description: "We welcome conversations with people turning ambitious ideas<br /> into meaningful businesses.",
  button: { label: "Discuss a Partnership", link: "/contact" },
  image: "/assets/images/home/partner/bg.jpg",
};
