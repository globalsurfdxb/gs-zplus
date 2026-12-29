"use client";

import { useEffect, useRef } from "react";

export type VideoSources = {
  mp4: string;
  /** smaller file; falls back to mp4 */
  av1?: string;
  /** below 768px */
  mobileMp4?: string;
  mobileAv1?: string;
};

const MOBILE = "(max-width: 767px)";
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';
const MP4 = "video/mp4";

export default function BackgroundVideo({ video, priority = false }: { video: VideoSources; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // reduced motion keeps the poster
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "200px 0px" },
    );
    // videos wait for the home intro, so decoding never competes with its animation
    const root = document.documentElement;
    let wait: MutationObserver | undefined;
    if (root.dataset.intro === "play") {
      wait = new MutationObserver(() => {
        if (root.dataset.intro === "play") return;
        wait?.disconnect();
        observer.observe(el);
      });
      wait.observe(root, { attributes: true, attributeFilter: ["data-intro"] });
    } else {
      observer.observe(el);
    }

    return () => {
      wait?.disconnect();
      observer.disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      onPlaying={(e) => {
        e.currentTarget.dataset.playing = "true";
      }}
      className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-1000 ease-[cubic-bezier(0.45,0,0.55,1)] data-[playing=true]:opacity-100"
      muted
      loop
      playsInline
      preload={priority ? "auto" : "none"}
      aria-hidden
    >
      {/* first supported source wins */}
      {video.mobileAv1 && <source src={video.mobileAv1} type={AV1} media={MOBILE} />}
      {video.mobileMp4 && <source src={video.mobileMp4} type={MP4} media={MOBILE} />}
      {video.av1 && <source src={video.av1} type={AV1} />}
      <source src={video.mp4} type={MP4} />
    </video>
  );
}
