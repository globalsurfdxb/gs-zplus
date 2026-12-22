import Image from "next/image";
import BackgroundVideo, { type VideoSources } from "./BackgroundVideo";

type Props = {
  poster: string;
  video: VideoSources;
  /** above the fold (hero): poster preloads as LCP and the video loads straight away */
  priority?: boolean;
};

// poster paints first; the video fades in over it once playing
export default function VideoBackground({ poster, video, priority = false }: Props) {
  return (
    <>
      <Image src={poster} alt="" fill priority={priority} quality={80} sizes="100vw" className="object-cover" />
      <BackgroundVideo video={video} priority={priority} />
    </>
  );
}
