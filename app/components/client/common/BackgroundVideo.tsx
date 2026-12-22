"use client";

import { useEffect, useRef } from "react";

export type VideoSources = {
  /** H.264 MP4, plays everywhere */
  mp4: string;
  /** AV1 MP4: same quality at a far smaller size; browsers without AV1 fall back to mp4 */
  av1?: string;
  /** served below 768px */
  mobileMp4?: string;
  mobileAv1?: string;
};

const MOBILE = "(max-width: 767px)";
const AV1 = 'video/mp4; codecs="av01.0.08M.08"';
const MP4 = "video/mp4";

// background video: loads and plays only while on screen, fades in over the poster once frames arrive
export default function BackgroundVideo({ video, priority = false }: { video: VideoSources; priority?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // reduced motion keeps the still poster
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      // start loading a little before it scrolls in
      { rootMargin: "200px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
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
      {/* the browser takes the first source whose media and type it supports */}
      {video.mobileAv1 && <source src={video.mobileAv1} type={AV1} media={MOBILE} />}
      {video.mobileMp4 && <source src={video.mobileMp4} type={MP4} media={MOBILE} />}
      {video.av1 && <source src={video.av1} type={AV1} />}
      <source src={video.mp4} type={MP4} />
    </video>
  );
}
