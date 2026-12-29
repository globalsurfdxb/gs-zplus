"use client";

import { useEffect } from "react";
import { useLenis } from "lenis/react";

// holds smooth scrolling while the intro plays; native scrolling is held by CSS (html[data-intro="play"])
export default function IntroScrollLock() {
  const lenis = useLenis();

  useEffect(() => {
    const root = document.documentElement;
    if (!lenis || root.dataset.intro !== "play") return;

    lenis.stop();
    const observer = new MutationObserver(() => {
      if (root.dataset.intro === "play") return;
      lenis.start();
      observer.disconnect();
    });
    observer.observe(root, { attributes: true, attributeFilter: ["data-intro"] });

    return () => {
      observer.disconnect();
      lenis.start();
    };
  }, [lenis]);

  return null;
}
