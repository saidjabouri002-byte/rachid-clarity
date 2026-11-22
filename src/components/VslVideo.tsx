"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import clsx from "clsx";

type Props = {
  src: string;
  poster?: string;
  label: string;
  duration?: string;
  placeholder: string;
  className?: string;
};

function toEmbedUrl(src: string): string | null {
  const yt = src.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1&rel=0&modestbranding=1`;
  const vimeo = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1`;
  return null;
}

export function VslVideo({ src, poster, label, duration, placeholder, className }: Props) {
  const [playing, setPlaying] = useState(false);
  const embed = src ? toEmbedUrl(src) : null;
  const hasVideo = Boolean(src);

  return (
    <div
      className={clsx(
        "relative w-full overflow-hidden rounded-[20px] bg-[#0f1020] p-1.5 shadow-[0_30px_80px_-30px_rgba(37,99,255,.55),0_0_0_1px_rgba(16,24,40,.08)]",
        className,
      )}
    >
      <div className="relative aspect-video w-full overflow-hidden rounded-[15px] bg-gradient-to-br from-[#1b1d3a] via-[#232a6b] to-[#3b2a8f]">
        {playing && embed ? (
          <iframe
            src={embed}
            title={label}
            className="absolute inset-0 h-full w-full"
            allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
          />
        ) : playing && hasVideo ? (
          <video src={src} poster={poster || undefined} className="absolute inset-0 h-full w-full object-cover" controls autoPlay playsInline />
        ) : (
          <button
            type="button"
            onClick={() => hasVideo && setPlaying(true)}
            disabled={!hasVideo}
            aria-label={hasVideo ? label : placeholder}
            className="group absolute inset-0 flex h-full w-full flex-col items-center justify-center gap-4 text-white disabled:cursor-default"
          >
            {poster ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
            ) : (
              <span className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_40%,rgba(122,168,255,.35),transparent_70%)]" />
            )}
            <span className="absolute inset-0 bg-black/15" />
            <span className="relative inline-flex h-16 w-16 items-center justify-center rounded-full bg-white text-blue shadow-[0_10px_30px_-6px_rgba(0,0,0,.5)] ring-8 ring-white/20 transition-transform duration-300 group-enabled:group-hover:scale-110 sm:h-20 sm:w-20">
              <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-white/40" />
              <Play className="ml-1 h-7 w-7 sm:h-8 sm:w-8" fill="currentColor" strokeWidth={0} />
            </span>
            <span className="relative rounded-full bg-black/35 px-3 py-1 text-[12.5px] font-medium backdrop-blur-sm">
              {hasVideo ? label : placeholder}
              {hasVideo && duration ? <span className="text-white/70"> · {duration}</span> : null}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
