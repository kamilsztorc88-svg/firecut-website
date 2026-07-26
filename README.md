# FIRE CUT — landing page PWP

Next.js 16 (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion. Zbudowane wg
[`FIRE_CUT.MD`](../BauEnergy/FIRE_CUT.MD).

## Uruchomienie lokalne

```bash
npm install
npm run dev
```

Otwórz [http://localhost:3000](http://localhost:3000).

## Build produkcyjny

```bash
npm run build
npm start
```

`npm run build` uruchamia też pełne sprawdzenie TypeScript. `npx eslint .` sprawdza lint.

## Zmienne środowiskowe

Skopiuj `.env.example` do `.env.local` i uzupełnij wg potrzeb:

| Zmienna | Do czego służy |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Domena produkcyjna — używana w metadanych, sitemapie, Open Graph. **Ustaw przed publikacją.** |
| `CONTACT_WEBHOOK_URL` | Adres, pod który formularz kontaktowy (`/api/contact`) przekaże zgłoszenie (JSON). Bez niej zgłoszenia tylko trafiają do logu serwera — patrz `src/app/api/contact/route.ts`. |
| `NEXT_PUBLIC_ENABLE_CAPTCHA` | `"true"` pokazuje placeholder miejsca na CAPTCHA w formularzu (patrz `src/components/forms/steps/step-contact.tsx`) — trzeba podpiąć realny widget. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 — bez tej zmiennej żaden skrypt GA nie jest ładowany. |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager. |
| `NEXT_PUBLIC_META_PIXEL_ID` | Meta Pixel. |
| `NEXT_PUBLIC_LINKEDIN_PARTNER_ID` | LinkedIn Insight Tag. |

Wszystkie skrypty analityczne (`src/components/analytics-scripts.tsx`) renderują się
**tylko** gdy odpowiednia zmienna jest ustawiona — domyślnie strona nie ładuje żadnego
zewnętrznego skryptu śledzącego.

## Podmiana treści bez grzebania w kodzie

Cała treść tekstowa (usługi, FAQ, proces, segmenty klientów, galeria wideo, opcje
konfiguratora) jest w `src/data/*.ts` — edycja tych plików nie wymaga dotykania
komponentów.

## Podmiana filmów i zdjęć

- Hero: `public/videos/hero-pwp.mp4` (+ opcjonalnie `hero-pwp.webm` jako dodatkowe źródło).
  Jeśli plik nie istnieje / nie załaduje się, strona automatycznie pokaże zdjęcie
  zastępcze (`public/brand/product-nameplate.png`).
- Galeria realizacji: pliki w `public/videos/`, wpisy w `src/data/video-gallery.ts`
  (dodanie kolejnego wideo = dodanie kolejnego obiektu w tej tablicy).
- Logo/branding: `public/brand/` — aktualnie użyte pliki wygenerowane wraz z konceptem
  marki FIRE CUT z `input/`.
- `input/` — oryginalne materiały źródłowe (zdjęcia logo, surowe pliki wideo) zachowane
  do wglądu; strona korzysta z kopii w `public/`.

## Dane, które trzeba uzupełnić przed publikacją

Wszystkie oznaczone są w kodzie czytelnym placeholderem w nawiasach kwadratowych
(`[... — uzupełnij]`), głównie w `src/lib/site-config.ts`:

- dane firmy: pełna nazwa, NIP, REGON, KRS, adres,
- telefon i e-mail kontaktowy,
- linki do LinkedIn / YouTube (dopóki są placeholderem, w stopce renderują się jako
  nieklikalny tekst, nie jako martwy link),
- treść `/polityka-prywatnosci` — szkic wymaga przeglądu prawnika / IOD przed publikacją,
- `NEXT_PUBLIC_SITE_URL` w `.env.local`.

## Znane ograniczenia / do zrobienia

- **Brak wersji WebM** dla wideo hero — jest tylko MP4 (obsługiwany przez wszystkie
  główne przeglądarki, ale instrukcja zakładała też WebM jako fallback).
- **Treść galerii wideo** (`src/data/video-gallery.ts`) ma tytuły/opisy oznaczone jako
  robocze — nazwy plików pochodzą z automatycznie wygenerowanych materiałów, warto
  zweryfikować, co faktycznie przedstawiają, i doprecyzować opisy.
- **Przesyłanie plików w konfiguratorze** (krok 5) działa w pełni po stronie
  przeglądarki (wybór, podgląd nazw, usuwanie) i wysyła nazwy plików w payloadzie
  JSON, ale **nie wysyła zawartości plików** — to wymaga integracji ze storage
  (np. S3, Vercel Blob) zanim pójdzie na produkcję.
- **`/api/contact`** waliduje i przyjmuje zgłoszenia, ale bez `CONTACT_WEBHOOK_URL`
  tylko je loguje po stronie serwera — podłącz docelowy CRM/e-mail przed startem.
- Strony wymienione w `FIRE_CUT.MD` (np. `/wycena-pwp`, `/projekt-pwp`) nie zostały
  zbudowane jako osobne podstrony — obecnie to sekcje jednej strony (kotwice `#...`).
  Struktura (`src/data`, `src/components/sections`) jest gotowa pod ewentualne
  wydzielenie ich na osobne trasy w `src/app/`.
- `npm audit` zgłasza dewelopingowe (nie produkcyjne) podatności w transytywnych
  zależnościach ESLint/PostCSS — nie wpływają na wysyłaną do przeglądarki stronę.

## Struktura projektu

```
src/
  app/                  strony (App Router), layout, metadata, sitemap, robots, API
  components/
    sections/           sekcje strony głównej (hero, usługi, FAQ, stopka...)
    forms/               konfigurator wyceny (kroki + orkiestracja)
    ui/                  współdzielone elementy (przyciski, ikony, karty)
  data/                  treści sekcji — edytowalne bez zmian w komponentach
  lib/                   walidacja, analityka, konfiguracja strony
  types/                 typy TypeScript dla treści i stanu formularza
public/
  brand/                 logo i grafiki marki
  videos/                pliki wideo (hero + galeria)
```
