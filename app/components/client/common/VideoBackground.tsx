import Image from "next/image";
import BackgroundVideo, { type VideoSources } from "./BackgroundVideo";

type Props = {
  poster: string;
  /** tiny blurred poster (data URL) painted until the poster loads */
  posterBlur?: string;
  video: VideoSources;
  /** above the fold: preload poster and video */
  priority?: boolean;
};

export default function VideoBackground({ poster, posterBlur, video, priority = false }: Props) {
  return (
    <>
      <Image
        src={poster}
        alt=""
        fill
        preload={priority}
        fetchPriority={priority ? "high" : undefined}
        sizes="100vw"
        placeholder={posterBlur ? "blur" : "empty"}
        blurDataURL={posterBlur}
        className="object-cover"
      />
      <BackgroundVideo video={video} priority={priority} />
    </>
  );
}
