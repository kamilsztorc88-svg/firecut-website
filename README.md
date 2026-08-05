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
- **Przesyłanie plików w konfiguratorze formularza** (krok 5, `/api/contact`) działa
  w pełni po stronie przeglądarki (wybór, podgląd nazw, usuwanie) i wysyła tylko nazwy
  plików w payloadzie JSON, **nie wysyła zawartości plików**. To inny mechanizm niż
  załączniki w widżecie czatu AI (`/api/agent/attachment`), które **realnie zapisują
  zawartość pliku na dysku** — patrz sekcja "Agent AI sprzedaży" niżej. Przed produkcją
  warto ujednolicić oba mechanizmy albo świadomie zostawić formularz jako
  tylko-nazwy-plików.
- **`/api/contact`** waliduje i przyjmuje zgłoszenia, ale bez `CONTACT_WEBHOOK_URL`
  tylko je loguje po stronie serwera — podłącz docelowy CRM/e-mail przed startem.
- Strony wymienione w `FIRE_CUT.MD` (np. `/wycena-pwp`, `/projekt-pwp`) nie zostały
  zbudowane jako osobne podstrony — obecnie to sekcje jednej strony (kotwice `#...`).
  Struktura (`src/data`, `src/components/sections`) jest gotowa pod ewentualne
  wydzielenie ich na osobne trasy w `src/app/`.
- `npm audit` zgłasza dewelopingowe (nie produkcyjne) podatności w transytywnych
  zależnościach ESLint/PostCSS — nie wpływają na wysyłaną do przeglądarki stronę.

## Agent AI sprzedaży (czat)

Widżet czatu (przycisk w prawym dolnym rogu na każdej stronie poza `/admin`) prowadzi
rozmowę kwalifikującą klienta i — dopiero po jego wyraźnym potwierdzeniu na ekranie
podsumowania — tworzy zgłoszenie w **tym samym** magazynie danych co formularz
konfiguratora (`src/lib/leads/`). Model może wykonać wyłącznie jedną z sześciu z góry
zdefiniowanych, walidowanych akcji (`src/lib/ai/tools.ts`) — nigdy dowolny kod czy
zapytanie sieciowe. To jest właściwa granica bezpieczeństwa, nie tylko treść promptu.

### Tryb mock vs. live

| | `AI_AGENT_MODE=mock` (domyślny) | `AI_AGENT_MODE=live` |
|---|---|---|
| Wymaga klucza API | Nie | Tak — `AI_API_KEY` + `AI_MODEL` |
| Logika | Deterministyczny skrypt (`src/lib/ai/mock/`), zero wywołań sieciowych do modelu | Prawdziwe wywołania Anthropic SDK (`src/lib/ai/agent-loop.ts`) z tool-use |
| Zapis zgłoszeń | Prawdziwy — trafia do Vercel Blob i jest widoczny w `/admin` | Prawdziwy — identyczny zapis |
| Zmiana w UI/API | Brak — `POST /api/agent/message` ma dokładnie ten sam kontrakt w obu trybach | Brak |

Do lokalnych testów bez klucza API wystarczy zostawić `AI_AGENT_MODE=mock` (albo w ogóle
pominąć tę zmienną). Włączenie trybu `live` to tylko ustawienie dwóch zmiennych — kod
się nie zmienia.

### Test całej ścieżki „rozmowa → zgłoszenie"

1. `npm run dev`, otwórz stronę, kliknij przycisk czatu.
2. Odpowiedz na pytania (w trybie mock można swobodnie klikać „Nie wiem" — zgłoszenie
   i tak powstanie, brakujące pola zostaną zapisane jako `"nieznane"`/`null`).
3. Podaj imię/nazwę firmy oraz telefon lub e-mail (wymagany co najmniej jeden kontakt).
4. Na ekranie podsumowania opcjonalnie kliknij **„Dodaj załącznik"** i wybierz plik —
   trafia od razu do prywatnego magazynu Vercel Blob (`attachments/<conversationId>/...`),
   ale **nie** jest jeszcze powiązany z żadnym zgłoszeniem.
