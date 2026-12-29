// TODO: confirm social URLs, phone number and page links (all "#" for now; path only marks the active item)
export const footerData = {
  address: "Rise Tower, Al Thanayah First -<br /> Barsha Heights Dubai",
  phone: "+971 12345678",
  email: "director@zplusequity.com",
  socials: [
    { label: "Instagram", icon: "/assets/icons/socials/insta.svg", link: "#" },
    { label: "LinkedIn", icon: "/assets/icons/socials/ln.svg", link: "#" },
    { label: "Facebook", icon: "/assets/icons/socials/fb.svg", link: "#" },
  ],
  /** two columns of four, read top to bottom */
  nav: [
    { label: "Home", link: "#", path: "/" },
    { label: "About", link: "#" },
    { label: "Investments", link: "#" },
    { label: "Governance", link: "#" },
    { label: "Our Companies", link: "#" },
    { label: "Our Approach", link: "#" },
    { label: "Insights", link: "#" },
    { label: "Contact", link: "#" },
  ],
  legal: [
    { label: "Privacy policy", link: "#" },
    { label: "Terms & conditions", link: "#" },
    { label: "Terms of service", link: "#" },
  ],
  copyright: "©2026 ZPlus Equity. All rights reserved.",
};
