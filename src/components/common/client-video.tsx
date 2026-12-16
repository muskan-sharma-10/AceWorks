"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { resolveVideoUrl } from "@/lib/media";
import { cn } from "@/lib/utils";

interface ClientVideoProps {
  src: string;
  poster: string;
  title: string;
  className?: string;
}

export function ClientVideo({
  src,
  poster,
  title,
  className,
}: ClientVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const resolvedSrc = resolveVideoUrl(src);
  const isMov = resolvedSrc.toLowerCase().split("?")[0].endsWith(".mov");

  const handlePlayClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Native controls remain accessible if autoplay with sound or codec playback is blocked
    });
  };

  return (
    <div
      className={cn(
        "relative aspect-[4/3] w-full overflow-hidden rounded-sm border border-forest/10 bg-forest-deep shadow-editorial",
        className
      )}
    >
      {hasError ? (
        <Image
          src={poster}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      ) : (
        <>
          <Image
            src={poster}
            alt={title}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={title}
            onLoadedData={() => setIsReady(true)}
            onCanPlay={() => setIsReady(true)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => setHasError(true)}
            className={cn(
              "relative z-10 h-full w-full object-cover transition-opacity duration-500",
              isReady || isPlaying ? "opacity-100" : "opacity-0"
            )}
          >
            <source
              src={resolvedSrc}
              type="video/mp4"
              onError={() => {
                if (!isMov) setHasError(true);
              }}
            />
            {isMov && (
              <source
                src={resolvedSrc}
                type="video/quicktime"
                onError={() => setHasError(true)}
              />
            )}
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlayClick}
              aria-label={`Play video: ${title}`}
              className="group absolute inset-0 z-20 flex items-center justify-center bg-forest-deep/20 transition-colors duration-300 hover:bg-forest-deep/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/40 bg-forest/90 text-white shadow-editorial transition-transform duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-forest-deep">
                <Play className="h-5 w-5 fill-current ml-0.5" />
              </span>
            </button>
          )}
        </>
      )}
    </div>
  );
}