5. Zaznacz zgodę i kliknij **„Wyślij zgłoszenie"**.
6. Zaloguj się do `/admin` (patrz niżej) — powinno pojawić się nowe zgłoszenie ze
   `source: "agent"` (jeśli dodano plik, będzie widoczny wpis w kolumnie załączników),
   razem z ewentualnymi zgłoszeniami z formularza konfiguratora.

`npx vitest run` pokrywa testami wszystkie moduły czysto funkcyjne (schemat, store,
mechanizmy bezpieczeństwa, bazę wiedzy, skrypt mock, dispatcher narzędzi AI) — sama
integracja UI ↔ API jest testowana ręcznie wg kroków powyżej, bo to jedyny sposób na
sprawdzenie realnego przepływu w przeglądarce.

### RODO — co już jest zrobione, co zweryfikować przed produkcją

- Żadne dane kontaktowe/treść rozmowy nie są zapisywane, dopóki klient nie kliknie
  „Wyślij zgłoszenie" na ekranie podsumowania — do tego momentu wersja robocza
  (`draft`) żyje wyłącznie w `sessionStorage` przeglądarki klienta i jest odsyłana do
  serwera tylko w ramach bieżącego zapytania (nie jest nigdzie po stronie serwera
  trwale zapisywana).
- Model **nie może** samodzielnie wywołać zapisania zgłoszenia — narzędzie `createLead`
  wymaga `confirmed: true`, a tę flagę ustawia wyłącznie kliknięcie przycisku w UI
  (`src/components/chat/chat-widget-provider.tsx`, `handleConfirmSend`).
- Załączniki przesłane w trakcie rozmowy są **stagowane** (zapisane jako prywatny plik
  w Vercel Blob, ale nie powiązane z żadnym zgłoszeniem) do czasu potwierdzenia —
  patrz `src/lib/attachments/storage.ts`.
  ⚠️ **Do zweryfikowania przed produkcją:** obecnie nic nie usuwa plików stagowanych dla
  rozmowy, która nigdy nie zostanie potwierdzona (np. klient zamknie kartę) — potrzebny
  będzie okresowy sprzątacz kasujący pliki pod prefiksem `attachments/` starsze niż np.
  24h (np. przez `list()` + `del()` z `@vercel/blob` w zaplanowanym Vercel Cron Jobie).
- Treść surowej rozmowy **nigdy** nie trafia do powiadomienia e-mail — wysyłane jest
  tylko ustrukturyzowane podsumowanie (`src/lib/email/send-lead-notification.ts`).
- Polityka prywatności (`/polityka-prywatnosci`) musi wprost wymieniać przetwarzanie
  danych przez asystenta AI — treść nadal wymaga przeglądu prawnika/IOD (patrz sekcja
  wyżej "Dane, które trzeba uzupełnić przed publikacją").

### Panel administracyjny (`/admin`)

Gate'owany pojedynczym współdzielonym tokenem (`ADMIN_ACCESS_TOKEN`), nie prawdziwym
systemem kont użytkowników — logowanie (`/admin/login`) ustawia zaszyfrowane
(SHA-256), httpOnly, `SameSite=lax` ciasteczko sesji ważne 12h.
⚠️ To jest **podstawowa** ochrona wystarczająca do wewnętrznego użytku przez mały
zespół z jednym wspólnym hasłem — nie zastępuje prawdziwego systemu kont z osobnymi
loginami, rolami ani logiem audytowym. Przed udostępnieniem panelu większej liczbie
osób rozważ doklejenie prawdziwego auth (np. NextAuth) w miejscu `admin-auth.ts`.

### Limit zapytań (rate limiting)

`src/lib/security/rate-limiter.ts` to prosty licznik w pamięci procesu (fixed window).
⚠️ **Działa tylko w obrębie jednego procesu/instancji Next.js.** Przy wdrożeniu za
load-balancerem z wieloma instancjami (albo na platformie serverless, gdzie każde
zapytanie może trafić do innej instancji) limity nie będą współdzielone — każda
instancja liczy osobno. Jeśli to stanie się problemem, podmień implementację na
współdzieloną (np. Upstash Redis) za tym samym interfejsem `checkRateLimit()` — żadne
miejsce wywołania nie wymaga zmiany.

