"use client";

import { useEffect, useRef } from "react";
import type HlsType from "hls.js";

interface HlsVideoPlayerProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  playsInline?: boolean;
}

export default function HlsVideoPlayer({
  src,
  className,
  autoPlay = true,
  muted = true,
  loop = true,
  playsInline = true,
}: HlsVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || typeof window === "undefined") return;

    let hls: HlsType | null = null;

    const initHls = async () => {
      const HlsModule = await import("hls.js");
      const Hls = HlsModule.default;

      if (Hls.isSupported()) {
        // Use HLS.js for browsers that don't support native HLS
        hls = new Hls({
          enableWorker: true,
          lowLatencyMode: true,
        });
        hls.loadSource(src);
        hls.attachMedia(video);
      } else if (video.canPlayType("application/vnd.apple.mpegurl")) {
        // Native HLS support (Safari)
        video.src = src;
      }
    };

    initHls();

    return () => {
      if (hls) {
        hls.destroy();
      }
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay={autoPlay}
      muted={muted}
      loop={loop}
      playsInline={playsInline}
      style={{ objectFit: "cover" }}
    />
  );
}
