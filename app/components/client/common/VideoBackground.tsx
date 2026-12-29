import Image from "next/image";
import BackgroundVideo, { type VideoSources } from "./BackgroundVideo";

type Props = {
  poster: string;
  video: VideoSources;
  /** above the fold: preload poster and video */
  priority?: boolean;
};

export default function VideoBackground({ poster, video, priority = false }: Props) {
  return (
    <>
      <Image src={poster} alt="" fill preload={priority} fetchPriority={priority ? "high" : undefined} sizes="100vw" className="object-cover" />
      <BackgroundVideo video={video} priority={priority} />
    </>
  );
}