### Podłączenie prawdziwej bazy danych zamiast Vercel Blob

Obecnie wszystkie zgłoszenia leżą w jednym prywatnym pliku JSON w Vercel Blob
(`src/lib/leads/json-store.ts`, wymaga zmiennej `BLOB_READ_WRITE_TOKEN` — patrz
`.env.example`), z zapisem serializowanym w pamięci procesu (kolejka zapisu).
**Ważne:** ta kolejka działa tylko w obrębie jednej "rozgrzanej" instancji
serverless — nie koordynuje zapisów między równoległymi wywołaniami na różnych
instancjach Vercela, więc przy realnym równoczesnym ruchu możliwa jest utrata
zgłoszenia (dwa równoczesne zapisy nadpiszą się nawzajem). Wystarczające dla
małego/średniego ruchu, ale **nie** jest to prawdziwa baza danych z transakcjami.
Zmienna `DATABASE_URL` w `.env.example` jest zarezerwowanym, nieużywanym hakiem
na przyszłość. Żeby podłączyć prawdziwą bazę:

1. Zaimplementuj `LeadStore` (interfejs w `src/lib/leads/store.ts`) w nowym pliku, np.
   `src/lib/leads/postgres-store.ts`, czytającym `DATABASE_URL`.
2. W `src/lib/leads/store.ts` podmień eksportowany `leadStore` na nową implementację.
3. Żadne inne miejsce w kodzie (routy API, `tool-handlers.ts`, panel admina) nie
   wymaga zmian — wszystkie korzystają wyłącznie z interfejsu `LeadStore`.

### Podmiana dostawcy e-mail

`src/lib/email/send-lead-notification.ts` woła bezpośrednio HTTP API Resend przez
`fetch` (zero zależności SDK). Podmiana na inny serwis (Postmark, Mailgun, Brevo) to
edycja wyłącznie tego jednego pliku — kontrakt funkcji (`sendLeadNotification(lead)`)
zostaje bez zmian.

### Podmiana modelu AI

`AI_MODEL` w `.env.local` przyjmuje dowolny identyfikator modelu obsługiwany przez
Anthropic SDK (np. `claude-sonnet-5`). Nie wymaga zmian w kodzie — `src/lib/ai/provider.ts`
czyta tę zmienną przy każdym wywołaniu.

## Struktura projektu

```
src/
  app/
    api/
      contact/            formularz konfiguratora → createLead()
      agent/               message/ (tura czatu), attachment/ (staging plików)
      leads/               panel admina: lista + zmiana statusu
      admin/               logowanie/wylogowanie tokenem
    admin/                 strony panelu (chronione layoutem z bramką tokenu)
  components/
    sections/              sekcje strony głównej (hero, usługi, FAQ, stopka...)
    forms/                 konfigurator wyceny (kroki + orkiestracja)
    chat/                  widżet czatu z agentem AI
    ui/                    współdzielone elementy (przyciski, ikony, karty)
  data/                    treści sekcji — edytowalne bez zmian w komponentach
  lib/
    leads/                 schemat Lead, JSON store, mapowanie formularza → Lead
    ai/                    prompt systemowy, narzędzia (tool-use), agent-loop, tryb mock
    knowledge-base/        wyszukiwanie w treściach z content/*.md
    security/              rate-limiter, origin-check, prompt-guard, admin-auth, walidacja załączników
    attachments/            zapis stagowanych plików na dysk
    email/                  wysyłka powiadomienia o nowym zgłoszeniu
    validation.ts, analytics.ts, site-config.ts
  types/                   typy TypeScript dla treści, stanu formularza i schematu Lead
content/                   pliki .md bazy wiedzy agenta (do uzupełnienia realną treścią)
public/
  brand/                   logo i grafiki marki
  videos/                  pliki wideo (hero + galeria)
```
