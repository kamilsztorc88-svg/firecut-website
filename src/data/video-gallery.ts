import type { VideoItem } from "@/types/content";

/**
 * Placeholder titles/categories — verify against actual footage and adjust
 * before publishing. Add further entries here to extend the gallery without
 * touching any component code.
 */
export const videoGallery: VideoItem[] = [
  {
    slug: "realizacja-01",
    src: "/videos/realizacja-01.mp4",
    title: "Realizacja PWP — ujęcia z obiektu",
    description: "Materiał z realizacji układu PWP. Do weryfikacji i uzupełnienia opisu.",
    category: "realizacje",
  },
  {
    slug: "realizacja-02",
    src: "/videos/realizacja-02.mp4",
    title: "Realizacja PWP — praca inżyniera",
    description: "Materiał z realizacji układu PWP. Do weryfikacji i uzupełnienia opisu.",
    category: "montaz",
  },
];
