import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { defaultOgImage } from "./seo";

const publicFile = (path: string) => join(process.cwd(), "public", path);

describe("media ładowane przy wejściu na stronę", () => {
  const hero = readFileSync(join(process.cwd(), "src/components/sections/hero.tsx"), "utf8");
  const referenced = [...hero.matchAll(/(?:src|poster)="(\/(?:videos|brand|photos)\/[^"]+)"/g)].map((m) => m[1]);

  it("hero nie wskazuje na brakujące pliki", () => {
    expect(referenced.length).toBeGreaterThan(0);
    for (const path of referenced) expect(() => statSync(publicFile(path)), path).not.toThrow();
  });

  it("film i poster w hero mieszczą się w budżecie rozmiaru", () => {
    expect(statSync(publicFile("/videos/hero-pwp.mp4")).size).toBeLessThan(5_000_000);
    expect(statSync(publicFile("/photos/pwp-obudowa-z-przyciskiem.jpg")).size).toBeLessThan(300_000);
  });

  it("obraz udostępniania istnieje i jest lekki", () => {
    expect(statSync(publicFile(defaultOgImage.url)).size).toBeLessThan(200_000);
  });
});
