"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { VideoItem } from "@/types/content";

export function VideoModal({ video, onClose }: { video: VideoItem; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-label={video.title}
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.96, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.96, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-4xl"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Zamknij"
            className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-steel-light text-paper hover:border-alarm hover:text-alarm"
          >
            ✕
          </button>

          <div className="overflow-hidden rounded-lg border border-steel bg-graphite">
            <video
              ref={videoRef}
              src={video.src}
              autoPlay
              loop
              muted={muted}
              playsInline
              controls
              className="aspect-video w-full bg-ink"
            />
            <div className="flex items-center justify-between gap-4 p-5">
              <div>
                <h3 className="font-display text-sm font-semibold uppercase text-paper">
                  {video.title}
                </h3>
                <p className="mt-1 text-xs text-mist">{video.description}</p>
              </div>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="shrink-0 rounded-sm border border-steel-light px-3 py-1.5 text-xs uppercase text-mist hover:border-alarm hover:text-paper"
              >
                {muted ? "Włącz dźwięk" : "Wycisz"}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
