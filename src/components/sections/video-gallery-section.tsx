"use client";

import { useState } from "react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icons";
import { VideoModal } from "@/components/ui/video-modal";
import { videoGallery } from "@/data/video-gallery";
import type { VideoItem } from "@/types/content";
import { trackEvent, analyticsEvents } from "@/lib/analytics";

const categoryLabels: Record<VideoItem["category"], string> = {
  produkcja: "Produkcja",
  montaz: "Montaż",
  testy: "Testy",
  uruchomienie: "Uruchomienie",
  modernizacja: "Modernizacja",
  realizacje: "Realizacje",
};

export function VideoGallerySection() {
  const [active, setActive] = useState<VideoItem | null>(null);

  return (
    <section id="realizacje" className="py-24">
      <Container>
        <Reveal>
          <SectionHeading label="Filmy z realizacji" title="Zobacz PWP w akcji" align="center" />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {videoGallery.map((video, i) => (
            <Reveal key={video.slug} delay={i * 0.08}>
              <button
                type="button"
                onClick={() => {
                  setActive(video);
                  trackEvent(analyticsEvents.videoPlay, { video: video.slug });
                }}
                className="group relative block w-full overflow-hidden rounded-lg border border-steel bg-graphite text-left"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-ink">
                  <video
                    src={video.src}
                    muted
                    playsInline
                    preload="none"
                    className="h-full w-full object-cover opacity-70 transition-opacity duration-300 group-hover:opacity-90"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-ink/30">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-paper/40 bg-ink/60 text-paper transition-transform duration-200 group-hover:scale-110 group-hover:border-alarm group-hover:text-alarm">
                      <Icon name="power" className="h-6 w-6" />
                    </span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-sm bg-ink/80 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-alarm">
                    {categoryLabels[video.category]}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-sm font-semibold uppercase text-paper">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-mist">{video.description}</p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {active && <VideoModal video={active} onClose={() => setActive(null)} />}
    </section>
  );
}
